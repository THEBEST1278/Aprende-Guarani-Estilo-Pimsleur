# Aprende guaraní de oído

*ñañe'ẽ guaraníme*

Un curso de **guaraní paraguayo** gratis, explicado en español, que se aprende **escuchando y hablando, sin
tener que leer al principio**. Funciona como Pimsleur y Anki juntos. El narrador habla español; las voces
hablan guaraní. El guaraní lo
hablan millones de personas en Paraguay y en sus países vecinos, y es idioma oficial junto al español.

Está hecho a partir de [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) de NewhopeLaw: el mismo
método y el mismo motor.

## Cómo usarlo

1. **Cada día: Palabras.** Toca Empezar. Unos 15 minutos.
2. **Después de cada unidad: Conversar.** Su lección pone las palabras en una conversación. Sin manos,
   de 20 a 30 minutos.
3. **Desde la segunda semana: Sonidos.** Los sonidos del guaraní, unos minutos al día.
4. **Unos minutos, cuando puedas: Escuchar › Sonidos difíciles.**

La tarjeta **Hoy** en Palabras siempre dice qué sigue. Ver [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## La pronunciación

- **Una guía de pronunciación con letras del español,** con la sílaba fuerte en mayúsculas, sacada de la
  escritura (`romanize` en [app/lang.js](app/lang.js)): *aguyje* es *a-guü-DYE*. La *ü* es la *y* guaraní: labios de
  i, lengua hacia atrás. Una *ⁿ* pequeña quiere decir que la vocal sale por la nariz: *porã* es *po-RAⁿ*. La
  marca *'* es el puso, un corte en la garganta; *sh* es la de pedir silencio; *dy* es una y fuerte.
- **Sonidos:** tarjetas en 5 grupos: las seis vocales, las nasales, el puso, y las consonantes.
- **Escuchar › Sonidos difíciles:** pares como *tupa / Tupã*, *ou / o'u*, *sy / su*.
- **Toca cualquier palabra** en el texto que se ilumina: la tarjeta de la palabra muestra cómo se dice y qué
  significa.

## El método

- **Palabras** son tarjetas de audio con repaso espaciado. Cada frase tiene dos tarjetas: *¿Qué significa?*
  (guaraní → español, entrena el oído) y *¿Cómo se dice…?* (español → guaraní, entrena la boca).
- **Conversar** es una lección al estilo Pimsleur para cada unidad, alrededor de una conversación entre
  Kalo y Arami ([app/dialogues.js](app/dialogues.js)).
- **Canciones:** *Pa'i Martín*, *Vy'apavẽ ndéve*, *Mbyja'i* (melodías de todos, con letra hecha para el curso) y el Salmo 23.
- **Familias de palabras:** las piezas con que se arman las palabras (*aha*, *ahase*, *aháta*).

### Las voces

Microsoft y Apple no tienen voz en guaraní. La voz de computadora es el modelo abierto MMS de Meta,
[facebook/mms-tts-grn](https://huggingface.co/facebook/mms-tts-grn) (licencia CC BY-NC 4.0). Kalo es esa voz;
Arami es la misma, más aguda (`tools/generate_audio.py`). `tools/pick_takes.py` hace varias tomas de cada frase,
deja que el reconocedor de voz de Meta escriba lo que oye, y se queda con la más clara. Sigue siendo una
computadora: las grabaciones de un hablante nativo son la verdadera solución. El narrador en español es la voz del
navegador. Las grabaciones de un hablante nativo reemplazan a las voces de computadora frase por frase: se
graban en [record.html](record.html), con los pasos de [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Estado

- El mismo curso, explicado en inglés: [Learn Guaraní](https://github.com/THEBEST1278/Learn-Guarani-Pimsleur-Style).
- **35 unidades (A1 y A2)**: 423 frases, 35 conversaciones, frases nuevas para escuchar, 4 canciones.
- Cada frase debe revisarla un hablante nativo: [docs/REVIEW.md](docs/REVIEW.md).

## Cómo está organizado

```
index.html              la app
app/lang.js             lo que el motor necesita saber del guaraní
app/course.js           el curso: unidades y frases  ← aquí se agrega material
app/dialogues.js        una conversación para cada unidad
app/lexicon.js          el significado de cada palabra, para la tarjeta de la palabra
app/letters.js          los sonidos, para la pestaña Sonidos
app/tones.js            los pares de Sonidos difíciles
app/drills.js           frases nuevas para Escuchar › Frases nuevas
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        de dónde vienen las palabras, las familias
app/songs.js            las canciones
app/app.js              el motor (del curso de tailandés), en español
audio/male, audio/female    las voces de computadora (tools/generate_audio.py)
audio/native            las grabaciones de un hablante nativo (tools/add_native.py)
worker/                 la sincronización entre dispositivos (un Cloudflare Worker)
```

### Agregar frases

Agrega un item a una unidad de `app/course.js`:

```js
{ id: 'want-water', en: 'quiero agua', th: 'aipota y' },
```

Y luego:

```sh
pip install torch transformers scipy pyworld "setuptools<81"      # y ffmpeg
node tools/check_course.js          # errores: repetidas, palabras sin significado
python3 tools/pick_takes.py         # la toma más clara de cada frase nueva (lento, opcional)
python3 tools/generate_audio.py     # las voces para cada frase nueva
node tools/recording_list.js        # las listas para grabar
sh tools/bump.sh                    # versión nueva, para que las apps instaladas se actualicen
```

## Mazo de Anki

Todo el curso (menos las canciones) es también un mazo de Anki, con submazos para las unidades, los sonidos,
las conversaciones, las frases nuevas y las familias de palabras, y las mismas grabaciones (la de un hablante
nativo donde la hay). `.github/workflows/anki.yml` lo vuelve a crear cada vez que cambian el curso o sus audios
y lo adjunta a la [versión anki](../../releases/tag/anki); la pestaña Ayuda tiene el enlace. Para crearlo tú
mismo: `pip install genanki && python tools/make_anki.py`.

## Publicar

La app son archivos estáticos: no hay nada que compilar. Con **GitHub Pages**: **Settings › Pages**,
**Deploy from a branch**, rama `main`, carpeta `/ (root)`. La sincronización entre dispositivos corre en
un Cloudflare Worker (`worker/`), en la dirección `syncUrl` de `app/lang.js`.

## Licencia

CC BY-SA 4.0, como el curso de tailandés del que viene. Las voces de computadora (`audio/male` y `audio/female`)
están hechas con el modelo MMS de Meta y comparten su licencia, CC BY-NC 4.0: uso libre, pero no comercial. Ver [LICENSE](LICENSE).
