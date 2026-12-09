# Backfill "In the News" entries: writer brief

Repo: /home/claude/playground (branch kyun-source). Never commit, push, or run git commands that change anything. Other agents are writing other entries in the same folder at the same time: only touch the files named here.

Kyun's daily "In the News" run started on 18 October 2026. You are writing entries for missing earlier days. Each pick (date, headline, facts, sources, title, id, subject) is already chosen in content/plan/backfill/news-A.yml, news-B.yml or news-C.yml. Your dates are given in your task.

Read first, completely: docs/IN_THE_NEWS.md (the rules for the entry and the news block), docs/STYLE_GUIDE.md, docs/WRITERS_BRIEF.md (article format, banned words, links, accuracy), and the reference entry content/articles/pop/great-captain.md. Match the reference's shape and depth.

## For each of your picks

1. Re-open the pick's sources (WebFetch) and confirm the news facts. Search for more if needed. If a fact can't be confirmed in two reputable sources, leave it out. List only sources you actually opened.
2. Make sure the library doesn't already answer the question (grep titles in content/articles). If it does, sharpen the angle to one it doesn't answer and change the id/title accordingly.
3. Write content/articles/<subject>/<id>.md: a normal evergreen Kyun entry, 1,000 to 1,400 words, 7 to 9 sections as in docs/IN_THE_NEWS.md, 6 to 8 facts, 6 front-matter links (at least 2 to other subjects; only ids that exist in content/articles or content/plan/catalogue.txt), one {{story:id}} embed, 6+ inline story links, 3 to 6 dictionary words ([word](?id), ids from content/dictionary.yml), quiz in predict format, try_this, myth. The body must read the same in five years: no dates of this news, no "recently", nothing pointing at this week.
4. Add the `news:` block (front matter) dated to the pick's date, with headline, 4 to 6 plain past-tense sentences, and the sources you opened ("Outlet, D Month 2026").
5. Run `python3 tools/check_articles.py content/articles/<subject>/<id>.md` and fix every ERROR (and sensible warnings).
6. Backlink: add one inline link to your entry from the most related existing story (one natural sentence edit, or a front-matter link with a `why`). Re-run check_articles on that file.
7. Photo: append `<id>: Exact English Wikipedia page title | fallback page` to content/plan/staging/<your group>/photos.yml (a place, object, map or building page, never a page whose lead image is a person).
8. Hindi: write content/i18n/hi/<subject>/<id>.md following docs/TRANSLATION_BRIEF.md (natural spoken Hindi of a Patna or Indore family, तुम, news block headline and text translated with date and sources unchanged). Write the list of your entries as `subject|id` lines to content/plan/i18n/hi/<your group>.txt and run `python3 tools/check_i18n.py hi --unit content/plan/i18n/hi/<your group>.txt`; fix every ERROR. If the backlinked story has a Hindi file, mirror the link change there.

Finally run `python3 tools/build.py >/dev/null && echo ok` to be sure nothing is skipped (if the build reports your entry skipped, fix it).

Reply in under 100 words: the entries written (date: title), and anything you softened, couldn't confirm, or changed from the pick.
