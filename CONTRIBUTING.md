# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** Spanish-speaking beginners. The app, the narrator and the notes are in Spanish (Latin
  American, with *tú*); the course teaches everyday Guaraní, as spoken in Paraguay.
- **Phrases** (`app/course.js`): `{ id, en: meaning in Spanish, th: Guaraní, note }`. The note is a list of
  segments, `{ en: Spanish }` or `{ th: Guaraní }`, so the Guaraní voice says the Guaraní.
- **Gender:** `{m|f}` changes with the learner, `{>m|f}` with the person they talk to. The text, its guide and
  its meaning use the same marks.
- **Pronunciation guide:** leave `rom` out: it is made from the spelling (`romanize` in `app/lang.js`), in Spanish
  letters. If the guide for a word is wrong, add the word to `EXCEPT` there.
- **Check your work:** `node tools/check_course.js` catches duplicates, words without a guide, and words
  without a meaning.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
