# Word Universe data packs

The app accepts `.json` and `.csv` vocabulary packs from the Dictionary page.

## JSON schema

Use either a JSON array or an object containing a `words` array. Each word may contain:

- `jp` (required): Japanese headword
- `romaji`: romanized reading (optional)
- `english`: concise English gloss (optional)
- `meaning`: Nepali meaning (optional; leave blank if not reviewed)
- `level`: `N5`, `N4`, `N3`, `N2`, `N1`, or `Unclassified`
- `topic`: free-form topic such as Food, Travel, Technology, School, Nature

CSV uses the same column names: `jp,romaji,english,meaning,level,topic`.

## Building a large JMdict pack

1. Obtain the current JMdict_e XML or compressed JMdict_e XML from the EDRDG JMdict project.
2. Put it in this project folder (do not upload the raw source file to GitHub unless you intend to distribute it under its licence).
3. Run `python tools/convert_jmdict.py JMdict_e.gz dictionary/jmdict-import.json` (replace the input name with the actual downloaded filename).
4. Open Nihongo World → Word Universe → Import vocabulary and select `dictionary/jmdict-import.json`.
5. The browser stores imported entries in local storage on that device. Import separately on each device/browser if you need the same personal additions there.

The converter preserves Japanese headwords, kana readings and English glosses. It deliberately does not invent romaji, Nepali translations or JLPT labels. Entries are marked `Unclassified`; learners can filter them separately. Review and enrich the meanings before treating them as learning-ready translations.

## Attribution and licence

JMdict is maintained by the Electronic Dictionary Research and Development Group (EDRDG). JMdict data is made available under Creative Commons Attribution-ShareAlike 4.0 International, subject to the EDRDG licence terms. If you redistribute a JMdict-derived dataset, include attribution, retain the licence notice, and distribute adaptations under CC BY-SA 4.0 or a compatible licence. EDRDG also requires web-facing applications using its dictionary data to keep their data updated at least monthly.

Attribution: “JMdict (Japanese-Multilingual Dictionary) data from the Electronic Dictionary Research and Development Group (EDRDG), https://www.edrdg.org/jmdict/ . Used under CC BY-SA 4.0.”

Read the current licence before distributing data: https://www.edrdg.org/edrdg/licence.html
