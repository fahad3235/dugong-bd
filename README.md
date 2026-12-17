# Dugong BD 🌿

Offline bilingual (EN/বাংলা) evidence guide to the dugong (*Dugong dugon*) and Bangladesh — factory run #667 (2026-12-17, 18:00 slot).

## Problem
People ask whether dugongs live in Bangladesh. The honest answer is "uncertain": IUCN lists Bangladesh as *Presence Uncertain & Origin Uncertain*, sparse reports exist, and no systematic survey has confirmed a resident population. This guide teaches the evidence without inventing a population.

## Features
- Guide: 7 source-labelled fact cards (EN/বাংলা toggle)
- BD evidence: 8 records (assessment / report / gap / habitat / neighbour), search + kind filter
- Seagrass: the 5 seagrasses reported from Bangladesh, searchable
- Identify: 6 clue checks (dugong vs manatee / dolphin / porpoise / whale shark)
- Seagrass-need estimator: up-to-30 kg/day upper estimate with validation
- Sighting log: localStorage, validation, JSON export/import (general area only; a log entry is not proof)
- Quiz: 8 questions with scoring

## Stack
Vanilla HTML/CSS/JS, no dependencies, no network requests. `js/core.js` holds pure logic + data; `js/app.js` renders.

## Prerequisites / Install / Dev
Any modern browser. Open `index.html`, or serve: `python3 -m http.server`.

## Environment
No env vars, no secrets, no API keys.

## Testing
- `node tests/run-tests.js` — 28/28 unit tests passed (2026-12-17)
- `node tests/smoke.mjs` — 26/26 headless-Chromium smoke checks (1280px + 390px, 0 errors, 0 network)

## Deployment
GitHub Pages (main branch, root) — static files only.

## Limitations
Educational only. Bangladesh dugong presence is officially uncertain; this app does not claim a confirmed population, and seagrass records follow the cited reports, not a current bed map. No prices, phone numbers or exact locations.

## Status
Built and tested 2026-12-17. Sources: IUCN Red List dugong assessment (2015, amended 2019); CMS Dugong MoU global assessment executive summary; Bangladesh dugong country report, Forest Department (2011, Shah-e-Alam); MarineBio species summary.
