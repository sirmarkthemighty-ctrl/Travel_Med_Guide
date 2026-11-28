# Travel Med Guide
### Pre-travel vaccines, malaria prophylaxis and self-treatment, in Thai and English

A bedside tool by Warodom Phaenthong, M.D. It is one self-contained HTML page
(`travel-medicine.html`, opened by `index.html`) that runs in the browser with no installation. Patient inputs
are not sent anywhere. Version 1.0.1.

It is decision support for healthcare professionals. It does not replace the source documents, local protocols,
product labels or clinical judgement.

**Open it:** https://sirmarkthemighty-ctrl.github.io/Travel_Med_Guide/

## What it does

- **205 countries and territories** on a clickable map and a table, with climate-zone and disease layers.
- **Vaccines** for the itinerary and traveler: yellow fever, meningococcal, Japanese encephalitis, rabies,
  typhoid, hepatitis A and B.
- **Malaria prophylaxis** ranked by resistance, trip and contraindications, with child doses.
- **Traveler's diarrhea** and **altitude illness** self-treatment that follows age, pregnancy and renal impairment.

## Sources

IDAT adult immunization 2026; Thai Department of Disease Control rabies guideline 2021; CDC Yellow Book 2026 and
the CDC dog-rabies list; WHO Global Health Observatory; the ISTM travelers' diarrhea guideline 2017; the
Wilderness Medical Society altitude guideline 2024. The app lists each reference with what it was used for.

## Known limits (checked 28 November 2026)

- CDC's country table used for yellow fever and malaria is dated April 2025; entry rules change.
- Where mosquito avoidance alone is advised for part of a country, the text says so, but a rural trip still lists drugs.
- Typhoid and hepatitis A levels and the meningitis belt list have not been checked against a country list.
- The Thai wording of the malaria area descriptions has not been proofread.
- The full text of the 2024 altitude guideline was not reviewed; doses were checked against CDC and a society summary.

## Build

```
node .claude/build-travel.js --test
```

Build tools are installed on first run.

## Licence

CC BY-NC-SA 4.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE).
