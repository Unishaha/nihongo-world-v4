#!/usr/bin/env python3
"""Convert an EDRDG JMdict/JMdict_e XML or .gz file into Nihongo World import JSON.

Usage:
  python tools/convert_jmdict.py JMdict_e.xml.gz dictionary/jmdict-import.json

The output is a study dictionary import pack. JLPT and Nepali meanings are
left unclassified/blank rather than guessed. Readings are kana; the app's
browser speech engine can pronounce Japanese script directly.
"""
import gzip, json, sys, xml.etree.ElementTree as ET
from pathlib import Path

if len(sys.argv) != 3:
    raise SystemExit("Usage: python tools/convert_jmdict.py INPUT.xml[.gz] OUTPUT.json")
src, dst = Path(sys.argv[1]), Path(sys.argv[2])
open_fn = gzip.open if src.suffix == ".gz" else open
entries=[]
with open_fn(src, "rb") as f:
    for _, elem in ET.iterparse(f, events=("end",)):
        if elem.tag != "entry":
            continue
        kanji = [x.findtext("keb") for x in elem.findall("k_ele") if x.findtext("keb")]
        readings = [x.findtext("reb") for x in elem.findall("r_ele") if x.findtext("reb")]
        glosses=[]
        for sense in elem.findall("sense"):
            for gloss in sense.findall("gloss"):
                if gloss.text and (gloss.get("xml:lang") in (None, "eng")):
                    glosses.append(gloss.text.strip())
        jp = kanji[0] if kanji else (readings[0] if readings else "")
        reading = readings[0] if readings else ""
        english = "; ".join(dict.fromkeys(glosses))
        if jp and english:
            entries.append({"jp":jp,"romaji":"","english":english,"meaning":"","level":"Unclassified","topic":"Unclassified","reading":reading})
        elem.clear()
# Keep first record for each written form + reading, preserving source order.
unique={}
for item in entries:
    unique.setdefault((item["jp"],item["reading"]),item)
dst.parent.mkdir(parents=True,exist_ok=True)
dst.write_text(json.dumps({"source":"JMdict / EDRDG","license":"CC BY-SA 4.0","words":list(unique.values())},ensure_ascii=False),encoding="utf-8")
print(f"Wrote {len(unique):,} entries to {dst}")
print("Note: Nepali meanings and JLPT tags are intentionally blank/unclassified for review.")
