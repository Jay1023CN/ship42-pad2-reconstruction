# README art generator

Builds the localized cover, buttons, and photo captions in `docs/assets/readme/<lang>/` from the English originals in `docs/assets/readme/`.

- `i18n.json` holds the strings and the font for each generated language (`zh-TW`, `ja`, `ko`, `es`, `fr`, `de`). `en` and `zh-CN` were made by hand and are not regenerated.
- `prep.py` erases the English text from the base art. `render.cjs` sets the localized text with Chromium. `finalize.py` converts the cards to WebP.
- Needs Python with Pillow and NumPy, Node with Playwright, and the Noto Sans fonts: `npm i @fontsource/noto-sans-jp @fontsource/noto-sans-kr @fontsource/noto-sans-tc`, then run `FONTS=node_modules/@fontsource ./build.sh`.

`badges.cjs` renders the badge row (CC BY 4.0, glTF 2.0, size, Blender, Hi3D) to `docs/assets/readme/badges/` as 2x PNGs from shields.io's `for-the-badge` style, so the README serves them from the repository instead of hot-linking shields.io: `node badges.cjs`.

The README pages themselves are plain Markdown, one file per language, linked from the language bar at the top of each.
