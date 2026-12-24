// De dónde vienen las palabras: sale al tocar una palabra en el texto que se ilumina (subrayada con puntos).
//   en: qué significa; parts: sus piezas [palabra, guía (null: sale de la escritura), significado]; note: la historia
window.ETYMOLOGY = {
  'mba\'éichapa': { en: '¿cómo? hola', parts: [['mba\'éicha', null, 'cómo'], ['pa', null, 'hace la pregunta']], note: 'El saludo de todos los días es una pregunta de verdad: ¿cómo?' },
  'aguyjevete': { en: 'muchas gracias', parts: [['aguyje', null, 'gracias'], ['vete', null, 'de verdad, mucho']] },
  'poteĩ': { en: 'seis', parts: [['po', null, 'mano, cinco'], ['teĩ', null, 'uno, de peteĩ']], note: 'Una mano y uno más. El siete, el ocho y el nueve se hacen igual.' },
  'pokõi': { en: 'siete', parts: [['po', null, 'mano, cinco'], ['kõi', null, 'dos, de mokõi']] },
  'poapy': { en: 'ocho', parts: [['po', null, 'mano, cinco'], ['apy', null, 'tres, de mbohapy']] },
  'porundy': { en: 'nueve', parts: [['po', null, 'mano, cinco'], ['rundy', null, 'cuatro, de irundy']] },
  'pirapire': { en: 'dinero', parts: [['pira', null, 'pez'], ['pire', null, 'piel']], note: 'Piel de pescado. Se cuenta que las escamas parecían monedas.' },
  'karaiñe\'ẽ': { en: 'español', parts: [['karai', null, 'señor'], ['ñe\'ẽ', null, 'idioma']], note: 'Karai era el nombre de los grandes guías espirituales. Después se usó para los españoles, y hoy es señor.' },
  'ñanduti': { en: 'encaje de telaraña, encaje', parts: [['ñandu', null, 'araña'], ['ti', null, 'blanco']] },
  'tupao': { en: 'iglesia', parts: [['Tupã', null, 'Dios'], ['óga', null, 'casa']] },
  'mbo\'ehao': { en: 'escuela', parts: [['mbo\'e', null, 'enseñar'], ['hao', null, 'lugar para']] },
  'mbo\'ehára': { en: 'profesor, profesora', parts: [['mbo\'e', null, 'enseñar'], ['hára', null, 'quien lo hace']] },
  'pohanohára': { en: 'doctor, médico', parts: [['pohano', null, 'curar'], ['hára', null, 'quien lo hace']], note: 'De pohã, remedio.' },
  'ñemuha': { en: 'mercado', parts: [['ñemu', null, 'comerciar'], ['ha', null, 'lugar']] },
  'karuha': { en: 'restaurante', parts: [['karu', null, 'comer'], ['ha', null, 'lugar']] },
  'aranduka': { en: 'libro', parts: [['arandu', null, 'sabiduría'], ['ka', null, 'de kuatia, papel']], note: 'Arandu se suele explicar con ára, tiempo, y andu, sentir: sabio es quien siente el tiempo.' },
  'angirũ': { en: 'amigo, amiga', parts: [['ã', null, 'alma'], ['irũ', null, 'compañero']] },
  'pumbyry': { en: 'teléfono', parts: [['pu', null, 'sonido'], ['mbyry', null, 'lejano']], note: 'Sonido de lejos: la misma idea que el griego tele-fono.' },
  'tembiporu': { en: 'platos, utensilios', parts: [['tembi', null, 'lo que se'], ['poru', null, 'usar']] },
  'temimbo\'e': { en: 'estudiante', parts: [['temi', null, 'el que es'], ['mbo\'e', null, 'enseñado']] },
  'arakõi': { en: 'lunes', parts: [['ára', null, 'día'], ['kõi', null, 'dos, de mokõi']], note: 'Día dos. La semana empieza el domingo, el día uno.' },
  'arateĩ': { en: 'domingo', parts: [['ára', null, 'día'], ['teĩ', null, 'uno, de peteĩ']] },
  'arapokõindy': { en: 'semana', parts: [['ára', null, 'día'], ['pokõi', null, 'siete'], ['ndy', null, 'juntos']], note: 'Siete días juntos.' },
  'akãrasy': { en: 'dolor de cabeza', parts: [['akã', null, 'cabeza'], ['rasy', null, 'dolor']] },
  'ryerasy': { en: 'dolor de barriga', parts: [['rye', null, 'barriga'], ['rasy', null, 'dolor']] },
  'vy\'apavẽ': { en: 'felicidades, feliz', parts: [['vy\'a', null, 'alegría'], ['pavẽ', null, 'de todos']] },
  'vy\'aguasu': { en: 'fiesta', parts: [['vy\'a', null, 'alegría'], ['guasu', null, 'grande']], note: 'Una alegría grande: una fiesta.' },
  'Ñandejára': { en: 'Dios, nuestro Señor', parts: [['ñande', null, 'nuestro, también tuyo'], ['jára', null, 'dueño, señor']] },
  'ysyrýpe': { en: 'al río, en el río', parts: [['ysyry', null, 'río'], ['pe', null, 'a, en']], note: 'Ysyry es y, agua, y syry, correr.' },
  'yvytu': { en: 'viento', parts: [['yvy', null, 'tierra'], ['pytu', null, 'aliento']], note: 'Se suele explicar como el aliento de la tierra.' },
  'asuka\'ỹre': { en: 'sin azúcar', parts: [['asuka', null, 'azúcar'], ['\'ỹre', null, 'sin']] },
  'mbyjakuéra': { en: 'estrellas', parts: [['mbyja', null, 'estrella'], ['kuéra', null, 'muchos']] },
};

