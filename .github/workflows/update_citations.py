#!/usr/bin/env python3
"""
update_citations.py  ·  GitHub Actions helper for Jekyll

• Gets the total citation count, the h-index, and the citations per year
  (the bar chart on the profile) from Google Scholar through SerpApi, one
  search per run; the free plan has 250 searches a month
• Updates _data/citations.yml only when something changes
• Needs the repository secret SERPAPI_KEY; uses only the standard library
"""

import json
import logging
import os
import pathlib
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

API_URL       = "https://serpapi.com/search.json"
CITATION_YAML = pathlib.Path("_data/citations.yml")
WAITS_SEC     = (20, 60)   # pauses before the second and the third attempt
MAX_DROP      = 0.2        # a bigger fall in the total is treated as an error

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")


class PermanentError(Exception):
    """Trying again will not help: a wrong key, no searches left."""


def fetch_profile(user_id: str, api_key: str) -> dict:
    """One request to SerpApi. The address has the key in it: never log it."""
    query = urllib.parse.urlencode({
        "engine": "google_scholar_author",
        "author_id": user_id,
        "hl": "en",
        "api_key": api_key,
    })
    try:
        with urllib.request.urlopen(f"{API_URL}?{query}", timeout=60) as response:
            data = json.load(response)
    except urllib.error.HTTPError as e:
        try:
            message = json.load(e).get("error", "")
        except Exception:
            message = ""
        text = f"SerpApi answered HTTP {e.code}. {message}".strip()
        if e.code in (400, 401, 403, 429):
            raise PermanentError(text) from None
        raise RuntimeError(text) from None
    if data.get("error"):
        raise RuntimeError(f"SerpApi error: {data['error']}")
    return data


def parse_metrics(data: dict) -> tuple[int, int, dict[int, int]]:
    cited_by = data.get("cited_by") or {}
    table = {name: row for item in cited_by.get("table", []) for name, row in item.items()}
    try:
        total = int(table["citations"]["all"])
        h_index = int(table["h_index"]["all"])
    except (KeyError, TypeError, ValueError):
        raise RuntimeError("No citation numbers in the answer") from None
    per_year = {int(p["year"]): int(p["citations"]) for p in cited_by.get("graph", [])}
    return total, h_index, dict(sorted(per_year.items()))


def fetch_with_retries(user_id: str, api_key: str) -> tuple[int, int, dict[int, int]]:
    for wait in (*WAITS_SEC, None):
        try:
            return parse_metrics(fetch_profile(user_id, api_key))
        except PermanentError:
            raise
        except Exception as e:
            if wait is None:
                raise
            logging.warning("%s. Trying again in %d s", e, wait)
            time.sleep(wait)


def read_old() -> tuple[str, int, str]:
    """The current file, its total, and its per_year block as text."""
    if not CITATION_YAML.exists():
        return "", 0, ""
    text = CITATION_YAML.read_text(encoding="utf-8")
    total = re.search(r"^total: (\d+)", text, re.M)
    years = re.search(r"^per_year:\n(?:  \d+: \d+\n?)+", text, re.M)
    return text, int(total[1]) if total else 0, years[0].rstrip("\n") + "\n" if years else ""


def main() -> None:
    api_key = os.environ.get("SERPAPI_KEY", "").strip()
    if not api_key:
        raise PermanentError("The repository secret SERPAPI_KEY is not set")

    total, h_index, per_year = fetch_with_retries(os.environ["SCHOLAR_USER_ID"].strip(), api_key)
    logging.info("Total citations = %s, h-index = %s, per year = %s", total, h_index, per_year)

    old_text, old_total, old_years = read_old()
    if total < old_total * (1 - MAX_DROP):
        raise RuntimeError(f"The total fell from {old_total} to {total}: not saving this")

    # Without a chart in the answer, keep the years that are already there.
    years = "per_year:\n" + "".join(f"  {y}: {c}\n" for y, c in per_year.items()) if per_year else old_years
    new_text = f"total: {total}\nh_index: {h_index}\n{years}"

    if new_text == old_text:
        logging.info("Nothing changed")
        return
    CITATION_YAML.parent.mkdir(parents=True, exist_ok=True)
    CITATION_YAML.write_text(new_text, encoding="utf-8")
    logging.info("Updated %s", CITATION_YAML)


if __name__ == "__main__":
    try:
        main()
    except Exception as e:
        # "::error::" shows the reason right on the page of the run.
        print(f"::error::{e}")
        sys.exit(1)
