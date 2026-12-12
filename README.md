# maqasid

المقاصد عند الإمام الشاطبي, in Arabic and the languages Bahith has translated it into, at https://maqasid.info.

Since 2026-12-11 its pages come from Bahith (book 8603): the Arabic and every
translation Bahith has, page for page as Bahith has them. Export them again
from the bahith folder with

    php artisan library:export-site 8603 --out=../maqasid

which keeps `book.json` and `contents.json` and builds the site. Fix the text
in Bahith, not in `ar/` or the language folders, which the export overwrites.
The site is built by the book engine (`../new-book-engine`); to rebuild only,
from the engine folder run

    python3 scripts/build_site.py ../maqasid
    python3 scripts/check_site.py ../maqasid

Don't edit `index.html`, `reader.html`, `assets/` or the `ar/` / `en/`
`.html` files: the build overwrites them. Design changes go in the
engine's `template/`.
