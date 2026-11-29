# Realism audit log (newest first)

## 2026-11-29 (daily accuracy audit, slice 4 of 7: historical events, cities, people, heritage sites)
Slice rotation: day of year mod 7 (0 animals, 1 plants, 2 on-screen sample dates, 3 sky, 4 history/cities/heritage, 5 card text, 6 climate/sea/continents/impact). Next run: slice 5 (card and fact text).
Audited: all 64 rows of public/events.json and the BIG timeline in tools/src/72; city population curve (cityPop) for 12 large cities at 1, 1000, 1500, 1700, 1800, 1900, 1950, 1969; heritage.json Wikidata build years for 36 ancient cultural sites given to the year.
Checked fine: event years Marathon to Russia-Ukraine; Chicxulub 66.04 Ma, PETM 56 Ma, Toba 74 ka, Lucy 3.2 Ma; heritage years for Copan 427, Venice 421, Kairouan 670, Cyrene 631 BCE, Susa 4395 BCE, Palenque 226 BCE, Persepolis, Taj Mahal, Alhambra.
Fixed:
- Yellowstone supereruption (Lava Creek Tuff) moved from 640,000 to 631,000 years ago in the timeline, milestones, events.json and the Yellowstone landform card (USGS Yellowstone Volcano Observatory; Matthews, Vazquez and Calvert 2015, Geochemistry Geophysics Geosystems, 40Ar/39Ar 631.3 +/- 4.3 ka).
- Japanese cities before 1950 used the flat 1970-2018 growth exponent (0.5), so Edo/Tokyo read 3.4M in 1800 and 2.3M in 1500, Osaka 652k in 1500. Before 1950 they now grow like the rest of the world (x^1.6) from their 1950 size: Edo 1.2M in 1800 (about 1M in the 1700s, Britannica "Tokyo"), Osaka 0.34M (about 0.4M, Britannica "Osaka"), Tokyo 5.37M in 1950 (census 5.39M). Smoke case 1801 added.
Not changed (needs Devin's call):
- European and North American cities have the same problem in the other direction: with exponents 0.35/0.55 applied to all of the past, London reads 3.3M in 1500 (real about 50k), Rome 0.66M in year 1 and 0.85M in 1500, Paris 0.78M in 1500. Moving them to the Japan rule fixes the early centuries but makes 1900 too low (London 3.0M vs 6.5M, Paris 0.73M vs 2.7M). A per-city anchor table (Chandler 1987; Modelski 2003) would be the real fix.
- Tokyo has no founding year, so a 0.36M city shows at Edo in 1500 (Edo was a small castle town until 1590). Osaka has no gate either (city grew from 1583, Osaka Castle).
- Uruk label still at the Babylon/Baghdad site (from the last run).
- Wikidata build years that look doubtful: Teotihuacan 179 BCE and Chichen Itza 455 shown as exact years; Acre 1500 BCE (city is Early Bronze Age); Minoan palaces 1650 BCE (first palaces about 1900 BCE); Potala Palace 637 (present palace 1645). Could not reach a source page this run to confirm.
- "Mongols invade the Khwarazmian Empire" sits at 1220; the invasion began in 1219, but the scene shows the fall of Samarkand (1220), so left.

## 2026-11-29 (plants, from the species/dataset run)
Fixed: modern tree genera shown in the Late Cretaceous from old leaf records. Walnut (Juglans), ash (Fraxinus), poplar (Populus), willow (Salix), fig (Ficus), alder (Alnus), fir (Abies), sweetgum (Liquidambar), Sassafras, katsura (Cercidiphyllum) and laurel (Laurus) now start no earlier than 66 Ma; their Cretaceous Paleobiology Database records are leaf identifications made before modern revisions (many Cretaceous "Cercidiphyllum" leaves are now Trochodendroides, which is added as its own extinct plant). Abies and Salix start at 56 Ma (their earliest sites after the clip). Not done: a per-genus check of the accepted first appearance inside the Paleogene.


Audited: Miocene South America / Patagonia (16 Ma; species table); Mesopotamia / Uruk and Babylon (3000 BCE; language and site tables); the whole species table for date and region errors. Also tried 260 Ma Permian South Africa, which is outside the world's span (starts 71.25 Ma), so the table has nothing there. Screenshots were not used this run; checks were against the data tables.
Checked fine: Phorusrhacos 17-12 Ma, Thylacosmilus 9-3 Ma, Megatherium, Glyptodon, Macrauchenia, Toxodon; Late Cretaceous dinosaur ranges (Carnotaurus, Alamosaurus, Majungasaurus, Rajasaurus, Tarbosaurus); Mesopotamia languages (Sumerian and Akkadian, Aramaic, Arabic); founding years of about 40 major cities.
Fixed:
- Rhinoceros was listed in North America until today (end 0 Ma), so rhinos showed in Pliocene and Ice Age North America. The last North American rhinos (Teleoceras) died out about 4.5 Ma (Wikipedia "Teleoceras", citing Prothero, Rhinoceroses of North America; Paleobiology Database). The generic Rhinoceros now covers Africa, Europe and India; a new "American rhinoceros" entry covers North America 30-4.5 Ma.
Not changed: the Uruk label (4000-1894 BCE) sits at Babylon's coordinates; real Uruk is about 190 km south-east (31.3 N, 45.6 E). Needs its own site. Early camel ends 1 Ma but North American camels (Camelops) lived to about 13,000 years ago. Entelodont ends 16 Ma; the last (Daeodon) may be nearer 19 Ma, not confirmed. Plateosaurus is listed in Africa and North America but is a European genus; Triassic-Jurassic rows are outside the world's span.

## 2026-11-28 (second run)
Audited: Eocene Egypt / Fayum and Wadi al-Hitan (40 Ma; species list); Kilwa, Tanzania (1331 CE; ground, region and continent views); Bangladesh delta (2100 CE; views). Screenshots were mostly night or covered by the intro card, so this run relied on the data tables.
Checked fine: Dorudon 41-34 Ma, Gigantophis 41-37 Ma, Anthropornis, Hesperocyon, Sarkastodon ranges; 2100 header (sea +0.55 m, +2.7 C) is in the projected range; Sundarbans label present.
Fixed:
- Enchodus (sabre-toothed herring) was set to live 165 Ma (Jurassic) to 16 Ma. The genus is a Cretaceous fish: earliest species late Albian / earliest Cenomanian of Mexico (Fielitz and Gonzalez-Rodriguez 2010, J. Vertebrate Paleontology 30(5)); Barremian/Aptian Brazilian remains are too fragmentary; the latest possible records are earliest Eocene India and may be reworked (Wikipedia "Enchodus"). Range set to 100.5-56 Ma.
Not changed: Merycoidodon starts 46 Ma but is thought to be Chadronian-Whitneyan (about 37-29 Ma); the page could not be fetched to confirm. Mesonyx starts 56 Ma (probably about 50). Numidotherium sites 41-34 Ma look late.

## 2026-11-28
Audited: Late Jurassic Morrison Formation, Wyoming (150 Ma; species and plant lists, ground and region views); L'Anse aux Meadows, Newfoundland (1000 CE; journey dates); Rapa Nui (1400 CE; settlement start, moai, language). Also read the whole built-in deep-time species table for date and region errors.
Checked fine: Morrison fauna ranges (Allosaurus, Stegosaurus, Diplodocus, Brachiosaurus) and plants (Araucaria, ginkgo, horsetail); Norse journey dates (Erik the Red about 985, L'Anse aux Meadows tree rings 1021); Rapa Nui settlement 1200 and moai 1250 against radiocarbon dating (Wilmshurst et al. 2011, PNAS); Hawaii 1000, Aotearoa 1280.
Fixed:
- Hipparion started at 23 Ma; the three-toed Old World hipparionines arrived in Eurasia and Africa about 11.4-11.0 Ma from North America (Wikipedia "Hipparion", citing Bernor et al.; strict-sense Hipparion about 10-5 Ma). Start set to 11.4 Ma and North America removed (assignment of American remains to Hipparion is uncertain).
- Placerias was listed in North America, Africa, South America and India; its fossils are known only from Arizona, New Mexico and North Carolina, 230-215 Ma (Wikipedia "Placerias", citing Chinle Formation work; Paleobiology Database). Regions set to North America, end 215 Ma.
Not changed: ground and region screenshots were taken at night and could not judge ground cover; generic Mammoth entry ends 70,000 years ago but the Ice Age biome code supplies mammoths to 10,000 BCE (works as intended); Cave lion entry runs to the present for Africa.

## 2026-11-27 (third run)
Audited: Late Cretaceous Gobi, 66 Ma (plant list, ground view); Ice Age Pampas / Rio de la Plata, 15,000 BCE (megafauna list, ground and region views); Angkor, Cambodia, 1150 CE (ground view).
Checked fine: Pampas megafauna roster and ranges for Doedicurus, Glossotherium, Mylodon, Hippidion, Eremotherium (all end about 12,000 years ago); Angkor city placement and wall.
Fixed:
- Oak (Quercus) had Cretaceous fossil sites back to 143 Ma and Maple (Acer) back to 66 Ma. Oaks first appear in the fossil record around the Paleocene-Eocene boundary, about 56 Ma (Denk and Grimm 2010, Review of Palaeobotany and Palynology; Hubert et al. 2014, Quercus phylogeny); the oldest maples are Paleocene, about 61 Ma (Wolfe and Tanai 1987, Acer fossils of western North America). Plant sites are now clipped to those dates, and the generic deep-time tree name no longer picks Oak before 56 Ma. Clears the realism handoff item about oaks in the Cretaceous.
- Smilodon populator, Lestodon and Arctotherium were set to live until today (end 0.0 Ma). They went extinct at the end of the Pleistocene: Smilodon populator about 10,000-11,000 years ago (Wikipedia citing Fariña et al.; Paleobiology Database), Lestodon about 12,000 years ago, Arctotherium about 12,000 years ago (Soibelzon and Schubert 2011, Journal of Paleontology). End dates set to 0.0117 Ma, matching the latest fossil sites in the same rows.
Not changed: Angkor houses use the generic walled-town look (grey pitched roofs); real Khmer houses were timber, on stilts, thatched, but the shared settlement prop cannot be changed safely in this run; Megalotragus (last South African fossils about 12,000 years ago) is also set to live to today but its sites stop at 0.77 Ma, so left until its fossil record is checked; "Calyptocephalella" and "Emydura" are listed as carnivores at a generic "fossil site" in South America.

## 2026-11-27 (second run)
Audited: Maastrichtian Madagascar, Maevarano Formation (69 Ma); Ice Age interior Alaska (18,000 BCE); Madrid / western Europe (1969). Also checked every wonders.json date and every journeys.json date against standard references.
Checked fine: Maevarano fauna (Rapetosaurus, Masiakasaurus, Simosuchus, Beelzebufo, Mahajangasuchus; Krause et al. 2006-2007, Sampson et al.); all wonders start/end dates; journey dates other than the one below.
Fixed:
- City labels in the past scaled every city by (world population)^1.6, so Madrid read 888k in 1969 (real city about 3.1M). Cities in Europe, North America, Oceania and Japan grew far less than the world after 1970, so they now use exponents 0.35, 0.55, 0.8 and 0.5; other regions keep 1.6 (UN World Urbanization Prospects 2018, city populations 1970 vs 2018; national censuses). Clears the realism handoff item.
- Orellana journey said April 1541; he split from Gonzalo Pizarro's party in December 1541 (Britannica, "Francisco de Orellana"; Wikipedia, "Francisco de Orellana").
Not changed: humans in interior Alaska from 16,500 BCE (Bluefish Caves cut-marked bones about 24,000 cal BP are disputed; Swan Point about 14,000 cal BP is firm); Burke and Wills camel count (sources give 26 or 27).

## 2026-11-27
Audited: Eocene Messel, Germany (48 Ma); Lake Mungo, Australia (20,000 BCE); Mali / Timbuktu (1324 CE).
Checked fine: Messel plant and animal list against fossil sites; no Diprotodon at Mungo 20,000 BCE (megafauna gone by about 42,000 years ago); Mansa Musa 1324 route.
Fixed (public/journeys.json):
- NZ settlement text said AD 1025-1120; radiocarbon dating puts first settlement about AD 1250-1300 (Wilmshurst et al. 2011, PNAS, "High-precision radiocarbon dating shows recent and rapid initial human colonization of East Polynesia").
- Hannibal 218 BC said 20,000 horses; sources give 12,000 cavalry at the start and 50,000 infantry and 9,000 cavalry after garrisons were left (Polybius 3.35 via Walbank; Wikipedia, "Hannibal's crossing of the Alps").
Not changed: "Flint-knapping spot" at Australian camps (Australian knapping used chert, silcrete and quartzite, but the prop is shared); Timbuktu night weather can read "cold and clear" at 14 C.
