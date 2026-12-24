// El guaraní no tiene tonos: las herramientas de tonos del motor (del curso de tailandés) quedan apagadas.
// Lo que se usa aquí es SOUNDS, los pares de Escuchar › Sonidos difíciles, y KINDS, sus nombres.
//   { key, kind, title, words: [[guaraní, guía, significado], ...] }
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');
  const W = (th, en) => [th, LANG.romanize(th), en];
  const SOUNDS = [
    { key: 'nose-1', kind: 'nose', title: 'boca o nariz', words: [W('tupa', 'cama'), W('Tupã', 'Dios')] },
    { key: 'nose-2', kind: 'nose', title: 'boca o nariz', words: [W('pyta', 'talón'), W('pytã', 'rojo')] },
    { key: 'nose-3', kind: 'nose', title: 'boca o nariz', words: [W('kua', 'agujero'), W('kuã', 'dedo')] },
    { key: 'nose-4', kind: 'nose', title: 'boca o nariz', words: [W('piri', 'estera, junco'), W('pirĩ', 'escalofrío')] },
    { key: 'nose-5', kind: 'nose', title: 'boca o nariz', words: [W('oke', 'duerme'), W('okẽ', 'puerta')] },
    { key: 'nose-6', kind: 'nose', title: 'boca o nariz', words: [W('aka', 'riña'), W('akã', 'cabeza')] },
    { key: 'puso-1', kind: 'puso', title: 'con puso o sin puso', words: [W('ou', 'viene'), W('o\'u', 'lo come, lo bebe')] },
    { key: 'puso-2', kind: 'puso', title: 'con puso o sin puso', words: [W('poi', 'soltar'), W('po\'i', 'fino')] },
    { key: 'puso-3', kind: 'puso', title: 'con puso o sin puso', words: [W('ai', 'llaga'), W('a\'i', 'pobrecito')] },
    { key: 'y-1', kind: 'y', title: 'y o i, y o u', words: [W('sy', 'madre'), W('su', 'mil')] },
    { key: 'y-2', kind: 'y', title: 'y o i, y o u', words: [W('ry', 'jugo de'), W('ru', 'padre de')] },
    { key: 'y-3', kind: 'y', title: 'y o i, y o u', words: [W('pyta', 'talón'), W('pita', 'fumar')] },
    { key: 'y-4', kind: 'y', title: 'y o i, y o u', words: [W('ky\'a', 'sucio'), W('ku\'a', 'cintura')] },
    { key: 'stress-1', kind: 'stress', title: 'cuál sílaba es fuerte', words: [W('ápe', 'aquí'), W('ape', 'lomo, caparazón')] },
  ];
  const KINDS = { nose: 'Boca o nariz', puso: 'El puso', y: 'La y especial', stress: 'Sílaba fuerte' };
  const api = {
    check: () => null,
    SOUNDS, KINDS,
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, CONTRASTS: [], CHANGES: [],
    CHART: { heads: [], rows: {}, cols: [] },
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
