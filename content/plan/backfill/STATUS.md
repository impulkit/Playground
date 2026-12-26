# Backfill status (source of truth for the fact-check task)

States: draft (written, not fact-checked) -> published (checked, merged into kyun-source, live). held = not to be published (reason given); held files are left out of every publish.

Repeat rule (owner feedback, 2026-12-10: too many similar stories a couple of weeks apart): before publishing any news entry, list every news entry live or drafted within 21 days either side (grep -rh -A2 '^news:' content/articles in kyun-source and here) and apply the thread cooldown in kyun-source docs/IN_THE_NEWS.md. An entry on a story thread that already has an entry within 21 days is held when it goes in the same direction (more of the same development); a very different direction (a reversal, or a genuinely different story under the same broad topic) is fine, and a distinct new development of top importance (Election Commission, delimitation, constitutional or other Matters 9-10 news, see the importance exception in docs/IN_THE_NEWS.md) always features (owner, 2026-12-10).
Each batch also has Hindi files at content/i18n/hi/<subject>/<id>.md and may have edited existing stories (backlinks).

## News batches (one entry per day; files listed)

### news-1: 2026-09-09 to 2026-09-18 | published 2026-12-10
- content/articles/people/oil-price.md
- content/articles/tech/foldable-phones.md
- content/articles/places/bab-el-mandeb.md
- content/articles/people/brics.md
- content/articles/tech/ai-slowdown.md
- content/articles/earth/bihar-floods.md
- content/articles/people/upi-charges.md
- content/articles/people/provident-fund.md
- content/articles/people/us-interest-rates.md
- content/articles/people/election-symbols.md

### news-2: 2026-09-19 to 2026-09-28 | published 2026-12-10
- content/articles/people/sanctions.md
- content/articles/earth/weak-monsoon.md
- content/articles/people/tata-group.md
- content/articles/people/bank-saturdays.md
- content/articles/places/imec-corridor.md
- content/articles/people/choosing-election-commissioners.md
- content/articles/people/stock-exchange.md
- content/articles/earth/drought-declared.md
- content/articles/people/un-security-council.md
- content/articles/how/power-cuts.md

### news-3: 2026-09-29 to 2026-10-08 | published 2026-12-10 (lines not marked held)
- content/articles/people/union-territory.md
- content/articles/people/ageing-india.md
- content/articles/food/msp.md
- content/articles/people/foreign-investors.md | held 2026-12-10 (replaced by womens-hockey (2 Oct) for variety: too many economy entries)
- content/articles/how/cockpit-security.md
- content/articles/pop/china-medals.md
- content/articles/body/optogenetics.md
- content/articles/how/logistics-cost.md | held 2026-12-10 (replaced by neutrinos (6 Oct) for variety)
- content/articles/numbers/rupee-value.md
- content/articles/wild/wildlife-decline.md

### news-4: 2026-10-09 to 2026-10-17 | published 2026-12-10 (lines not marked held)
- content/articles/tech/spectrum.md
- content/articles/people/international-law.md
- content/articles/people/right-to-protest.md
- content/articles/history/yemen-war.md
- content/articles/numbers/boom-and-bust.md | held 2026-12-10 (replaced by animals-grieve (13 Oct) for variety)
- content/articles/people/privatisation.md
- content/articles/earth/northeast-monsoon.md | held 2026-12-10 (repeat: monsoon/drought thread; weak-monsoon (09-20), drought-declared (09-26), power-cuts (09-28))
- content/articles/tech/indian-it-industry.md
- content/articles/tech/kids-social-media.md

