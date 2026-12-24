// Las canciones. Las canciones conocidas en guaraní tienen autores a quienes habría que pedir permiso: estas
// son melodías de todos, con palabras sencillas en guaraní escritas para este curso, y un salmo con
// palabras nuestras. Una canción de un autor paraguayo que dé su permiso sería muy bienvenida.
//   sections: líneas con th (guaraní), en (significado) y gloss: pares [español, guaraní]
//   words: las palabras clave, que se enseñan primero y también entran en Palabras
// Un hablante nativo debe revisar cada línea.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: 'pai-martin', title: 'Pa\'i Martín', titleEn: 'Fray Martín', artist: 'Melodía tradicional · letra en guaraní hecha para este curso',
    source: yt('Frere Jacques instrumental'), sourceLabel: 'Oye la melodía en YouTube', video: '',
    about: 'Ya conoces la melodía: Fray Santiago, o Martinillo. Aquí va en guaraní. Lo más fácil para empezar.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'Pa\'i Martín, Pa\'i Martín', en: 'padre Martín, padre Martín', gloss: [['padre', 'Pa\'i'], ['Martín', 'Martín']] },
        { th: 'reképa? reképa?', en: '¿duermes? ¿duermes?', gloss: [['duermes', 'reképa']] },
        { th: 'embopu kampána, embopu kampána', en: 'toca la campana, toca la campana', gloss: [['toca', 'embopu'], ['campana', 'kampána']] },
        { th: 'ding, dong, ding, ding, dong, ding', en: 'din, don, din, din, don, din', gloss: [['din', 'ding'], ['don', 'dong']] },
      ] },
    ],
    words: [
      { id: 'song-sleeping', en: '¿duermes?', th: 'reképa?' },
      { id: 'song-ring', en: 'tócala, hazla sonar', th: 'embopu' },
      { id: 'song-bell', en: 'campana', th: 'kampána' },
    ],
  },
  {
    id: 'birthday', title: 'vy\'apavẽ ndéve', titleEn: 'Cumpleaños feliz', artist: 'Melodía de dominio público · letra en guaraní hecha para este curso',
    source: yt('Happy Birthday instrumental'), sourceLabel: 'Oye la melodía en YouTube', video: '',
    about: 'El cumpleaños feliz, con la melodía de siempre. Apréndela y sorprende a alguien.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'vy\'apavẽ ndéve, vy\'apavẽ ndéve', en: 'felicidades a ti, felicidades a ti', gloss: [['felicidades', 'vy\'apavẽ'], ['a ti', 'ndéve']] },
        { th: 'vy\'apavẽ, che angirũ', en: 'felicidades, mi amigo', gloss: [['felicidades', 'vy\'apavẽ'], ['mi', 'che'], ['amigo', 'angirũ']] },
        { th: 'vy\'apavẽ ndéve', en: 'felicidades a ti', gloss: [['felicidades', 'vy\'apavẽ'], ['a ti', 'ndéve']] },
      ] },
    ],
    words: [
      { id: 'song-joy', en: 'felicidades a ti', th: 'vy\'apavẽ ndéve' },
    ],
  },
  {
    id: 'mbyjai', title: 'mbyja\'i', titleEn: 'Estrellita', artist: 'Melodía tradicional · letra en guaraní hecha para este curso',
    source: yt('Twinkle Twinkle Little Star instrumental'), sourceLabel: 'Oye la melodía en YouTube', video: '',
    about: 'Una canción de cuna con la melodía de Estrellita, ¿dónde estás?, con palabras sencillas nuestras.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'mbyja\'i, remimbi', en: 'estrellita, brillas', gloss: [['estrellita', 'mbyja\'i'], ['brillas', 'remimbi']] },
        { th: 'yvate, yvágape', en: 'en lo alto, en el cielo', gloss: [['en lo alto', 'yvate'], ['en el cielo', 'yvágape']] },
        { th: 'rohecha ko pyhare', en: 'te veo esta noche', gloss: [['te veo', 'rohecha'], ['esta', 'ko'], ['noche', 'pyhare']] },
        { th: 'mávapa nde, mbyja\'i?', en: '¿quién eres tú, estrellita?', gloss: [['quién', 'mávapa'], ['tú', 'nde'], ['estrellita', 'mbyja\'i']] },
      ] },
    ],
    words: [
      { id: 'song-star', en: 'estrellita', th: 'mbyja\'i' },
      { id: 'song-shine', en: 'brillas', th: 'remimbi' },
      { id: 'song-sky', en: 'en el cielo', th: 'yvágape' },
    ],
  },
  {
    id: 'salmo-23', title: 'Salmo 23', titleEn: 'Salmo 23', artist: 'La Biblia, con palabras sencillas nuestras',
    source: yt('Salmo 23 guaraní'), sourceLabel: 'Óyelo leído en guaraní en YouTube', video: '',
    about: 'El salmo más querido, en un guaraní sencillo escrito para este curso. No es de una Biblia impresa.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'Ñandejára ha\'e che rerekua', en: 'el Señor es mi pastor', gloss: [['Señor', 'Ñandejára'], ['es', 'ha\'e'], ['mi', 'che'], ['pastor', 'rerekua']] },
        { th: 'mba\'eve ndofaltái chéve', en: 'nada me falta', gloss: [['nada', 'mba\'eve'], ['me', 'chéve'], ['falta', 'ndofaltái']] },
        { th: 'chegueraha y renda porãme', en: 'me lleva a un buen lugar con agua', gloss: [['me lleva', 'chegueraha'], ['buen', 'porãme'], ['lugar', 'renda'], ['agua', 'y']] },
        { th: 'aguata ramo jepe pytũmbýpe, ndakyhyjéi', en: 'aunque camino en la oscuridad, no tengo miedo', gloss: [['aunque', ['ramo', 'jepe']], ['camino', 'aguata'], ['oscuridad', 'pytũmbýpe'], ['no tengo miedo', 'ndakyhyjéi']] },
        { th: 'nde reime chendive', en: 'tú estás conmigo', gloss: [['tú', 'nde'], ['estás', 'reime'], ['conmigo', 'chendive']] },
      ] },
    ],
    words: [
      { id: 'song-shepherd', en: 'mi pastor', th: 'che rerekua' },
      { id: 'song-lack', en: 'nada me falta', th: 'mba\'eve ndofaltái chéve' },
      { id: 'song-dark', en: 'en la oscuridad', th: 'pytũmbýpe' },
    ],
  },
];

// La guía de pronunciación sale de la escritura (app/lang.js: romanize) donde una frase no la trae.
for (const s of window.SONGS) {
  for (const sec of s.sections) for (const l of sec.lines) l.rom = window.LANG.romanize(l.th);
  for (const w of s.words) w.rom = window.LANG.romanize(w.th);
}

// Las palabras de cada canción son también una unidad de Palabras, con su repaso.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Canción · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
