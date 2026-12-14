"""Builds the data of the timeline of Western philosophy (/western_philosophy/)
from timeline.xlsx: one sheet per era, one row per person.

Columns: A name, B group, C born BC (negative), D died BC or born AD,
E died AD, H–J the colour of the group (red, green, blue). For people born BC,
C is the birth and D the death; for people born AD, D is the birth and E the
death, or nothing if the person is alive. Rows without a name are skipped,
and so is the "Unsorted" heading.

The people keep the order of the sheets: consecutive rows with the same group
make one block of the group on the timeline.

Run from this folder:  python build_data.py
It needs openpyxl (pip install openpyxl) and writes
../assets/philosophy/timeline-data.json.
"""
import json
from pathlib import Path

import openpyxl

HERE = Path(__file__).parent
OUT = HERE.parent / "assets" / "philosophy" / "timeline-data.json"

book = openpyxl.load_workbook(HERE / "timeline.xlsx", data_only=True)
eras, people, problems = [], [], []
for sheet in book.worksheets:
    eras.append(sheet.title)
    for number, row in enumerate(sheet.iter_rows(values_only=True), start=1):
        name = row[0].strip() if isinstance(row[0], str) else row[0]
        if not name or name in ("Name", "Unsorted"):
            continue
        born_bc, middle, died_ad = row[2], row[3], row[4]
        born, died = (born_bc, middle) if born_bc is not None else (middle, died_ad)
        group = (row[1] or "").strip()
        if group in ("", "—", "-"):
            group = None
        red, green, blue = (value or 0 for value in row[7:10])
        if died is None and born_bc is None and isinstance(born, (int, float)):
            died = None  # an empty death means that the person is alive
        elif not isinstance(born, (int, float)) or not isinstance(died, (int, float)) or died < born:
            problems.append(f"{sheet.title}, row {number}: {name}: born {born}, died {died}")
            continue
        people.append({
            "name": name,
            "group": group,
            "era": sheet.title,
            "born": int(born),
            "died": None if died is None else int(died),
            "color": f"#{int(red):02x}{int(green):02x}{int(blue):02x}",
        })

OUT.parent.mkdir(parents=True, exist_ok=True)
# One person per line, so that a change in the table is a readable change here.
lines = ",\n".join(json.dumps(person, ensure_ascii=False) for person in people)
OUT.write_text(f'{{"eras": {json.dumps(eras, ensure_ascii=False)},\n"people": [\n{lines}\n]}}\n', encoding="utf-8")
print(f"{len(people)} people in {len(eras)} eras -> {OUT}")
for problem in problems:
    print("Skipped:", problem)
