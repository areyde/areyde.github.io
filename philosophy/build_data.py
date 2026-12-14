"""Builds the data of the timeline of Western philosophy (/western_philosophy/)
from timeline.xlsx.

One sheet per era, one row per person, with the columns:
  Name, Group (or "—" for nobody's group), Tradition,
  Born, Died (years; negative years are BC; an empty death means alive),
  Born c., Died c. ("c." if the date is approximate),
  Language (the languages of the person's works, comma-separated),
  Also connected to (a group of another tradition that the person leads to).

The sheet "Traditions" lists the traditions: their colour, and the tradition
that each one grows from, which keeps related traditions near each other on
the timeline. Groups of one tradition get shades of its colour.

The order of the rows does not matter: every group of an era is one block.

Run from this folder:  python build_data.py
It needs openpyxl (pip install openpyxl) and writes
../assets/philosophy/timeline-data.json.
"""
import json
from pathlib import Path

import openpyxl

HERE = Path(__file__).parent
OUT = HERE.parent / "assets" / "philosophy" / "timeline-data.json"


def text(value):
    return value.strip() if isinstance(value, str) else value


book = openpyxl.load_workbook(HERE / "timeline.xlsx", data_only=True)
traditions, problems = [], []
for row in book["Traditions"].iter_rows(min_row=2, values_only=True):
    name, color, parent = (text(value) for value in row[:3])
    if name:
        traditions.append({"name": name, "color": color, "parent": parent or None})
known = {tradition["name"] for tradition in traditions}
for tradition in traditions:
    if tradition["parent"] and tradition["parent"] not in known:
        problems.append(f"Traditions: {tradition['name']} grows from an unknown {tradition['parent']}")

eras, people = [], []
for sheet in book.worksheets:
    if sheet.title == "Traditions":
        continue
    eras.append(sheet.title)
    for number, row in enumerate(sheet.iter_rows(min_row=2, values_only=True), start=2):
        name, group, tradition, born, died, born_c, died_c, language, links = (text(value) for value in (list(row) + [None] * 9)[:9])
        if not name:
            continue
        where = f"{sheet.title}, row {number}: {name}"
        if group in (None, "", "—", "-"):
            group = None
        if tradition not in known:
            problems.append(f"{where}: unknown tradition {tradition}")
        if not isinstance(born, (int, float)) or (died is not None and (not isinstance(died, (int, float)) or died < born)):
            problems.append(f"{where}: born {born}, died {died}")
            continue
        person = {"name": name, "group": group, "tradition": tradition, "era": sheet.title,
                  "born": int(born), "died": None if died is None else int(died)}
        if born_c:
            person["bornC"] = True
        if died_c:
            person["diedC"] = True
        if language:
            person["language"] = language
        if links:
            person["links"] = [link.strip() for link in str(links).split(",") if link.strip()]
        people.append(person)

groups = {}
for person in people:
    if person["group"]:
        groups.setdefault(person["group"], set()).add((person["era"], person["tradition"]))
for group, places in groups.items():
    if len({era for era, _ in places}) > 1:
        problems.append(f"The group {group} is in several eras: give each era its own name")
    if len({tradition for _, tradition in places}) > 1:
        problems.append(f"The group {group} has several traditions")
for person in people:
    for link in person.get("links", []):
        if link not in groups:
            problems.append(f"{person['name']}: connected to an unknown group {link}")

OUT.parent.mkdir(parents=True, exist_ok=True)
# One person per line, so that a change in the table is a readable change here.
line = lambda item: json.dumps(item, ensure_ascii=False)
OUT.write_text(
    f'{{"eras": {line(eras)},\n'
    f'"traditions": [\n' + ",\n".join(map(line, traditions)) + '\n],\n'
    f'"people": [\n' + ",\n".join(map(line, people)) + '\n]}\n',
    encoding="utf-8")
print(f"{len(people)} people, {len(groups)} groups, {len(traditions)} traditions in {len(eras)} eras -> {OUT}")
for problem in problems:
    print("Problem:", problem)