// Familias de palabras, para Palabras › Familias.
window.ROOTS = [
  { root: 'a-, re-, o-', en: 'yo, tú, él o ella', note: 'La persona va delante del verbo.', words: [['aiko', null, 'vivo'], ['reiko', null, 'vives'], ['oiko', null, 'vive'], ['añe\'ẽ', null, 'hablo'], ['reñe\'ẽ', null, 'hablas'], ['oñe\'ẽ', null, 'habla']] },
  { root: 'ja-, ro-', en: 'nosotros', note: 'Ja- es nosotros, contigo. Ro- es nosotros, sin ti. Ante un sonido nasal, ja- se vuelve ña-.', words: [['jaha', null, 'vamos, todos'], ['roho', null, 'vamos, tú no'], ['ñañe\'ẽ', null, 'hablamos, tú también'], ['roñe\'ẽ', null, 'hablamos, tú no']] },
  { root: 'nda-…-i', en: 'no', note: 'El no va a los dos lados del verbo.', words: [['ndaikuaái', null, 'no sé'], ['ndaipotái', null, 'no quiero'], ['ndarekói', null, 'no tengo'], ['ndaikatúi', null, 'no puedo'], ['nantendéi', null, 'no entiendo']] },
  { root: '-pa', en: 'hace la pregunta', words: [['moõpa', null, '¿dónde?'], ['mávapa', null, '¿quién?'], ['mba\'épa', null, '¿qué?'], ['ikatúpa', null, '¿se puede?'], ['añetépa', null, '¿de verdad?']] },
  { root: '-se', en: 'querer', words: [['ahase', null, 'quiero ir'], ['ajoguase', null, 'quiero comprar'], ['aguatase', null, 'quiero caminar'], ['añe\'ẽse', null, 'quiero hablar']] },
  { root: '-ta', en: 'futuro', words: [['okýta', null, 'va a llover'], ['ajapóta', null, 'lo haré'], ['aháta', null, 'iré'], ['jajotopáta', null, 'nos veremos']] },
  { root: '-ma', en: 'ya', words: [['akarúma', null, 'ya comí'], ['ohóma', null, 'ya se fue'], ['ohasáma', null, 'ya pasó'], ['pytũma', null, 'ya está oscuro']] },
  { root: '-ve, -iterei', en: 'más, muy', words: [['iporã', null, 'hermoso'], ['iporãve', null, 'más hermoso'], ['iporãiterei', null, 'muy hermoso'], ['hepyeterei', null, 'muy caro']] },
  { root: '-pe, -me', en: 'en, a', note: 'Después de un sonido nasal, -pe se vuelve -me.', words: [['tapépe', null, 'en la calle'], ['kotýpe', null, 'en el cuarto'], ['tupaópe', null, 'en la iglesia'], ['ñemuháme', null, 'en el mercado']] },
  { root: '-ha, -hára', en: 'el lugar, la persona', words: [['karuha', null, 'restaurante, lugar para comer'], ['ñemuha', null, 'mercado, lugar de comercio'], ['mbo\'ehára', null, 'profesor, quien enseña'], ['pohanohára', null, 'doctor, quien cura'], ['omba\'apóva', null, 'trabajador, quien trabaja']] },
  { root: 'y', en: 'agua', note: 'El agua se esconde en muchas palabras, y en nombres de lugares de toda Sudamérica.', words: [['y', null, 'agua'], ['ysyry', null, 'río'], ['ytororõ', null, 'cascada'], ['y\'uhéi', null, 'sed'], ['Yguasu', null, 'Iguazú: agua grande']] },
  { root: 't-, r-, h-', en: 'palabras con dueño', note: 'Algunas palabras cambian su primera letra: sin dueño, con dueño, y de él o ella.', words: [['óga', null, 'una casa'], ['che róga', null, 'mi casa'], ['hóga', null, 'su casa'], ['téra', null, 'un nombre'], ['che réra', null, 'mi nombre'], ['héra', null, 'su nombre']] },
];

// La guía de pronunciación sale de la escritura (app/lang.js: romanize) donde una frase no la trae.
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
