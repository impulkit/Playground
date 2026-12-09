# New library articles: writer brief

Repo: /home/claude/playground (branch kyun-source). Never commit, push, or run git commands that change anything. Many agents write at the same time: only create the files named here (your unit's articles, their Hindi versions, your staging folder, your Hindi unit list). Do not edit other articles or shared files in content/.

Your unit file is content/plan/units/unit-XX.txt (given in your task): 10 lines `NEW|subject|id|title`.

## Part 1: English

Follow docs/WRITERS_BRIEF.md completely (read it all, including "Lessons from the first fact-check" and "Round 4: make it crazy interesting"), plus docs/STYLE_GUIDE.md and docs/LINKING_BRIEF.md. Read the model article content/articles/food/lunchbox-dabbawala.md and one recent article in your subject, and match their shape, length (body 550 to 800 words) and voice.

Before writing each article, check it doesn't duplicate an existing one (grep the key words in titles under content/articles). If it does, pick a sharper angle the library lacks and keep the id.

Accuracy first: check every number, record, "first/only/biggest" claim and recent figure with a quick WebSearch; give years for counts that change ("about 3,600 (2022 count)"). Sources must be real ones you know exist or opened.

Staging folder content/plan/staging/unit-XX/: photos.yml (required, one line per article), and timeline.yml, places.yml, dictionary.yml where useful, as the writers brief describes.

Run `python3 tools/check_articles.py --unit unit-XX` and fix every ERROR and the sensible warnings. Re-read two articles: anything that sounds like a brochure or a chatbot gets rewritten.

## Part 2: Hindi

For each of your 10 articles, write content/i18n/hi/<subject>/<id>.md following docs/TRANSLATION_BRIEF.md (read it all: natural spoken Hindi of a family in Patna or Indore, तुम, local comparisons, every fact and link id unchanged, 3 to 6 dictionary words). Put the list as `subject|id` lines in content/plan/i18n/hi/unit-XX.txt and run `python3 tools/check_i18n.py hi --unit content/plan/i18n/hi/unit-XX.txt`. Fix every ERROR.

Reply in under 80 words: articles written (English and Hindi), any topic you changed, and facts you left out or weren't sure of.
