# Code cleanup log (newest first)

The code cleanup job runs daily at 3 AM Pacific. It moves code to the right files, removes dead code and makes things faster without changing what visitors see. File map: CODEMAP.md.

## 2026-11-29: three mixed files split by system (no behaviour change)
- Pure cuts at system boundaries, join order unchanged; the built index.html and test.html are byte-identical to before (sha256 31446437... and c26acf12...), so nothing visitors get changed:
  - 60-wonders-ideas-tour.js -> 60-wonders.js (wonders and the Great Wall) + 61-follow-ideas-tour-analytics.js (follow a species, ideas board, 13+/privacy, first-visit tour, analytics, ad slot)
  - 64-play-as-animal-settings.js -> 64-play-as-animal.js (play mode, card spotting/witnessing) + 65-map-labels-settings-share.js (compact screen, map/region names, labelAt, Settings, share view, updLive)
  - 42-heritage-towers-wrecks-migrations.js -> 42-heritage-towers-wrecks-lighthouses-dams.js + 43-quakes-plumes-migrations.js (fireQuake, startPlume/updPlumes, migrations)
- Tried and held back (smoke 89/89 PASS and node --check OK with them, but perf.py could not show "no worse" inside the time: software-WebGL noise this morning was +-15-40% per view and the unchanged page itself measured 36.0 vs 34.6 ms total JS on two runs). Redo next run with longer samples (`perf.py --ms 8000`):
  - remove dead code (never called anywhere): ratePerDay_old (10-utils-time.js), `_unused` (12-world-data.js), segD (15-terrain.js), quakeRing (38-weather-storms-volcanoes.js)
  - selection pin in frame() (90-frame-loop.js) makes two new THREE.Vector3 every frame while something is selected: reuse two scratch vectors.
- Speed (identical page): perf.py JS ms total 36.0 (views -70000000, -30000, -480, 1500, 1960; continent and ground), calls 425, triangles 3.48M.
- Note: smoke.py prints nothing until every case finishes (about 14 minutes for 89 cases with SMOKE_JOBS=3); a quiet log is normal.

Next cleanups (not done yet):
- The two held-back items above.
- Move code that sits in the wrong system (watch join order for top-level statements): plumes/quakes in 43 belong with 38-weather-storms-volcanoes.js; the HS test hook part in 22-people-languages.js belongs in a test-hooks file.
- camFrame() (46-camera.js) builds 4 new vectors per call and runs every frame via camUpdate; reuse scratch vectors once every caller is checked for keeping the returned vectors.
- updWild (32) makes a `night` closure and a `cnt` object per frame; candidates for hoisting.

## 2026-11-28: first split (no behaviour change)
- tools/tpl.html (3,397 lines, 735 KB) split into 36 files in tools/src/, one per system, cut at the existing `// ====` section headers. Nothing inside a line was changed.
- tools/build.py joins src/* in name order into tpl.html, then builds index.html and test.html as before. tpl.html is now generated: removed from git and added to .gitignore. build.py stops with a message naming the owning src/ file if tpl.html was edited by hand (`--force` overwrites it). cards.js, models.py and sizes.py still read the generated tpl.html.
- Proof: index.html and test.html built from the parts are byte-identical to the baseline (sha256 5fd3e2aa... and 252cc936...). Smoke: 52 PASS before and after. node --check on the main script: OK.
- Speed (identical page, so before = after). JS ms per frame / draw calls / triangles, continent | ground:
  - -66,040,010: 2.88 / 10 / 368k | 2.08 / 14 / 314k
  - -30,000: 4.78 / 20 / 415k | 4.85 / 29 / 381k
  - 1500: 5.27 / 47 / 446k | 6.51 / 49 / 432k
  - 1969: 6.11 / 59 / 424k | 4.11 / 79 / 400k
  - 2050: 6.99 / 52 / 464k | 5.71 / 76 / 436k
- Largest files: 12-world-data.js 52 KB, 20-sites.js 38 KB, 48-cities-labels-tags.js 36 KB, 28-species-fossils.js 35 KB, 58-watch-together-chat.js 34 KB. Longest: 20-sites.js and 15-terrain.js (~235 lines each; lines are long).

Next cleanups (not done yet):
- Some sections hold code from other systems (they grew there): 60-wonders-ideas-tour.js has the ideas box, privacy, tour, analytics and ad slot; 64-play-as-animal-settings.js has big labels, region labels, Settings, share and live viewer count; 22-people-languages.js holds part of the HS test hook; 42-heritage-towers-wrecks-migrations.js has quake rings and plumes (belong with 38). Move each to its owner (new 74-settings-share.js, 76-ideas-tour-analytics.js, etc.).
- `ratePerDay_old` in 10-utils-time.js and `_unused` in 12-world-data.js look dead: check callers and remove.
- Speed: check the frame loop (90) and updWild (32) for per-frame allocations.
