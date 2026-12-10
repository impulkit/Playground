# Backfill status (source of truth for the fact-check task)

States: draft (written, not fact-checked) -> published (checked, merged into kyun-source, live). held = not to be published (reason given); held files are left out of every publish.

Repeat rule (owner feedback, 2026-12-10: too many similar stories a couple of weeks apart): before publishing any news entry, list every news entry live or drafted within 21 days either side (grep -rh -A2 '^news:' content/articles in kyun-source and here) and apply the thread cooldown in kyun-source docs/IN_THE_NEWS.md. An entry on a story thread that already has an entry within 21 days is held, not published.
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

### news-3: 2026-09-29 to 2026-10-08 | draft (publish only the lines not marked held)
- content/articles/people/union-territory.md
- content/articles/people/ageing-india.md
- content/articles/food/msp.md
- content/articles/people/foreign-investors.md | held 2026-12-10 (repeat: stock-market thread; stock-exchange (09-25) one week earlier)
- content/articles/how/cockpit-security.md
- content/articles/pop/china-medals.md
- content/articles/body/optogenetics.md
- content/articles/how/logistics-cost.md
- content/articles/numbers/rupee-value.md | held 2026-12-10 (repeat: RBI/Fed rates and rupee thread; us-interest-rates (09-17) 20 days earlier)
- content/articles/wild/wildlife-decline.md

### news-4: 2026-10-09 to 2026-10-17 | draft (publish only the lines not marked held)
- content/articles/tech/spectrum.md
- content/articles/people/international-law.md | held 2026-12-10 (repeat: Nobel thread; optogenetics (10-05) five days earlier)
- content/articles/people/right-to-protest.md | held 2026-12-10 (repeat: Election Commission thread; choosing-election-commissioners (09-24) and election-symbols (09-18))
- content/articles/history/yemen-war.md
- content/articles/numbers/boom-and-bust.md | held 2026-12-10 (repeat: Nobel thread; optogenetics (10-05))
- content/articles/people/privatisation.md
- content/articles/earth/northeast-monsoon.md | held 2026-12-10 (repeat: monsoon/drought thread; weak-monsoon (09-20), drought-declared (09-26), power-cuts (09-28))
- content/articles/tech/indian-it-industry.md | held 2026-12-10 (repeat: stock-market thread; stock-exchange (09-25) and live ipo (10-28) 12 days later)
- content/articles/tech/kids-social-media.md

## Notes from publishing (2026-12-10)

- news-1/news-2 backlinks are live in kyun-source. The northeast-monsoon sentence in earth/monsoon.md and the foreign-investors clause in people/stock-market.md belong to held entries: do not apply them. Likewise skip the backlinks of other held entries (free-speech -> right-to-protest, world-court -> international-law, great-depression -> boom-and-bust, trade-deficit -> rupee-value, bengaluru -> indian-it-industry).
- kyun-source link lists trimmed to 8: election-commission (dropped computers-how), stock-market (dropped banyan, probability, mumbai), unions (dropped chicago). Do not copy the older kyun-backfill versions of these files over kyun-source.
- people/brics: the link to rupee-value (news-3, unpublished) was replaced by trade-deficit and the inline link unlinked. rupee-value is held, so leave it.
- Photo lines for news entries are in content/plan/staging/news-bf-NN/photos.yml; copy them to kyun-source and run tools/merge_staging.py (it adds only ids that exist).

## Library batches

### unit-100 | draft (staging: content/plan/staging/unit-100/)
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

### unit-76 | draft (staging: content/plan/staging/unit-76/)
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

### unit-77 | draft (staging: content/plan/staging/unit-77/)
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

### unit-83 | draft (staging: content/plan/staging/unit-83/)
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

### unit-89 | draft (staging: content/plan/staging/unit-89/)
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

### unit-95 | draft (staging: content/plan/staging/unit-95/)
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
