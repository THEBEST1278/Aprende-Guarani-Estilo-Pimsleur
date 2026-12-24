// Los sonidos del guaraní, para la pestaña Sonidos: lo que el español no tiene, o escribe de otra manera.
//   th: la escritura; name: una palabra clave con ese sonido; sound: el sonido, corto; say: lo que explica
//   el narrador; example: otra palabra. La guía sale de la escritura.
// Un hablante nativo debe revisar cada palabra (docs/REVIEW.md).
(() => {
  const R = t => window.LANG.romanize(t);
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th, th, name, rom: R(name), kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, rom: R(th), en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels', title: 'Sonidos 1 · Las seis vocales',
        items: [
          S('vowel', 'a', 'aha', 'a', 'la a es como en español', ex('hatã', 'fuerte')),
          S('vowel', 'e', 'ere', 'e', 'la e es como en español', ex('eme\'ẽ', 'da')),
          S('vowel', 'i', 'pira', 'i', 'la i es como en español', ex('ikatu', 'se puede')),
          S('vowel', 'o', 'oky', 'o', 'la o es como en español', ex('óga', 'casa')),
          S('vowel', 'u', 'su', 'u', 'la u es como en español', ex('tuicha', 'grande')),
          S('vowel', 'y', 'yvy', 'ü', 'la y es la especial, y siempre es vocal. Di i, no muevas los labios, y lleva la lengua hacia atrás. Sola ya es una palabra: agua', ex('jasy', 'luna')),
        ],
      },
      {
        key: 'nasals', title: 'Sonidos 2 · Por la nariz',
        items: [
          S('nasal', 'ã', 'porã', 'aⁿ', 'la virgulilla manda la vocal por la nariz. Di a como si estuvieras resfriado', ex('akã', 'cabeza')),
          S('nasal', 'ẽ', 'okẽ', 'eⁿ', 'e, por la nariz', ex('heẽ', 'sí')),
          S('nasal', 'ĩ', 'peteĩ', 'iⁿ', 'i, por la nariz', ex('michĩ', 'pequeño')),
          S('nasal', 'õ', 'mokõi', 'oⁿ', 'o, por la nariz', ex('ytororõ', 'cascada')),
          S('nasal', 'ũ', 'angirũ', 'uⁿ', 'u, por la nariz', ex('hũ', 'negro')),
          S('nasal', 'ỹ', 'asuka\'ỹre', 'üⁿ', 'la y especial, por la nariz. Está en la palabra que quiere decir sin', ex('okukuỹ', 'se desprende')),
        ],
      },
      {
        key: 'puso', title: 'Sonidos 3 · El puso',
        items: [
          S('puso', '\'', 'so\'o', 'un corte', 'la marquita es una letra, y se llama puso. Corta el aire en la garganta por un instante, entre las dos vocales', ex('ka\'a', 'yerba mate')),
        ],
      },
      {
        key: 'consonants-1', title: 'Sonidos 4 · Dos letras, un sonido',
        items: [
          S('consonant', 'mb', 'mbohapy', 'mb', 'mb es un solo sonido: empieza en la eme y ábrelo en be', ex('mbo\'e', 'enseñar')),
          S('consonant', 'nd', 'nde', 'nd', 'nd es un solo sonido: empieza en la ene y ábrelo en de', ex('irundy', 'cuatro')),
          S('consonant', 'ng', 'angirũ', 'ng', 'ng es como en tengo', ex('hyngue', 'su tobillo')),
          S('consonant', 'ch', 'che', 'sh', 'la ch es sh, como al pedir silencio', ex('chipa', 'chipa')),
        ],
      },
      {
        key: 'consonants-2', title: 'Sonidos 5 · Letras sueltas',
        items: [
          S('consonant', 'j', 'jaha', 'dy', 'la j nunca es la jota española: es una y fuerte, dy, como en inyección', ex('jagua', 'perro')),
          S('consonant', 'h', 'heta', 'j suave', 'la h sí se dice: es una jota muy suave, un soplo', ex('ohóma', 'ya se fue')),
          S('consonant', 'ñ', 'ñandu', 'ñ', 'la ñ es como en español', ex('añe\'ẽ', 'hablo')),
          S('consonant', 'v', 'avati', 'v', 'la v es suave: los labios apenas se tocan, y nunca se cierran', ex('óva', 'se muda')),
          S('consonant', 'g', 'guasu', 'g', 'la g es suave, y antes de u casi no se oye: guasu, como huasú', ex('jagua', 'perro')),
          S('consonant', 'g̃', 'ag̃ui', 'ng', 'la g con virgulilla va por la nariz, como la ene de tengo, sin que se oiga la ge', ex('ko\'ág̃a', 'ahora')),
          S('consonant', 'r', 'óra', 'r', 'la r es la de pero, incluso al principio de la palabra', ex('réra', 'nombre')),
        ],
      },
    ],
  };
})();
