# README art generator

Builds the localized cover, buttons, and photo captions in `docs/assets/readme/<lang>/` from the English originals in `docs/assets/readme/`.

- `i18n.json` holds the strings and the font for each generated language (`zh-TW`, `ja`, `ko`, `es`, `fr`, `de`). `en` and `zh-CN` were made by hand (the English page is `README.en.md`, the default `README.md` is Chinese) and are not regenerated.
- `prep.py` erases the English text from the base art. `render.cjs` sets the localized text with Chromium. `finalize.py` converts the cards to WebP.
- Needs Python with Pillow and NumPy, Node with Playwright, and the Noto Sans fonts: `npm i @fontsource/noto-sans-jp @fontsource/noto-sans-kr @fontsource/noto-sans-tc`, then run `FONTS=node_modules/@fontsource ./build.sh`.

The README pages themselves are plain Markdown, one file per language, linked from the language bar at the top of each. `README.md` is Simplified Chinese (the default page), and the English version is `README.en.md`.
