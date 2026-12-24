# Checking the Guaraní (and the Spanish): a guide for the native speaker

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye
before learners rely on it. The phrases are in [app/course.js](../app/course.js), the conversations in
[app/dialogues.js](../app/dialogues.js). Most of the Guaraní is the same as in the
[course for English speakers](https://github.com/THEBEST1278/Learn-Guarani-Pimsleur-Style); the Spanish side is new.

## What to look for

1. **Would a Paraguayan actually say it this way?** The course teaches everyday Guaraní, as spoken in Paraguay.
2. **The Spanish meanings and notes.** They are in Latin American Spanish (with *tú*). Change anything
   that sounds wrong or too regional.
3. **The pronunciation guide,** written in Spanish spelling (aguyje: a-guü-DYE).
4. **The computer voice.** Listen in the app: if a voice says something wrong, note it. Your recording
   (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon), or tell Claude the phrase id (like `hello`) and the fix. After
changing a phrase, run `node tools/check_course.js` and `python3 tools/generate_audio.py`.

Also worth a look: the sounds in [app/letters.js](../app/letters.js), the sound pairs in
[app/tones.js](../app/tones.js), the new sentences in [app/drills.js](../app/drills.js), the word stories
and families in [app/etymology.js](../app/etymology.js), the songs in [app/songs.js](../app/songs.js) and
the word meanings in [app/lexicon.js](../app/lexicon.js).

## Please check these first

| Phrase id | Question |
|---|---|
| `youre-welcome` | *ndaipóri mba'érepa*: ¿es lo que se dice por "de nada", o es mejor otra cosa? |
| `goodbye` | *jajoechapeve*: ¿natural para despedirse? |
| `good-evening` | *mba'éichapa nde pyhare?*: ¿se usa al llegar de noche? |
| `sorry` | *chediskulpa*: ¿está bien esta escritura del préstamo? ¿O mejor *cheñyrõ*? |
| `lower` | *emboguejymi chéve*: ¿natural para pedir rebaja? |
| `enough` | *aguyje, oĩma*: ¿es lo que se dice al dejar la ronda de tereré? |
| `no-sugar` | *asuka'ỹre*: ¿o *asuka'ỹ*? |
| `juice` | *narã rykue*: ¿o simplemente *húgo*? |
| `are-you-paraguayan` | *nde paraguáyopa? / paraguáyapa?*: ¿o *nde paraguái*? ¿Se distingue la mujer? |
| `older-brother` | *che ryke'y / che kyvy*: las palabras de familia según quién habla: ¿bien? (también *reindy*, *ryke*) |
| `swim` | *jaha jajahu*: ¿vale para ir a nadar al río, o solo para bañarse? |
| `happy-birthday` | *vy'apavẽ nde arambotýre*: ¿es lo que se dice? |
| `christmas` | *vy'apavẽ Navidápe*: ¿o hay algo más natural? |
| `hopefully` | *hi'ãite!*: ¿se dice así, solo? |
| `stolen` | *oñemonda che pumbyry*: ¿bien para "me robaron", o *oñemonda chehegui*? |
| `dont-forget` | *ani nderesarái chehegui*: ¿es la forma correcta después de *ani*? |
| `dont-whistle` | *ani retumuñe'ẽ pyhare*: ¿*tumuñe'ẽ* o *turuñe'ẽ* para silbar? |
| `wont-forget` | *araka'eve ndacheresaraimo'ãi*: ¿natural? |
| `cant-come` | *ndaikatúi aju*: ¿natural? |
| `when-arrive` | *ag̃uahẽvo*: ¿o *ag̃uahẽrõ*? |
| Mezcla | Los precios, la hora y algunos préstamos van en español, como habla la gente. ¿Demasiado, o muy poco? |
| Canciones | La letra de las canciones y del salmo se escribió para este curso: ¿suena a guaraní? |
| Regional Spanish | The Spanish uses *colectivo*, *yuyos*, *guampa* and *mandioca*, as in Paraguay, with *tú*. Fine? |

## Please record these first

The computer voice is least clear on these 24 of the 423 main phrases (a speech recognizer could not write them
down), mostly single words. A native recording of these helps the most:

*heẽ*, *irundy*, *po*, *pa*, *sa*, *su*, *pirapire*, *ahase*, *ka'a*, *jakaru!*, *so'o*, *pira*, *kesu*, *ao*, *ambuémi*, *akañy*, *eike!*, *aguatase*, *jaha jajahu*, *jasy*, *pohã*, *vy'apavẽ!*, *hasy*, *jey*
