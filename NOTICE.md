# Notice

edu-pixel is the pixel animation trainer of EduProstir (page `/pixel/`).

It is a modified copy of Piskel, https://github.com/piskelapp/piskel,
commit 2c7bf4d (2026-12-21), by Julian Descottes and contributors, under the
Apache License 2.0 (see `LICENSE`).

Changes made for EduProstir:

- `src/js/edu/` and `src/css/edu.css`: the lesson list, the lesson task card
  and the step checks; the passed lessons go to the EduProstir account.
- Ukrainian text of the editor: `scripts/edu/uk.json` and
  `scripts/edu/uk-html.json`, applied with `node scripts/edu/translate.js`.
  Some text is in the code itself: the layer names ("Шар 1"), the FPS label
  of the preview ("кадр/с"), the Ukrainian plurals of the PNG export, and the
  reason that disables the next button of the import wizard.
- `Base64.toText` reads the text as UTF-8, so a .piskel file or a palette
  file with non-ASCII names (such as "Шар 1") opens with the same names.
- `FileUtils.downloadAsFile` publishes the `FILE_DOWNLOADED` event.
- The e2e tests open the editor at `/?lesson=free` and expect the Ukrainian
  text.

The libraries in `src/js/lib` keep their own licenses.