### news-5: replacements 2026-10-02 to 2026-10-15 (sport, science, wildlife) | published 2026-12-10
Picks in content/plan/backfill/news-D.yml (owner, 2026-12-10: more relevant non-politics, non-economy news). Photos: content/plan/staging/news-bf-14/photos.yml. Hindi list: content/plan/i18n/hi/news-bf-14.txt.
- content/articles/pop/womens-hockey.md (2 Oct; backlink in pop/hockey-india, which has 9 front-matter links: trim to 8 before publish)
- content/articles/space/neutrinos.md (6 Oct; backlink in space/supernova)
- content/articles/wild/animals-grieve.md (13 Oct; backlink is in wild/wild-elephant-memory, part of unpublished unit-95: it goes live with unit-95; optionally add a backlink from an existing elephant story)
- content/articles/numbers/leap-second.md (15 Oct; backlink in numbers/leap-years, which also corrects its outdated "by 2035" leap-second line)
Published notes (2026-12-10): fact-checked by independent agents (logs content/plan/factcheck/log-news-5a.md, log-news-5b.md); hockey-india trimmed to 8 links (dropped plastic-made); animals-grieve front-matter links/embed switched from unit-95 ids to elephants-talk and elephants-india so it could go live now (no backlink to it from a live story yet: wild-elephant-memory adds one when unit-95 publishes); leap-second second source is now Xinhua (Paris Match and BIPM resolution page dropped as unopened); womens-hockey sources now Outlook, Onmanorama, ThePrint (PTI), National Herald.
Earlier fact-check notes: womens-hockey left out Lovlina's boxing gold and the venue (sources disagree); leap-second's 15 Oct vote date rests on Euronews and Paris Match Belgique (BIPM page gives the resolution, not the day): find a stronger second source or keep as is if both are reputable.

## Notes from publishing (2026-12-10)

- news-1 to news-4 backlinks are live in kyun-source (free-speech, trade-deficit and the others; brics inline link to rupee-value restored). Held entries (foreign-investors, logistics-cost, boom-and-bust, northeast-monsoon) are not in kyun-source: they were briefly published on 2026-12-10 before the variety hold landed and were withdrawn the same hour; their backlinks (stock-market clause, fastag-tolls, great-depression, monsoon) are NOT applied.
- kyun-source link lists trimmed to 8: election-commission (dropped computers-how), stock-market (dropped banyan, probability, mumbai), unions (dropped chicago), fastag-tolls (dropped money-banks), social-media (dropped emojis; 2026-12-10). Do not copy the older kyun-backfill versions of these files over kyun-source.
- people/brics: inline link to rupee-value restored 2026-12-10 (front-matter link stays trade-deficit).
- Photo lines for news entries are in content/plan/staging/news-bf-NN/photos.yml; copy them to kyun-source and run tools/merge_staging.py (it adds only ids that exist).

## Library batches

### unit-100 | published 2026-12-10 (fact-check logs log-unit-100a.md, log-unit-100b.md; staging: content/plan/staging/unit-100/, merged)
- content/articles/earth/earth-avalanches.md
- content/articles/earth/earth-crystal-cave.md
- content/articles/earth/earth-dust-storms.md
- content/articles/earth/earth-fire-tornado.md
- content/articles/earth/earth-geodes.md
- content/articles/earth/earth-lightning-capital.md
- content/articles/earth/earth-permafrost.md
- content/articles/earth/earth-quicksand.md
- content/articles/earth/earth-waterspouts.md
- content/articles/earth/earth-western-disturbance.md

### unit-76 | published 2026-12-10 (log-unit-76.md; staging merged)
- content/articles/sky/sky-albatross.md
- content/articles/sky/sky-biggest-flyers.md
- content/articles/sky/sky-bird-magnetic-sense.md
- content/articles/sky/sky-bird-sleep.md
- content/articles/sky/sky-bird-uv-vision.md
- content/articles/sky/sky-black-box.md
- content/articles/sky/sky-feathers.md
- content/articles/sky/sky-hollow-bones.md
- content/articles/sky/sky-moulting.md
- content/articles/sky/sky-v-formation.md

### unit-77 | published 2026-12-10 (log-unit-77.md; staging merged; sky-concorde's Diplodocus link was swapped to birds-dinosaurs and the sentence left unlinked: restore [tail of Diplodocus](lost-diplodocus-tail) in EN and HI when unit-83 publishes)
- content/articles/sky/sky-autopilot.md
- content/articles/sky/sky-bird-strike.md
- content/articles/sky/sky-concorde.md
- content/articles/sky/sky-ears-pop.md
- content/articles/sky/sky-great-indian-bustard.md
- content/articles/sky/sky-jumbo-jet.md
- content/articles/sky/sky-lightning-plane.md
- content/articles/sky/sky-plane-windows.md
- content/articles/sky/sky-sarus-crane.md
- content/articles/sky/sky-turbulence.md

