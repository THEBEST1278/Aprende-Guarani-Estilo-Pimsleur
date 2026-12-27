// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [guaraní, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Letreros en la calle", kind: "Letreros", lines: [
    ["ojepe'a", null, "Abierto"],
    ["oñemboty ko ára", null, "Cerrado hoy"],
    ["ñesẽha", null, "Salida"],
    ["báño", null, "Baño"],
    ["farmásia", null, "Farmacia"],
  ], questions: [
    ["¿Qué letrero indica por dónde salir?", 2, 0, 4],
    ["Te duele la cabeza. ¿Qué letrero buscas?", 4, 3, 2],
    ["¿Cuál te dice que vuelvas mañana?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "María se presenta", kind: "Una presentación", lines: [
    ["mba'éichapa! che réra María.", null, "¡Hola! Me llamo María."],
    ["aiko Paraguaýpe.", null, "Vivo en Asunción."],
    ["areko mbohapypa ary, ha che mbo'ehára.", null, "Tengo treinta años y soy maestra."],
    ["amendáma, ha areko mokõi mitã.", null, "Estoy casada y tengo dos hijos."],
    ["che avy'a purahéi ndive.", null, "Me gustan las canciones."],
  ], questions: [
    ["¿Cuántos años tiene María?", "Treinta", "Veinte", "Cincuenta"],
    ["¿En qué trabaja?", "Es maestra", "Es doctora", "Es estudiante"],
    ["¿Cuántos hijos tiene?", "Dos", "Uno", "Tres"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "Un amigo que llega tarde", kind: "Un mensaje", lines: [
    ["mba'éichapa! chediskulpa, tárdema.", null, "¡Hola! Perdón, voy tarde."],
    ["oky heta.", null, "Está lloviendo mucho."],
    ["aime kolektívope.", null, "Estoy en el autobús."],
    ["diez minútope ag̃uahẽta kaféme.", null, "Llego al café en diez minutos."],
    ["che vare'aiterei! jajotopáta!", null, "¡Tengo mucha hambre! ¡Nos vemos pronto!"],
  ], questions: [
    ["¿Qué tiempo hace?", "Está lloviendo", "Hace sol", "Está nevando"],
    ["¿Cómo viene tu amigo?", "En autobús", "En tren", "A pie"],
    ["¿Dónde se van a ver?", "En el café", "En la estación", "En el hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "La lista de compras", kind: "Una nota", lines: [
    ["tereho ñemuháme.", null, "Por favor, ve al mercado."],
    ["ñaikotevẽ mbujape, kamby ha ryguasu rupi'a.", null, "Necesitamos pan, leche y huevos."],
    ["ha peteĩ kilo tomáte.", null, "Y un kilo de tomates."],
    ["ani rejogua pira: hepyeterei.", null, "No compres pescado: es demasiado caro."],
    ["aguyje! jajotopáta ko pyhare.", null, "¡Gracias! Nos vemos esta noche."],
  ], questions: [
    ["¿Cuántos tomates tienes que comprar?", "Un kilo", "Medio kilo", "Dos kilos"],
    ["¿Qué no debes comprar?", "Pescado", "Huevos", "Pan"],
    ["¿Cuándo se van a ver?", "Esta noche", "Mañana", "El domingo"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "Un mensaje desde Encarnación", kind: "Un mensaje", lines: [
    ["mba'éichapa! ko'ág̃a aime Encarnaciónpe.", null, "¡Hola! Ahora estoy en Encarnación."],
    ["peteĩha jey aju ko'ápe, ha iporãiterei.", null, "Es mi primera vez aquí, y es muy bonito."],
    ["kuehe aha muséope.", null, "Ayer fui al museo."],
    ["tembi'u heterei, ha ndahepýi.", null, "La comida es muy buena y no es cara."],
    ["ko'ẽrõ okýta, upévare apyta hotélpe.", null, "Mañana va a llover, así que me quedo en el hotel."],
    ["rohechaga'u!", null, "¡Te extraño!"],
  ], questions: [
    ["¿Qué hizo ayer tu amiga?", "Fue al museo", "Fue al mercado", "Fue a la playa"],
    ["¿Cómo es la comida?", "Buena y barata", "Buena pero cara", "No muy buena"],
    ["¿Por qué se queda mañana en el hotel?", "Va a llover", "Va a hacer mucho calor", "El museo está cerrado"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "Un mensaje de la abuela", kind: "Un mensaje", lines: [
    ["mba'éichapa, che memby! mba'éichapa reime ko ára?", null, "¡Hola, mi amor! ¿Cómo estás hoy?"],
    ["nde sy he'i nde akãnundu.", null, "Tu mamá dice que tienes fiebre."],
    ["e'u te ha eke heta.", null, "Toma té y duerme mucho."],
    ["ani reho remba'apo ko'ẽrõ.", null, "No vayas al trabajo mañana."],
    ["añembo'e nderehe.", null, "Estoy orando por ti."],
    ["ekuera pya'e! Ñandejára tanderovasa!", null, "Que te mejores pronto. ¡Dios te bendiga!"],
  ], questions: [
    ["¿Qué dice mamá?", "Que tienes fiebre", "Que te duele la cabeza", "Que llegas tarde"],
    ["¿Qué debes tomar?", "Té", "Café", "Leche"],
    ["¿Qué no debes hacer mañana?", "Ir al trabajo", "Dormir mucho", "Tomar té"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "La billetera perdida", kind: "Un cuento", lines: [
    ["peteĩ ára, Ana oho ñemuháme.", null, "Un día, Ana fue al mercado."],
    ["sapy'a he'i: \"moõpa oĩ che viyetéra?\"", null, "De repente dijo: «¿Dónde está mi billetera?»."],
    ["ojepy'apy heta.", null, "Estaba muy preocupada."],
    ["peteĩ kuimba'e he'i: \"kóvapa nde viyetéra?\"", null, "Un hombre dijo: «¿Esta es tu billetera?»."],
    ["\"heẽ! aguyje!\" he'i Ana.", null, "«¡Sí! ¡Gracias!», dijo Ana."],
    ["ipahápe ovy'a. \"aguyje Ñandejárape!\"", null, "Al final estaba feliz. «¡Gracias a Dios!»."],
  ], questions: [
    ["¿Adónde fue Ana?", "Al mercado", "Al banco", "Al hotel"],
    ["¿Qué le faltaba?", "La billetera", "El teléfono", "La llave"],
    ["¿Quién la tenía?", "Un hombre", "Una amiga", "Su esposo"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
