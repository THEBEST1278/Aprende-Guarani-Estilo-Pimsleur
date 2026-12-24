// El idioma que enseña esta app: guaraní paraguayo, explicado en español. Todo lo que el motor (app.js)
// necesita saber del guaraní está aquí. El narrador habla español; las voces hablan guaraní.
(function () {
  // ---- La guía de pronunciación, sacada de la escritura ------------------------------
  // El guaraní se escribe como se dice, una letra por sonido: la guía sale de la escritura, una por
  // palabra, con las sílabas separadas por guiones y la sílaba fuerte en mayúsculas. La fuerte es la que
  // lleva acento; si no hay, la última vocal con virgulilla; si tampoco, la última sílaba. LAST: palabras
  // con virgulilla que son fuertes al final. FIRST: nombres fuertes al principio. EXCEPT: palabras del
  // español que las reglas no aciertan (la guía completa).
  const LAST = new Set(['akãrasy', 'akãnundu', 'michĩeterei']), FIRST = new Set(['kalo', 'ana', 'dani']);
  const EXCEPT = { wifi: 'WI-fi', las: 'las', luz: 'lus', ding: 'ding', dong: 'dong', san: 'san', juan: 'juan', sam: 'sam', 'jesús': 'je-SUS', 'batería': 'ba-te-RI-a', 'unídosgui': 'u-NI-dos-gwi', estados: 'es-TA-dos', 'españape': 'es-PA-ña-pe', 'trésma': 'TRES-ma' };
  const VOWEL = { a: 'a', e: 'e', i: 'i', o: 'o', u: 'u', y: 'y' };
  const base = c => c.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const isV = u => u && u.v;
  const TILDE = /\u0303/, ACUTE = /\u0301/;

  // The sounds of a word: { v: vowel, nose, acute } or { c: consonant }, with p: true after the puso (').
  function units(w) {
    const out = [], s = w.toLowerCase().replace(/’/g, "'").replace(/g\u0303/g, '\u0001');
    let puso = false;
    for (let i = 0; i < s.length;) {
      const two = s.slice(i, i + 2), ch = s[i];
      if (ch === "'") { puso = true; i += 1; continue; }
      if (ch === '\u0001') { out.push({ c: 'g~' }); i += 1; continue; }
      const b = base(ch), d = ch.normalize('NFD');
      if (VOWEL[b]) {
        out.push({ v: b, nose: TILDE.test(d), acute: ACUTE.test(d), p: puso }); puso = false; i += 1; continue;
      }
      if (['mb', 'nd', 'ng', 'nt', 'ch', 'rr'].includes(two)) { out.push({ c: two }); i += 2; continue; }
      out.push({ c: ch }); i += 1;
    }
    return out;
  }

  function guideWord(w0) {
    const key = w0.toLowerCase();
    if (EXCEPT[key]) return EXCEPT[key];
    const u = units(w0);
    // u after g or k and before a vowel is a w: guasu, kuehe
    u.forEach((x, i) => { if (x.v === 'u' && !x.acute && !x.nose && i && /^(g|k|ng)$/.test(u[i - 1].c || '') && isV(u[i + 1]) && !u[i + 1].p) { x.w = x.v; delete x.v; } });
    const syl = []; let cur = [];
    for (let i = 0; i < u.length; i++) {
      const x = u[i];
      cur.push(x);
      if (!isV(x)) continue;
      const nx = u[i + 1], nn = u[i + 2];
      // a plain i after another vowel closes the syllable: ai, ei, oi, ui, yi
      if (nx && nx.v === 'i' && x.v !== 'i' && !nx.nose && !nx.acute && !nx.p) { cur.push(nx); i += 1; }
      // a consonant with another consonant (or the end) after it closes the syllable: only in Spanish words
      const c1 = u[i + 1], c2 = u[i + 2];
      if (c1 && !isV(c1) && !c1.w && (!c2 || (!isV(c2) && !c2.w && !/^[pbtdkgf][rl]$/.test((c1.c || '') + (c2.c || ''))))) { cur.push(c1); i += 1; }
      syl.push(cur); cur = [];
    }
    if (cur.length) { if (syl.length) syl[syl.length - 1].push(...cur); else syl.push(cur); }
    // The stress: an accent; else the last vowel with a tilde; else the last syllable.
    let st = syl.findIndex(s => s.some(x => x.acute));
    if (st < 0 && !LAST.has(key)) for (let i = syl.length - 1; i >= 0 && st < 0; i--) if (syl[i].some(x => x.nose)) st = i;
    if (FIRST.has(key)) st = 0;
    if (st < 0) st = syl.length - 1;
    const text = syl.map((s, i) => {
      const t = say(s);
      return i === st && syl.length > 1 ? t.toUpperCase().replace(/ᴺ/g, 'ⁿ') : t;
    });
    return text.map((t, i) => (i ? (t[0] === "'" ? t : '-' + t) : t)).join('');
  }

  // Una sílaba, en letras del español.
  //   y = ü (labios de i, lengua hacia atrás); ⁿ después de una vocal: sale por la nariz
  //   ' = el puso, un corte en la garganta; ch = sh; j = dy; h = j suave; g̃ = ng; k = k
  function say(s) {
    const C = { ch: 'sh', j: 'dy', h: 'j', 'g~': 'ng', c: 'k' };
    let o = '';
    for (let i = 0; i < s.length; i++) {
      const x = s[i], y = s[i + 1];
      if (x.v) {
        if (x.p) o += "'";
        o += x.v === 'y' ? 'ü' : x.v;
        if (x.nose) o += 'ⁿ';
      } else if (x.w) o += y && (y.v === 'e' || y.v === 'i') && /g$/.test(o) ? 'w' : 'u';
      else if (/g$/.test(x.c) && y && (y.v === 'e' || y.v === 'i')) o += x.c + 'u';
      else o += C[x.c] || x.c;
    }
    return o;
  }

  const api = {
    code: 'gn',
    // Los navegadores no tienen voz ni reconocimiento de voz en guaraní: el español de Paraguay es lo más
    // cercano. Solo se usa si falta una grabación, y para la revisión opcional con el micrófono.
    bcp47: 'es-PY',
    // el narrador del navegador
    narrator: 'es-US',
    narratorPrefer: ['es-us', 'es-mx', 'es-419', 'es'],
    name: 'guaraní',
    dir: 'ltr',
    // Las dos personas de cada conversación. La voz de hombre es la voz en guaraní de Meta (MMS); la de
    // mujer es la misma, más aguda, hasta que las grabaciones de un hablante nativo las reemplacen.
    speakers: { male: 'Kalo', female: 'Arami' },
    testPhrase: "mba'éichapa! mba'éichapa reiko?",
    // Lo que no es parte de una palabra: se quedan las tildes, el puso (') y la virgulilla suelta de la g̃.
    notLetters: /[^A-Za-zÀ-ÖØ-öø-ÿĨĩŨũẼẽỸỹ\u0303'’]/g,
    wordRe: /[A-Za-zÀ-ÖØ-öø-ÿĨĩŨũẼẽỸỹ]/,
    // La guía de pronunciación: una por palabra, en letras del español, con las sílabas separadas por
    // guiones y la sílaba fuerte en mayúsculas.
    romUnit: /[^\s]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Reconocimiento de voz: sin tildes, mayúsculas ni puntuación.
    speechNorm: s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\s.,!?…'’"«»¡¿-]/g, ''),
    syncUrl: 'https://aprende-guarani-sync.businessempire767.workers.dev',

    // La guía de un texto entero, palabra por palabra (las marcas como {ra'y|memby} se quedan).
    romanize(text) {
      return text.replace(/[A-Za-zÀ-ÖØ-öø-ÿĨĩŨũẼẽỸỹ\u0303’']+/g, w => guideWord(w));
    },

    // Sonidos: qué letras de `text` hacen el sonido de la tarjeta `it`, para resaltarlas.
    part(it, text) {
      const chars = [...text], low = chars.map(c => c.toLowerCase()), on = chars.map(() => false);
      if (it.kind === 'vowel' || it.kind === 'nasal') {
        const want = it.th.toLowerCase(), nose = it.kind === 'nasal';
        const i = low.findIndex(c => (nose ? c === want : c.normalize('NFD').replace(/\u0301/g, '') === want));
        if (i >= 0) on[i] = true;
        return on;
      }
      for (const sp of [it.th, ...(it.also || [])].map(x => [...x.toLowerCase()])) {
        for (let i = 0; i + sp.length <= chars.length; i++) {
          if (!sp.every((c, k) => low[i + k] === c)) continue;
          if (it.th === 'g' && (low[i + 1] === '\u0303' || low[i - 1] === 'n')) continue;   // g̃ and ng have their own
          if (it.th === 'h' && low[i - 1] === 'c') continue;
          sp.forEach((c, k) => { on[i + k] = true; });
        }
      }
      return on;
    },

    // La pestaña Sonidos: los sonidos que el español no tiene, o escribe de otra manera.
    letters: {
      tab: 'Sonidos',
      kinds: { vowel: 'vocal', nasal: 'vocal nasal', puso: 'puso', consonant: 'escritura' },
      intro: k => 'Este sonido se dice así:',
      ask: k => '¿Cómo se dice este sonido?',
      which: k => '¿Qué letras hacen este sonido? Imagínalas.',
      soundAsk: it => '¿Cómo se dice?',
      soundIntro: n => `${n} sonidos, unos pocos nuevos en cada ronda`,
      spoken: false,            // el nombre de la tarjeta es una palabra clave: "suena como" muestra la escritura
      today: 'Cinco minutos con los sonidos del guaraní.',
    },

    // Formas que cambian. El guaraní no tiene masculino ni femenino: lo que cambia es la familia.
    //   {m|f}      la forma de quien habla: hombre | mujer
    //   {>m|f}     la forma de quien escucha: a un hombre | a una mujer
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
