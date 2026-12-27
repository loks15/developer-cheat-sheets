# Contributing

Thank you for helping. Corrections are always welcome, and so are ideas for new sheets: [open an issue](../../issues) first if you are planning something large.

## Before you start

You need Node.js 20 or later and Python 3. There is nothing to install: the scripts use only Node.js itself.

```bash
npm run check        # run every example, check line lengths, generated files and links
npm run build        # redraw the posters and README sections after a change
npm run check:live   # check every link to readmedaily.com loads (needs the internet)
```

`npm run check` also runs on every pull request, so a change that fails it cannot be merged.

## How a sheet is written

Each sheet is one `README.md` in `sheets/<category>/<sheet>/`. Write only what is outside the generated blocks:

```markdown
# Python cheat sheet

<!-- generated:header -->
<!-- /generated:header -->

## Strings and numbers          ← a group

### Slicing                     ← a card: one code block, then one link

(code block here)

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/python/#slicing)

<!-- generated:footer -->
<!-- /generated:footer -->
```

`npm run build` fills the header (poster, contents) and footer (other sheets), and draws `poster.svg` from the first code block of every card. The category pages and the gallery in the root README are generated from `data/sheets.json`.

## Rules for examples

- **Short lines.** No code line may be longer than 44 characters, or it would be cut off on the poster.
- **Checked results.** Show a result with `→` at the end of an expression line, and make it a literal that the check can compare:

  ```js
  "abc".toUpperCase(); // → "ABC"
  ```

  ```python
  "abc".upper()  # → 'ABC'
  ```

  Python needs two spaces before the `#`. Do not put `→` on a declaration (`const x = …`) or inside an indented block: write the result on its own line, as an expression.
- **Code that cannot run here** (it needs a browser, network or files) goes in a block marked `norun`, such as ```` ```js norun ````, and has no `→` results. SQL and JSX blocks are never run, so check them against MySQL 8 or React 19 yourself.
- **Every card links to the site.** The link must point to the matching card on the full sheet: `https://readmedaily.com/cheatsheets/<sheet>/#<card-id>`. `npm run check:live` confirms the anchor exists.
- **Condensed, not copied.** A sheet here is a short selection, about 15 cards, in its own words. The full sheet on the site keeps the complete set.

## Adding a sheet

1. Add it to its category in `data/sheets.json` with a `slug` (its folder name and its page at `readmedaily.com/cheatsheets/<slug>/`), a `title` and a one-sentence `summary`. A new category needs an `id`, `title` and `summary`.
2. Create `sheets/<category>/<slug>/README.md` as above.
3. Run `npm run build`, open `poster.svg` to check it looks right, then run `npm run check` and `npm run check:live`.
4. Run `npm run preview-image` (it needs `npm install --no-save sharp` once) to update the banner image, and upload `assets/social-preview.png` under **Settings → General → Social preview**.

## Writing style

Plain language and British spelling (behaviour, colour). Readable names, one idea per card, no clever tricks.
