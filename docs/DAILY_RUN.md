# Daily run: publish the day's "In the News" entry

This is what the midnight scheduled task does, start to finish. Each run starts in a fresh workspace.

**Two hard rules (read first):**

1. **Date = today in India.** The story date (`news: date:` in the English and Hindi files, and anything else dated for the entry) is today's date in India: get it with `TZ=Asia/Kolkata date +%F`. Never use the UTC date (plain `date +%F` on the server); the run starts at midnight India time, when UTC is still on the previous day.
2. **Short, plain titles.** The `title:` must be at most 7 words, a plain question a curious person would actually ask. Good: `What is genocide?`, `Why do superpower meetings matter?`, `Why can't we quit fossil fuels?`. The same goes for the Hindi `title:` (short, plain, everyday Hindi; e.g. `हम जीवाश्म ईंधन क्यों नहीं छोड़ पाते?`).

## 0. Set up

```
git clone -b kyun-source https://github.com/impulkit/Playground.git kyun-src
git clone https://github.com/impulkit/Playground.git playground
cd kyun-src
```

Today = the new date in India (Asia/Kolkata). The entry is dated today and reports news that has already happened (usually the last 24 to 48 hours).

## 1. Pick (docs/IN_THE_NEWS.md is the rulebook; read all of it)

- Read the daily entries of the last 30 days: `grep -rl '^news:' content/articles` and their `news:` dates and headlines, and name each one's story thread (see the thread cooldown in docs/IN_THE_NEWS.md). Read `content/plan/news-bank.yml`; an item with `publish_on: <today>` wins if its event has happened.
- Search broadly with many WebSearch queries in one turn: India (government, courts, Parliament, states), world, economy, business and tech, science, space, health, environment, society, culture and sport. Open the pages you rely on.
- List every real candidate. For each, write the question the entry would answer. The entry must explain that news itself, not a side topic attached to it.
- Write down the 30-day bucket tally and which buckets are hungry or at their cap (docs/IN_THE_NEWS.md, 30-day balance), and run extra searches for the hungry ones.
- Score Matters, Talk, Lasting, Why-able (1 to 10), then apply the balance adjustment (+3 hungry bucket, -3 capped bucket; the pick still needs 24 of 40 before the adjustment). Apply the variety rule (at most 2 per bucket in 7 days) and the thread cooldown (no new entry on a story thread that had one in the last 21 days if the news goes in the same direction; a very different direction, such as a reversal or a genuinely different story, is fine; a smaller same-direction twist goes into the existing entry's `news:` box; a distinct new development scoring Matters 9 or 10, such as Election Commission, delimitation or constitutional news, features anyway). Drop anything the library already answers (grep content/articles).
- Pick the top one. Bank strong runners-up in news-bank.yml with score and use_by.

## 2. Write (a separate writer agent, Opus)

Brief it with docs/IN_THE_NEWS.md, docs/STYLE_GUIDE.md and a reference entry (content/articles/pop/great-captain.md). Evergreen body, news only in the `news:` block, past tense, sources it actually opened, 1,000 to 1,400 words, 7 to 9 sections, 6 to 8 facts, 6 links, quiz, try_this, a photos.yml line (never a person), a backlink from a related story. `python3 tools/build.py` must not skip it.

## 3. Fact-check (a different agent, Opus, that did not write it)

Verify every claim with WebSearch, fix or soften, remove any source it cannot open, check neutrality and that nothing outside the news block points at this week. Rebuild.

## 4. Hindi (Opus)

Write `content/i18n/hi/<subject>/<id>.md` per docs/HINDI_STYLE.md (it overrides docs/TRANSLATION_BRIEF.md for Hindi; news date and sources exact), mirror any link changes in the Hindi files of edited stories, then a strict editor reread. `python3 tools/check_i18n.py hi` must show 0 errors.

## 5. Build

```
export KYUN_BASE=https://kyun-rosy.vercel.app/   # public host for canonicals, sitemap, robots, og:image; default lives in tools/site_base.py
export KYUN_PHOTOS=../playground/kyun/photos.json   # the published photos.json (main); first-screen photos are baked from it. Without it the build bakes none
sh tools/build_all.sh
```

## 6. Save the source first, then publish the built files

Source goes to `kyun-source` **before** built files go to `main`. If the run dies after this step, the entry is safe in source and the next run rebuilds it; the other order silently un-publishes it the next day.

```
cd ../kyun-src && git add -A content docs tools app web && git commit -m "Daily entry <date>: <id>"
git pull --rebase -q origin kyun-source && git push origin HEAD:kyun-source \
  || (git pull --rebase -q origin kyun-source && git push origin HEAD:kyun-source)
```

Stop here if that push failed twice: do not publish built files that source does not have.

```
cd ../playground && git pull --rebase -q origin main
cp kyun/photos.json /tmp/photos.json.keep
rm -rf kyun/* && cp -r ../kyun-src/dist-web/* kyun/ && cp /tmp/photos.json.keep kyun/photos.json
python3 -c "import glob,os,re;[os.remove(f) for f in glob.glob('kyun/**/*.*',recursive=True) if re.search(r'/(core|shell|app)\.[0-9a-f]+\.(json|js)$',f) and os.path.basename(f) not in open(os.path.join(os.path.dirname(f),'index.html'),encoding='utf-8').read()]"   # drop data files the page no longer uses
git add -A kyun && git commit -m "Kyun: <date> In the News (<title>)"
git pull --rebase -q origin main && git push origin HEAD:main \
  || (git pull --rebase -q origin main && git push origin HEAD:main)
```

Never overwrite kyun/photos.json with an older copy; the photo bake workflow updates it after each push (that is why the publish push rebases first).

## 7. Report

Send the user a short message: today's title, the news line, why it won (scores of the top 3), and anything softened or unsure.

If no candidate passes the Dad test, publish the best banked item whose event has happened. If nothing qualifies, publish nothing and say why.

## Trending today (optional, each day)
Home's "Trending today" already mixes today's story, its links, this week's news and seasonal stories (content/trending.yml).
If something is big today (a match, a launch, a festival), add `content/trending/YYYY-MM-DD.yml`:
```yaml
- {id: cricket-records, why: "India play Australia today"}
- {id: chandrayaan-3, why: "ISRO's launch this morning"}
```
Up to 3 picks; ids must be existing stories. They show first, with the `why` line.


## Share picture for the new edition
After adding the day's story and building once, run `node tools/make_og.js`, then build again before publishing.
It draws `web/og/news/<id>.jpg` (the WhatsApp preview for that edition) and refreshes the home and subject cards.
Positioning on every card and page: "Big things, explained simply. For anyone curious, 8 to 80."

## Topical and Trending (how Home stays on the news)
- Each news entry's `links` plus its closest related stories become its "behind the news" set (built automatically into TOPIC).
- Home cover = the best unread story behind the latest news; every 6th feed card is topical; Trending only ranks topical stories
  (plus one evergreen story if it spikes to 3x its usual level). Rules live in `Topical` and `Trending` in app/main.js.
- Give each new entry 6+ good `links`: they decide what Home shows all week.
- Big day? Add `content/trending/YYYY-MM-DD.yml` (see above).
