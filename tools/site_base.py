"""The one place the public host is set. Every canonical, sitemap, robots.txt, og:image and share link reads BASE.

    KYUN_BASE=https://kyun.ki/ sh tools/build_all.sh    # override for one build

To move host, change DEFAULT_BASE here (or export KYUN_BASE in the daily run)."""
import os

DEFAULT_BASE = 'https://kyun-rosy.vercel.app/'
BASE = os.environ.get('KYUN_BASE') or DEFAULT_BASE
if not BASE.endswith('/'):
    BASE += '/'