### unit-83 | published 2026-12-10 (fact-check logs log-unit-83a.md, log-unit-83b.md; staging merged; sky-concorde Diplodocus link restored in EN and HI)
- content/articles/lost/lost-allosaurus.md
- content/articles/lost/lost-diplodocus-tail.md
- content/articles/lost/lost-first-dinosaur-found.md
- content/articles/lost/lost-giganotosaurus.md
- content/articles/lost/lost-iguanodon.md
- content/articles/lost/lost-oviraptor.md
- content/articles/lost/lost-pachycephalosaurus.md
- content/articles/lost/lost-parasaurolophus.md
- content/articles/lost/lost-spinosaurus.md
- content/articles/lost/lost-therizinosaurus.md

### unit-89 | published 2026-12-10 (fact-check logs log-unit-89a.md, log-unit-89b.md; staging merged)
- content/articles/ocean/ocean-brine-pools.md
- content/articles/ocean/ocean-dead-zones.md
- content/articles/ocean/ocean-how-many.md
- content/articles/ocean/ocean-marine-snow.md
- content/articles/ocean/ocean-red-tide.md
- content/articles/ocean/ocean-rip-currents.md
- content/articles/ocean/ocean-rogue-waves.md
- content/articles/ocean/ocean-sea-foam.md
- content/articles/ocean/ocean-whirlpools.md
- content/articles/ocean/ocean-why-blue.md

### unit-95 | published 2026-12-10 (fact-check logs log-unit-95a.md, log-unit-95b.md; staging merged; zebra-stripes dropped the unopened Caro 2016 book source; wild-elephant-memory now gives live animals-grieve its backlink)
- content/articles/wild/wild-chimp-tools.md
- content/articles/wild/wild-elephant-memory.md
- content/articles/wild/wild-elephant-trunk.md
- content/articles/wild/wild-giant-panda.md
- content/articles/wild/wild-gorilla.md
- content/articles/wild/wild-hibernation.md
- content/articles/wild/wild-hippo.md
- content/articles/wild/wild-polar-bear.md
- content/articles/wild/wild-porcupine.md
- content/articles/wild/wild-zebra-stripes.md

## PAUSED by owner (2026-12-10): do not write any new units; no new batches. Units 83, 89 and 95 published 2026-12-10; no draft batches remain.
Scheduled backfill runs since the pause find nothing to do and skip; owner notified once on 2026-12-26 (later runs stay silent until the pause is lifted here).

## Library units not written yet

units 78-82, 84-88, 90-94, 96-99, 101-125 (content/plan/units/). Write them per content/plan/backfill/BRIEF-library.md, then they become draft batches here.

## Existing stories edited by the drafts (backlinks; merge them with their batch)

- content/articles/body/nervous-system.md
- content/articles/earth/droughts.md
- content/articles/earth/monsoon.md
- content/articles/earth/rivers-himalaya.md
- content/articles/history/economic-reforms-1991.md
- content/articles/history/great-depression.md
- content/articles/history/russia-ukraine.md
- content/articles/history/united-nations.md
- content/articles/history/us-iran-conflict.md
- content/articles/how/electricity-home.md
- content/articles/how/fastag-tolls.md
- content/articles/how/made-phone-screens.md
- content/articles/how/radio-waves.md
- content/articles/people/airport-security.md
- content/articles/people/company-board.md
- content/articles/people/democracy-india.md
- content/articles/people/election-commission.md
- content/articles/people/free-speech.md
- content/articles/people/g20.md
- content/articles/people/india-oil.md
- content/articles/people/old-age-india.md
- content/articles/people/pensions-old-age.md
- content/articles/people/states-india.md
- content/articles/people/stock-market.md
- content/articles/people/supply-demand.md
- content/articles/people/trade-deficit.md
- content/articles/people/unions.md
- content/articles/people/usa-economy.md
- content/articles/people/world-court.md
- content/articles/places/bengaluru.md
- content/articles/places/suez-canal.md
- content/articles/pop/asian-games.md
- content/articles/tech/ai-safety.md
- content/articles/tech/social-media.md
- content/articles/tech/upi-payments.md
- content/articles/wild/extinction-today.md
