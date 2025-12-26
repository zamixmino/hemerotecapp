const eventsData = [
    {
        id: 1,
        title: "Restauración del Ecce Homo",
        year: 2012,
        description: "Cecilia Giménez intenta restaurar el fresco de Borja y crea un icono pop mundial.",
        image: "🖼️",
        category: "Meme"
    },
    {
        id: 2,
        title: "Fin del Mundo Maya",
        year: 2012,
        description: "El 21 de diciembre se acababa el calendario maya. Spoiler: Seguimos aquí.",
        image: "🗓️",
        category: "Curiosidad"
    },
    {
        id: 3,
        title: "Rodolfo Chikilicuatre en Eurovisión",
        year: 2008,
        description: "Baila el Chiki-chiki se convierte en el himno de España en Belgrado.",
        image: "🎸",
        category: "Televisión"
    },
    {
        id: 4,
        title: "Estreno de 'Juego de Tronos'",
        year: 2011,
        description: "Winter is coming. HBO estrena la serie que cambiaría la TV.",
        image: "🐺",
        category: "Cultura Pop"
    },
    {
        id: 5,
        title: "España gana el Mundial de Fútbol",
        year: 2010,
        description: "Iniesta de mi vida. El gol en la prórroga contra Holanda.",
        image: "⚽",
        category: "Deporte"
    },
    {
        id: 6,
        title: "Lanzamiento del primer iPhone",
        year: 2007,
        description: "Steve Jobs presenta tres dispositivos en uno: iPod, teléfono y navegador.",
        image: "📱",
        category: "Tecnología"
    },
    {
        id: 7,
        title: "Gangnam Style rompe YouTube",
        year: 2012,
        description: "Psy pone al mundo a bailar el baile del caballo. Primer vídeo en 1MM de visitas.",
        image: "🐎",
        category: "Meme"
    },
    {
        id: 8,
        title: "Nace Facebook",
        year: 2004,
        description: "Mark Zuckerberg lanza 'TheFacebook' en Harvard.",
        image: "📘",
        category: "Tecnología"
    },
    {
        id: 9,
        title: "Muerte de Michael Jackson",
        year: 2009,
        description: "El Rey del Pop fallece en Los Ángeles.",
        image: "👑",
        category: "Música"
    },
    {
        id: 10,
        title: "Estreno de 'Avatar'",
        year: 2009,
        description: "James Cameron nos lleva a Pandora y revoluciona el 3D.",
        image: "👽",
        category: "Cine"
    },
    {
        id: 11,
        title: "Atentados del 11-S",
        year: 2001,
        description: "Ataque a las Torres Gemelas de Nueva York.",
        image: "🏙️",
        category: "Historia"
    },
    {
        id: 12,
        title: "Entrada en vigor del Euro",
        year: 2002,
        description: "Adiós a la Peseta. 12 países de la UE adoptan la moneda única.",
        image: "💶",
        category: "Historia"
    },
    {
        id: 13,
        title: "Despacito",
        year: 2017,
        description: "Luis Fonsi y Daddy Yankee dominan el mundo.",
        image: "🎶",
        category: "Música"
    },
    {
        id: 14,
        title: "Pandemia COVID-19",
        year: 2020,
        description: "El mundo se confina. Mascarillas, gel y aplausos a las 8.",
        image: "😷",
        category: "Historia"
    },
    {
        id: 15,
        title: "Rosalía lanza 'El Mal Querer'",
        year: 2018,
        description: "La artista catalana revoluciona el panorama musical internacional.",
        image: "💃",
        category: "Música"
    },
    {
        id: 16,
        title: "Pokemon GO Madness",
        year: 2016,
        description: "La gente sale a la calle en masa a cazar Pikachus con el móvil.",
        image: "⚡",
        category: "Juegos"
    },
    {
        id: 17,
        title: "Boda de Felipe y Letizia",
        year: 2004,
        description: "El Príncipe de Asturias se casa con la periodista Letizia Ortiz.",
        image: "💍",
        category: "Corazón"
    },
    {
        id: 18,
        title: "Operación Triunfo 1",
        year: 2001,
        description: "Rosa de España, Bisbal y Bustamante. El reencuentro con la música en TV.",
        image: "🎤",
        category: "Televisión"
    },
    {
        id: 19,
        title: "Brexit",
        year: 2016,
        description: "Reino Unido vota salir de la Unión Europea.",
        image: "🇬🇧",
        category: "Política"
    },
    {
        id: 20,
        title: "El vestido (Azul/Negro o Blanco/Dorado)",
        year: 2015,
        description: "Internet se divide por el color de una prenda.",
        image: "👗",
        category: "Meme"
    },
    {
        id: 21,
        title: "El 'Relaxing Cup of Café con Leche'",
        year: 2013,
        description: "Ana Botella intenta convencer al COI para traer los Juegos Olímpicos a Madrid.",
        image: "☕",
        category: "Meme"
    },
    {
        id: 22,
        title: "¿Por qué no te callas?",
        year: 2007,
        description: "El Rey Juan Carlos pierde la paciencia con Hugo Chávez en la Cumbre Iberoamericana.",
        image: "🤫",
        category: "Política"
    },
    {
        id: 23,
        title: "Aparición del Pequeño Nicolás",
        year: 2014,
        description: "Un joven de 20 años se cuela en los eventos más importantes del Estado y de la Casa Real.",
        image: "🤴",
        category: "Bizarro"
    },
    {
        id: 24,
        title: "Amanece con el canal de Suez bloqueado",
        year: 2021,
        description: "El buque Ever Given se queda cruzado y paraliza el comercio mundial durante días.",
        image: "🚢",
        category: "Curiosidad"
    },
    {
        id: 25,
        title: "El video de 'Contigo no, bicho'",
        year: 2007,
        description: "Uno de los primeros virales de España donde un joven rechaza a una chica de forma legendaria.",
        image: "🪲",
        category: "Meme"
    },
    {
        id: 26,
        title: "Lanzamiento de Tuenti",
        year: 2006,
        description: "La red social que dominó la adolescencia española antes de que Facebook fuera popular aquí.",
        image: "🌐",
        category: "Tecnología"
    },
    {
        id: 27,
        title: "El 'León Come Gamba'",
        year: 2015,
        description: "MasterChef nos regala el plato más polémico y divertido de la historia de la televisión.",
        image: "🦁",
        category: "Televisión"
    },
    {
        id: 28,
        title: "Shakira y Bizarrap: Music Sessions #53",
        year: 2023,
        description: "El 'clara-mente' y el 'las mujeres ya no lloran, las mujeres facturan'.",
        image: "🎧",
        category: "Música"
    },
    {
        id: 29,
        title: "Lanzamiento de ChatGPT",
        year: 2022,
        description: "La inteligencia artificial se vuelve pública y cambia la forma de hacer los deberes (y el trabajo).",
        image: "🤖",
        category: "Tecnología"
    },
    {
        id: 30,
        title: "El 'Selfie' de los Oscar",
        year: 2014,
        description: "Ellen DeGeneres junta a medio Hollywood en una foto que rompió Twitter.",
        image: "🤳",
        category: "Cultura Pop"
    },
    {
        id: 31,
        title: "Pelea de Reinas en Palma",
        year: 2018,
        description: "El tenso momento entre la Reina Letizia y la Reina Sofía a la salida de la misa de Pascua.",
        image: "👑",
        category: "Corazón"
    },
    {
        id: 32,
        title: "Se suspende el salto de la reja (El Rocío)",
        year: 2011,
        description: "Por primera vez en la historia se rompe un varal del paso y la Virgen vuelve antes de tiempo.",
        image: "⛪",
        category: "Bizarro"
    },
    {
        id: 33,
        title: "España gana el Eurobasket con Gasol",
        year: 2006,
        description: "La selección de baloncesto (La Familia) empieza su época dorada ganando el Mundial en Japón.",
        image: "🏀",
        category: "Deporte"
    },
    {
        id: 34,
        title: "El Ice Bucket Challenge",
        year: 2014,
        description: "Todo el mundo tirándose cubos de agua fría por la cabeza por una buena causa.",
        image: "🪣",
        category: "Meme"
    },
    {
        id: 35,
        title: "Filomena colapsa Madrid",
        year: 2021,
        description: "La nevada histórica que dejó a gente esquiando por la Castellana y el centro de España bloqueado.",
        image: "❄️",
        category: "Historia"
    },
    {
        id: 36,
        title: "Kim Kardashian rompe internet",
        year: 2014,
        description: "Aquella famosa portada de revista con una copa de champán sobre su trasero.",
        image: "🍾",
        category: "Cultura Pop"
    },
    {
        id: 37,
        title: "El final de 'Los Serrano'",
        year: 2008,
        description: "Resulta que todo había sido un sueño de Resines. El país entró en shock.",
        image: "😴",
        category: "Televisión"
    },
    {
        id: 38,
        title: "Boda de Lolita: 'Si me queréis, irse'",
        year: 1983,
        description: "Nota: Este es de antes de los 25 años, mejor lo cambiamos por uno moderno.",
        image: "❌",
        category: "Borrar"
    },
    {
        id: 38,
        title: "Chanel y el 'SloMo'",
        year: 2022,
        description: "España vuelve al podio de Eurovisión tras décadas de sequía.",
        image: "💃",
        category: "Música"
    },
    {
        id: 39,
        title: "Estreno de 'La Casa de Papel'",
        year: 2017,
        description: "El mono rojo y la máscara de Dalí se convierten en fenómeno mundial.",
        image: "👺",
        category: "Cultura Pop"
    },
    {
        id: 40,
        title: "El apagón analógico",
        year: 2010,
        description: "La televisión deja de ser analógica para pasar a la TDT. Adiós a la nieve en la pantalla.",
        image: "📺",
        category: "Tecnología"
    },
    {
        id: 41,
        title: "El video de 'La que has liado, pollito'",
        year: 2009,
        description: "Una niña se vuelve viral al explicar el desastre que ha hecho con su mascota.",
        image: "🐥",
        category: "Meme"
    },
    {
        id: 42,
        title: "Salida de 'Flappy Bird'",
        year: 2013,
        description: "El juego que desesperó al mundo y fue retirado de las tiendas por su creador.",
        image: "🐦",
        category: "Juegos"
    },
    {
        id: 43,
        title: "Primera foto de un Agujero Negro",
        year: 2019,
        description: "La ciencia logra lo imposible: captar la imagen de un horizonte de sucesos.",
        image: "🕳️",
        category: "Ciencia"
    },
    {
        id: 44,
        title: "El fin de la Mili en España",
        year: 2001,
        description: "Se elimina oficialmente el servicio militar obligatorio.",
        image: "🎖️",
        category: "Historia"
    },
    {
        id: 45,
        title: "El 'Harlem Shake'",
        year: 2013,
        description: "Todo el mundo se volvía loco cuando caía el 'drop' de la canción.",
        image: "🕺",
        category: "Meme"
    },
    {
        id: 46,
        title: "Lanzamiento de YouTube",
        year: 2005,
        description: "Se sube el primer vídeo: 'Me at the zoo'.",
        image: "🎬",
        category: "Tecnología"
    },
    {
        id: 47,
        title: "España gana su primera Eurocopa moderna",
        year: 2008,
        description: "Gol de Fernando Torres contra Alemania. Empieza el ciclo de oro.",
        image: "🏆",
        category: "Deporte"
    },
    {
        id: 48,
        title: "El salto de Felix Baumgartner",
        year: 2012,
        description: "El hombre que saltó desde la estratosfera y rompió la barrera del sonido.",
        image: "👨‍🚀",
        category: "Ciencia"
    },
    {
        id: 49,
        title: "Nace Instagram",
        year: 2010,
        description: "Al principio solo era para fotos cuadradas con filtros vintage.",
        image: "📸",
        category: "Tecnología"
    },
    {
        id: 50,
        title: "Erupción del volcán de La Palma",
        year: 2021,
        description: "El Cumbre Vieja mantiene en vilo a España durante casi tres meses.",
        image: "🌋",
        category: "Historia"
    },
    {
        id: 51,
        title: "Aparición de 'Pica-Pica' (Pollito Pío)",
        year: 2012,
        description: "La canción infantil que taladró la cabeza de todos los padres ese año.",
        image: "🐤",
        category: "Música"
    },
    {
        id: 52,
        title: "Fallece la Duquesa de Alba",
        year: 2014,
        description: "Cayetana de Alba, la persona con más títulos nobiliarios del mundo, nos deja.",
        image: "🏰",
        category: "Corazón"
    },
    {
        id: 53,
        title: "El Rubius y 'Limonada'",
        year: 2016,
        description: "El tuit que se convirtió en el más retuiteado del mundo en su momento.",
        image: "🍋",
        category: "Meme"
    },
    {
        id: 54,
        title: "Invasión de Ucrania",
        year: 2022,
        description: "Un conflicto que cambia la geopolítica de Europa en pleno siglo XXI.",
        image: "🌍",
        category: "Historia"
    },
    {
        id: 55,
        title: "La caída de WhatsApp mundial",
        year: 2021,
        description: "Se caen WhatsApp, Facebook e Instagram a la vez durante 6 horas.",
        image: "📵",
        category: "Tecnología"
    },
    {
        id: 56,
        title: "Pluto deja de ser un planeta",
        year: 2006,
        description: "La Unión Astronómica Internacional le quita el estatus de planeta.",
        image: "🪐",
        category: "Ciencia"
    },
    {
        id: 57,
        title: "Primer capítulo de 'Aída'",
        year: 2005,
        description: "El spin-off de '7 Vidas' que hizo historia en la comedia española.",
        image: "🏠",
        category: "Televisión"
    },
    {
        id: 58,
        title: "Barack Obama gana las elecciones",
        year: 2008,
        description: "El 'Yes We Can' llega a la Casa Blanca.",
        image: "🇺🇸",
        category: "Política"
    },
    {
        id: 59,
        title: "Leo Messi se va del FC Barcelona",
        year: 2021,
        description: "El fin de una era. El mejor jugador de su historia se va al PSG.",
        image: "🔟",
        category: "Deporte"
    },
    {
        id: 60,
        title: "El Ecce Homo versión 'Mono'",
        year: 2012,
        description: "Aparece la primera parodia mundial de la restauración de Borja.",
        image: "🐵",
        category: "Meme"
    },
    {
        id: 61,
        title: "Salida del videojuego 'Minecraft'",
        year: 2011,
        description: "El mundo de cubos que cambió la industria del videojuego para siempre.",
        image: "🧱",
        category: "Juegos"
    },
    {
        id: 62,
        title: "Boda de Farruquito",
        year: 2005,
        description: "Un evento mediático rodeado de polémica judicial.",
        image: "💃",
        category: "Corazón"
    },
    {
        id: 63,
        title: "Aparición de TikTok",
        year: 2018,
        description: "Musical.ly se fusiona con TikTok y empieza la era de los vídeos cortos.",
        image: "🎵",
        category: "Tecnología"
    },
    {
        id: 64,
        title: "El gol de 'La mano de Dios' de Messi",
        year: 2007,
        description: "Contra el Getafe, Messi imita el gol histórico de Maradona.",
        image: "⚽",
        category: "Deporte"
    },
    {
        id: 65,
        title: "Fallece Steve Jobs",
        year: 2011,
        description: "El creador de Apple muere dejando un legado tecnológico inmenso.",
        image: "🍎",
        category: "Tecnología"
    },
    {
        id: 66,
        title: "Huelga de controladores aéreos en España",
        year: 2010,
        description: "Se declara el estado de alarma por primera vez en democracia.",
        image: "✈️",
        category: "Historia"
    },
    {
        id: 67,
        title: "El Rubius llega a 10 millones de subs",
        year: 2015,
        description: "Primer YouTuber español en recibir el botón de diamante.",
        image: "💎",
        category: "Cultura Pop"
    },
    {
        id: 68,
        title: "Sucesión en el Trono de España",
        year: 2014,
        description: "Juan Carlos I abdica y Felipe VI es proclamado Rey.",
        image: "👑",
        category: "Historia"
    },
    {
        id: 69,
        title: "Primer iPad de Apple",
        year: 2010,
        description: "Un iPhone gigante según sus críticos; un éxito total según sus ventas.",
        image: "📟",
        category: "Tecnología"
    },
    {
        id: 70,
        title: "La caída de las Torres Gemelas",
        year: 2001,
        description: "Hito que ya tenías, pero recordamos que es el inicio de la línea de tiempo.",
        image: "🏢",
        category: "Historia"
    },
    {
        id: 71,
        title: "Nace Twitter",
        year: 2006,
        description: "Jack Dorsey escribe el primer 'tweet'. Solo permitía 140 caracteres.",
        image: "🐦",
        category: "Tecnología"
    },
    {
        id: 72,
        title: "Rafael Nadal gana su primer Roland Garros",
        year: 2005,
        description: "El inicio de la leyenda del rey de la tierra batida.",
        image: "🎾",
        category: "Deporte"
    },
    {
        id: 73,
        title: "Ola de calor récord en España",
        year: 2003,
        description: "Uno de los veranos más calurosos y mortales que se recuerdan en Europa.",
        image: "☀️",
        category: "Clima"
    },
    {
        id: 74,
        title: "Inauguración del AVE Madrid-Barcelona",
        year: 2008,
        description: "Se conectan las dos ciudades más grandes de España en alta velocidad.",
        image: "🚄",
        category: "Historia"
    },
    {
        id: 75,
        title: "Final de la serie 'Lost' (Perdidos)",
        year: 2010,
        description: "Todo el mundo madrugó para ver un final que nadie entendió.",
        image: "🏝️",
        category: "Televisión"
    },
    {
        id: 76,
        title: "Se anuncia la PS5",
        year: 2020,
        description: "El lanzamiento más difícil debido a la falta de stock y los revendedores.",
        image: "🎮",
        category: "Tecnología"
    },
    {
        id: 77,
        title: "España gana Eurovisión Junior con 'Antes muerta que sencilla'",
        year: 2004,
        description: "María Isabel conquista Europa con su abanico.",
        image: "💃",
        category: "Música"
    },
    {
        id: 78,
        title: "Descubrimiento del Bosón de Higgs",
        year: 2012,
        description: "La 'partícula de Dios' es confirmada por el CERN.",
        image: "⚛️",
        category: "Ciencia"
    },
    {
        id: 79,
        title: "España prohíbe fumar en bares y restaurantes",
        year: 2011,
        description: "La ley que cambió el olor de las noches españolas para siempre.",
        image: "🚬",
        category: "Historia"
    },
    {
        id: 80,
        title: "Fallecimiento de Rocío Jurado",
        year: 2006,
        description: "España llora a 'La más grande' en Chipiona.",
        image: "🎤",
        category: "Música"
    },
    {
        id: 81,
        title: "Estreno de '8 apellidos vascos'",
        year: 2014,
        description: "La película española más taquillera de la historia.",
        image: "🎬",
        category: "Cine"
    },
    {
        id: 82,
        title: "Lanzamiento de 'Among Us'",
        year: 2018,
        description: "Aunque salió en 2018, no fue viral hasta la pandemia de 2020.",
        image: "🚀",
        category: "Juegos"
    },
    {
        id: 83,
        title: "El vestido de Pedroche en las Campanadas",
        year: 2014,
        description: "El primer año que Cristina Pedroche dio que hablar con sus transparencias.",
        image: "👗",
        category: "Televisión"
    },
    {
        id: 84,
        title: "Cierre de Megaupload",
        year: 2012,
        description: "El FBI tumba la web de Kim Dotcom y medio internet se queda sin descargas.",
        image: "💻",
        category: "Tecnología"
    },
    {
        id: 85,
        title: "El Papa Benedicto XVI renuncia",
        year: 2013,
        description: "Algo que no pasaba en la Iglesia Católica desde hacía 600 años.",
        image: "⛪",
        category: "Historia"
    },
    {
        id: 86,
        title: "España gana el Mundial de Baloncesto (el segundo)",
        year: 2019,
        description: "Ricky Rubio lidera a la selección hacia el oro en China.",
        image: "🏀",
        category: "Deporte"
    },
    {
        id: 87,
        title: "Referéndum del 1 de Octubre",
        year: 2017,
        description: "Tensión política máxima en Cataluña por el referéndum de independencia.",
        image: "🗳️",
        category: "Política"
    },
    {
        id: 88,
        title: "Ataque del Ransomware WannaCry",
        year: 2017,
        description: "Un virus bloquea los ordenadores de Telefónica y medio mundo.",
        image: "👾",
        category: "Tecnología"
    },
    {
        id: 89,
        title: "El bofetón de Will Smith en los Oscar",
        year: 2022,
        description: "Chris Rock hace un chiste y Will Smith sube al escenario a golpearle.",
        image: "✋",
        category: "Cultura Pop"
    },
    {
        id: 90,
        title: "Muerte de la Reina Isabel II",
        year: 2022,
        description: "Tras 70 años de reinado, fallece la monarca británica.",
        image: "👑",
        category: "Historia"
    },
    {
        id: 91,
        title: "Lanzamiento de la Nintendo Switch",
        year: 2017,
        description: "La consola híbrida que resucitó a Nintendo.",
        image: "🎮",
        category: "Juegos"
    },
    {
        id: 92,
        title: "El fenómeno 'Cincuenta Sombras de Grey'",
        year: 2012,
        description: "El libro que se convirtió en el tema de conversación de todas las cenas.",
        image: "📖",
        category: "Cultura Pop"
    },
    {
        id: 93,
        title: "Rescate bancario a España",
        year: 2012,
        description: "La Unión Europea presta dinero para salvar los bancos españoles.",
        image: "🏦",
        category: "Política"
    },
    {
        id: 94,
        title: "Boda de Sergio Ramos y Pilar Rubio",
        year: 2019,
        description: "Una boda con parque de atracciones incluido en Sevilla.",
        image: "💒",
        category: "Corazón"
    },
    {
        id: 95,
        title: "El fin de 'Sálvame'",
        year: 2023,
        description: "Tras 14 años, Telecinco cancela el programa más polémico de la tarde.",
        image: "📺",
        category: "Televisión"
    },
    {
        id: 96,
        title: "Huelga de taxis contra Uber/Cabify",
        year: 2018,
        description: "Las calles de las grandes ciudades se llenan de taxis en protesta.",
        image: "🚕",
        category: "Historia"
    },
    {
        id: 97,
        title: "Elon Musk compra Twitter",
        year: 2022,
        description: "Empieza la era de 'X' y los despidos masivos.",
        image: "❌",
        category: "Tecnología"
    },
    {
        id: 98,
        title: "El 'Bottle Flip Challenge'",
        year: 2016,
        description: "Todo el mundo intentando que una botella de agua cayera de pie.",
        image: "🍼",
        category: "Meme"
    },
    {
        id: 99,
        title: "Submarino Titan: Desastre en el Titanic",
        year: 2023,
        description: "La implosión del sumergible que buscaba los restos del Titanic.",
        image: "🚢",
        category: "Historia"
    },
    {
        id: 100,
        title: "Entrada triunfal de 'La Revuelta' (Broncano)",
        year: 2024,
        description: "El salto de 'La Resistencia' a TVE revoluciona las audiencias nocturnas.",
        image: "🎺",
        category: "Televisión"
    },
    {
        id: 101,
        title: "El 'pim, pam, toma Lacasitos'",
        year: 2009,
        description: "Un joven se vuelve viral en un control de alcoholemia con una frase para la historia.",
        image: "🍬",
        category: "Meme"
    },
    {
        id: 102,
        title: "Lanzamiento de la PlayStation 3",
        year: 2007,
        description: "Llega a Europa la consola que introdujo el Blu-ray en el salón.",
        image: "🎮",
        category: "Tecnología"
    },
    {
        id: 103,
        title: "Boda de la Infanta Cristina e Iñaki Urdangarin",
        year: 1997,
        description: "Nota: Este es de hace más de 25 años. Lo cambiamos por el Caso Nóos (2011).",
        image: "⚖️",
        category: "Historia"
    },
    {
        id: 103,
        title: "Estallido del Caso Nóos",
        year: 2011,
        description: "Iñaki Urdangarin es imputado y comienza el mayor escándalo de la monarquía.",
        image: "⚖️",
        category: "Política"
    },
    {
        id: 104,
        title: "El video de 'Amo a Laura'",
        year: 2006,
        description: "Una campaña publicitaria de MTV que engañó a toda España con su puritanismo.",
        image: "🎸",
        category: "Meme"
    },
    {
        id: 105,
        title: "Bautizo de los hijos de Ricki Martin",
        year: 2008,
        description: "El cantante anuncia que es padre mediante gestación subrogada, abriendo un debate mundial.",
        image: "👶",
        category: "Cultura Pop"
    },
    {
        id: 106,
        title: "España adopta el carné por puntos",
        year: 2006,
        description: "Se acaba el chollo: conducir mal empieza a costar los puntos del carné.",
        image: "🚗",
        category: "Historia"
    },
    {
        id: 107,
        title: "Fallecimiento de Juan Pablo II",
        year: 2005,
        description: "Millones de personas despiden al Papa tras 26 años de pontificado.",
        image: "🇻🇦",
        category: "Historia"
    },
    {
        id: 108,
        title: "Aparición de 'La parienta' en el Hormiguero",
        year: 2006,
        description: "Pablo Motos estrena el programa en Cuatro. Nacen Trancas y Barrancas.",
        image: "🐜",
        category: "Televisión"
    },
    {
        id: 109,
        title: "Plaga de 'Fidget Spinners'",
        year: 2017,
        description: "Aquel juguete giratorio que, por algún motivo, todos los niños llevaban en la mano.",
        image: "🎡",
        category: "Meme"
    },
    {
        id: 110,
        title: "Lanzamiento de Windows 10",
        year: 2015,
        description: "Microsoft intenta redimirse tras el fracaso de Windows 8.",
        image: "💻",
        category: "Tecnología"
    },
    {
        id: 111,
        title: "Santi Cañizares se pierde el Mundial por un bote de colonia",
        year: 2002,
        description: "Se le cae el frasco en el pie y se corta un tendón. Surrealista.",
        image: "🧴",
        category: "Deporte"
    },
    {
        id: 112,
        title: "Estreno de 'Torrente 2: Misión en Marbella'",
        year: 2001,
        description: "La película que rompió récords de taquilla en España en su momento.",
        image: "🚔",
        category: "Cine"
    },
    {
        id: 113,
        title: "Anuncio de la Lotería con 'El Calvo'",
        year: 2005,
        description: "Último año del icónico personaje antes de cambiar el estilo de los anuncios.",
        image: "✨",
        category: "Televisión"
    },
    {
        id: 114,
        title: "Legalización del matrimonio igualitario en España",
        year: 2005,
        description: "España se convierte en el tercer país del mundo en legalizarlo.",
        image: "🏳️‍🌈",
        category: "Historia"
    },
    {
        id: 115,
        title: "Nace Wikipedia en español",
        year: 2001,
        description: "El fin de las enciclopedias de papel en las estanterías de casa.",
        image: "🌐",
        category: "Tecnología"
    },
    {
        id: 116,
        title: "El 'Ecce Homo' bota fuego (Fallas)",
        year: 2013,
        description: "La parodia de la restauración llega a las Fallas de Valencia.",
        image: "🔥",
        category: "Meme"
    },
    {
        id: 117,
        title: "Muerte de Fidel Castro",
        year: 2016,
        description: "Fallece el líder de la Revolución Cubana a los 90 años.",
        image: "🇨🇺",
        category: "Historia"
    },
    {
        id: 118,
        title: "Lanzamiento de Nintendo DS",
        year: 2005,
        description: "La consola de las dos pantallas y el 'Brain Training'.",
        image: "🎮",
        category: "Tecnología"
    },
    {
        id: 119,
        title: "Fernando Alonso, Campeón del Mundo por primera vez",
        year: 2005,
        description: "La 'Alonsomanía' invade España con el color azul de Renault.",
        image: "🏎️",
        category: "Deporte"
    },
    {
        id: 120,
        title: "Estreno de 'Aquí no hay quien viva'",
        year: 2003,
        description: "Váyase señor Cuesta, ¡váyase! Nace la comunidad más loca de la TV.",
        image: "🏢",
        category: "Televisión"
    },
    {
        id: 121,
        title: "El fin del soporte de Windows XP",
        year: 2014,
        description: "El adiós definitivo al sistema operativo más querido (y usado) de la historia.",
        image: "🖥️",
        category: "Tecnología"
    },
    {
        id: 122,
        title: "Inauguración de la T4 de Barajas",
        year: 2006,
        description: "La joya arquitectónica de Madrid se estrena entre polémica y asombro.",
        image: "✈️",
        category: "Historia"
    },
    {
        id: 123,
        title: "Aparición de 'Lady Gaga' (The Fame)",
        year: 2008,
        description: "Just Dance suena en todos lados y empieza el reinado de Gaga.",
        image: "🎭",
        category: "Música"
    },
    {
        id: 124,
        title: "El 'Kiki Challenge'",
        year: 2018,
        description: "Gente bajándose del coche en marcha para bailar la canción de Drake.",
        image: "💃",
        category: "Meme"
    },
    {
        id: 125,
        title: "Lanzamiento de Spotify",
        year: 2008,
        description: "Se acabó bajar música por el Emule (o casi). La música en streaming llega a Europa.",
        image: "🎧",
        category: "Tecnología"
    },
    {
        id: 126,
        title: "Muerte de Nelson Mandela",
        year: 2013,
        description: "El mundo despide a un símbolo de la lucha por la libertad.",
        image: "🇿🇦",
        category: "Historia"
    },
    {
        id: 127,
        title: "Estreno de 'Ocho apellidos vascos'",
        year: 2014,
        description: "Ya estaba en la lista anterior, duplicado. Sustituimos por: 'El primer Goya de Penélope Cruz'.",
        image: "🎭",
        category: "Cine"
    },
    {
        id: 127,
        title: "Penélope Cruz gana el Oscar",
        year: 2009,
        description: "Por su papel en 'Vicky Cristina Barcelona'. ¡Pedrooooo!",
        image: "🏆",
        category: "Cine"
    },
    {
        id: 128,
        title: "El pulpo Paul",
        year: 2010,
        description: "El cefalópodo que 'adivinaba' los resultados del Mundial de Sudáfrica.",
        image: "🐙",
        category: "Curiosidad"
    },
    {
        id: 129,
        title: "Lanzamiento de Pokémon Diamante y Perla",
        year: 2007,
        description: "La cuarta generación de Pokémon llega a las consolas españolas.",
        image: "📟",
        category: "Juegos"
    },
    {
        id: 130,
        title: "Incendio del edificio Windsor",
        year: 2005,
        description: "El cielo de Madrid se ilumina con el incendio del rascacielos en plena noche.",
        image: "🔥",
        category: "Historia"
    },
    {
        id: 131,
        title: "El 'Ola k ase'",
        year: 2012,
        description: "La llama que preguntaba qué hacías se convierte en el meme nacional.",
        image: "🦙",
        category: "Meme"
    },
    {
        id: 132,
        title: "España llega a los 4 millones de parados",
        year: 2009,
        description: "La crisis económica golpea con dureza el mercado laboral.",
        image: "📉",
        category: "Política"
    },
    {
        id: 133,
        title: "Lanzamiento de la Wii",
        year: 2006,
        description: "Toda la familia jugando al tenis en el salón y rompiendo la tele con el mando.",
        image: "🎾",
        category: "Tecnología"
    },
    {
        id: 134,
        title: "Fallece Adolfo Suárez",
        year: 2014,
        description: "Muere el primer presidente de la democracia española tras la dictadura.",
        image: "🏛️",
        category: "Historia"
    },
    {
        id: 135,
        title: "Primer video musical de 1.000 millones de vistas (Gangnam Style)",
        year: 2012,
        description: "Ya estaba, sustituimos por: 'Charlie bit my finger'.",
        image: "👶",
        category: "Meme"
    },
    {
        id: 135,
        title: "Viral 'Charlie bit my finger'",
        year: 2007,
        description: "Uno de los primeros grandes vídeos caseros virales de la historia de YouTube.",
        image: "👶",
        category: "Meme"
    },
    {
        id: 136,
        title: "Estreno de 'Gran Hermano 1'",
        year: 2000,
        description: "Ismael Beiro gana la primera edición. Empieza la telerrealidad.",
        image: "👁️",
        category: "Televisión"
    },
    {
        id: 137,
        title: "Lanzamiento de Google Chrome",
        year: 2008,
        description: "Google lanza su propio navegador y empieza el fin de Internet Explorer.",
        image: "🌐",
        category: "Tecnología"
    },
    {
        id: 138,
        title: "El 'Caracu anchoa'",
        year: 2016,
        description: "Un repartidor le mete un bofetón a un YouTuber por llamarle 'caranchoa'.",
        image: "🐟",
        category: "Meme"
    },
    {
        id: 139,
        title: "Fallece Manolo Escobar",
        year: 2013,
        description: "España se queda sin su 'carro' y sin uno de sus cantantes más queridos.",
        image: "🎤",
        category: "Música"
    },
    {
        id: 140,
        title: "Lanzamiento de Grand Theft Auto V",
        year: 2013,
        description: "Sale el juego que 10 años después sigue siendo de los más jugados.",
        image: "🔫",
        category: "Juegos"
    },
    {
        id: 141,
        title: "La caída de Mario Conde",
        year: 2016,
        description: "Detenido de nuevo el ex-banquero por blanqueo de capitales.",
        image: "🏦",
        category: "Bizarro"
    },
    {
        id: 142,
        title: "El fin de la peseta (físico)",
        year: 2002,
        description: "En marzo dejan de circular las monedas y billetes de peseta definitivamente.",
        image: "🪙",
        category: "Historia"
    },
    {
        id: 143,
        title: "Viral 'Double Rainbow'",
        year: 2010,
        description: "Un hombre se emociona hasta el llanto viendo un arcoíris doble.",
        image: "🌈",
        category: "Meme"
    },
    {
        id: 144,
        title: "Primer transplante de cara en España",
        year: 2009,
        description: "Hito de la medicina española realizado por el doctor Cavadas.",
        image: "👨‍⚕️",
        category: "Ciencia"
    },
    {
        id: 145,
        title: "Muerte de Whitney Houston",
        year: 2012,
        description: "La voz prodigiosa de 'I will always love you' fallece en Beverly Hills.",
        image: "🎙️",
        category: "Música"
    },
    {
        id: 146,
        title: "El 'Selfie' de Obama en el funeral de Mandela",
        year: 2013,
        description: "Críticas por hacerse una foto con la primera ministra danesa en pleno funeral.",
        image: "🤳",
        category: "Política"
    },
    {
        id: 147,
        title: "Lanzamiento del Telescopio James Webb",
        year: 2021,
        description: "El sucesor del Hubble despega para mirar al origen del universo.",
        image: "🔭",
        category: "Ciencia"
    },
    {
        id: 148,
        title: "Inauguración del puente de la Constitución (Cádiz)",
        year: 2015,
        description: "Uno de los puentes más altos y caros de Europa se estrena en Cádiz.",
        image: "🌉",
        category: "Historia"
    },
    {
        id: 149,
        title: "El 'Ice Bucket Challenge'",
        year: 2014,
        description: "Ya estaba, sustituimos por: 'La estafa de las pulseras Power Balance'.",
        image: "⭕",
        category: "Bizarro"
    },
    {
        id: 149,
        title: "Pulseras Power Balance",
        year: 2010,
        description: "Aquellas pulseras de goma con un 'holograma' que supuestamente daban equilibrio.",
        image: "⭕",
        category: "Bizarro"
    },
    {
        id: 150,
        title: "Lanzamiento de iPad Pro",
        year: 2015,
        description: "Apple dice que las tablets ahora son ordenadores.",
        image: "🖊️",
        category: "Tecnología"
    },
    {
        id: 151,
        title: "Viral 'Hide the Pain Harold'",
        year: 2011,
        description: "Un señor húngaro de fotos de stock se convierte en el meme del dolor fingido.",
        image: "👴",
        category: "Meme"
    },
    {
        id: 152,
        title: "Fallecimiento de Cayetana de Alba",
        year: 2014,
        description: "Sustituimos por: 'Muerte de Camilo Sesto'.",
        image: "🎤",
        category: "Música"
    },
    {
        id: 152,
        title: "Muerte de Camilo Sesto",
        year: 2019,
        description: "Adiós a la voz más potente de la balada española.",
        image: "🎤",
        category: "Música"
    },
    {
        id: 153,
        title: "Se descubre agua en Marte",
        year: 2015,
        description: "La NASA confirma la existencia de agua líquida salada en el planeta rojo.",
        image: "🪐",
        category: "Ciencia"
    },
    {
        id: 154,
        title: "Lanzamiento de Fortnite Battle Royale",
        year: 2017,
        description: "El juego que puso a todo el mundo a bailar 'dabs' y construir torres.",
        image: "🕺",
        category: "Juegos"
    },
    {
        id: 155,
        title: "La caída de Lehman Brothers",
        year: 2008,
        description: "El banco que inició la crisis financiera global.",
        image: "📉",
        category: "Política"
    },
    {
        id: 156,
        title: "El video de 'Sabe el camino'",
        year: 2018,
        description: "Ugandan Knuckles y su 'Do you know the way?' invaden internet.",
        image: "🦔",
        category: "Meme"
    },
    {
        id: 157,
        title: "España llega a los 50 millones de habitantes",
        year: 2023,
        description: "Gracias a la inmigración, España bate su récord histórico de población.",
        image: "👨‍👩‍👧‍👦",
        category: "Historia"
    },
    {
        id: 158,
        title: "Viral 'Grumpy Cat'",
        year: 2012,
        description: "La gata con cara de enfado perpetuo que se hizo millonaria.",
        image: "🐱",
        category: "Meme"
    },
    {
        id: 159,
        title: "Fallece David Bowie",
        year: 2016,
        description: "El camaleón del rock nos deja poco después de sacar su último disco.",
        image: "👨‍🎤",
        category: "Música"
    },
    {
        id: 160,
        title: "El rescate de los mineros en Chile",
        year: 2010,
        description: "33 mineros salen vivos tras 69 días atrapados a 700 metros.",
        image: "🏗️",
        category: "Historia"
    },
    {
        id: 161,
        title: "Lanzamiento de PlayStation 4",
        year: 2013,
        description: "Sony domina la generación con su nueva consola.",
        image: "🎮",
        category: "Tecnología"
    },
    {
        id: 162,
        title: "Viral 'Nyan Cat'",
        year: 2011,
        description: "Un gato tostada volando por el espacio con música de 8 bits.",
        image: "🐱",
        category: "Meme"
    },
    {
        id: 163,
        title: "España gana el Mundial Femenino de Fútbol",
        year: 2023,
        description: "Las jugadoras españolas logran su primera estrella en Australia.",
        image: "⚽",
        category: "Deporte"
    },
    {
        id: 164,
        title: "Incendio de la Catedral de Notre Dame",
        year: 2019,
        description: "El mundo mira con horror cómo se quema la aguja de la catedral de París.",
        image: "⛪",
        category: "Historia"
    },
    {
        id: 165,
        title: "Lanzamiento de Tesla Model S",
        year: 2012,
        description: "El coche que demostró que los eléctricos podían ser deseables.",
        image: "🚗",
        category: "Tecnología"
    },
    {
        id: 166,
        title: "Viral 'Badger Badger Badger'",
        year: 2003,
        description: "Tejones, champiñones y una serpiente. Los inicios del humor absurdo en Flash.",
        image: "🦡",
        category: "Meme"
    },
    {
        id: 167,
        title: "Boda de Harry y Meghan",
        year: 2018,
        description: "La realeza británica se moderniza con una boda de Hollywood.",
        image: "💍",
        category: "Corazón"
    },
    {
        id: 168,
        title: "Lanzamiento de Candy Crush Saga",
        year: 2012,
        description: "El juego que hizo que hasta tu abuela te pidiera vidas en Facebook.",
        image: "🍬",
        category: "Juegos"
    },
    {
        id: 169,
        title: "Se descubre la tumba de Cervantes",
        year: 2015,
        description: "Hallan los restos del escritor en el convento de las Trinitarias de Madrid.",
        image: "📖",
        category: "Ciencia"
    },
    {
        id: 170,
        title: "Viral 'Harambe el Gorila'",
        year: 2016,
        description: "La muerte de un gorila en un zoo de EE.UU. genera un movimiento meme eterno.",
        image: "🦍",
        category: "Meme"
    },
    {
        id: 171,
        title: "España elimina las bombillas incandescentes",
        year: 2012,
        description: "Adiós a las bombillas de toda la vida, hola al bajo consumo y LED.",
        image: "💡",
        category: "Historia"
    },
    {
        id: 172,
        title: "Muerte de Maradona",
        year: 2020,
        description: "Fallece el astro argentino, dejando al fútbol mundial de luto.",
        image: "🔟",
        category: "Deporte"
    },
    {
        id: 173,
        title: "Lanzamiento de TikTok en el mundo (Global)",
        year: 2018,
        description: "ByteDance lanza la versión internacional de Douyin.",
        image: "🤳",
        category: "Tecnología"
    },
    {
        id: 174,
        title: "Viral 'This is fine'",
        year: 2013,
        description: "El perro en medio de un incendio que se convierte en el meme del optimismo cínico.",
        image: "🔥",
        category: "Meme"
    },
    {
        id: 175,
        title: "Se acaba la serie 'Cuéntame cómo pasó'",
        year: 2023,
        description: "Tras 22 años y 23 temporadas, la familia Alcántara se despide.",
        image: "📺",
        category: "Televisión"
    },
    {
        id: 176,
        title: "España aprueba la Ley de Eutanasia",
        year: 2021,
        description: "Entra en vigor el derecho a la muerte digna asistida.",
        image: "⚖️",
        category: "Historia"
    },
    {
        id: 177,
        title: "Fallecimiento de la Reina Madre (UK)",
        year: 2002,
        description: "Muere a los 101 años, habiendo vivido casi todo el siglo XX.",
        image: "👑",
        category: "Historia"
    },
    {
        id: 178,
        title: "Viral 'Success Kid'",
        year: 2007,
        description: "El niño en la playa con el puño cerrado y cara de victoria.",
        image: "👶",
        category: "Meme"
    },
    {
        id: 179,
        title: "Lanzamiento de Overwatch",
        year: 2016,
        description: "Blizzard revoluciona los shooters por equipos.",
        image: "🎮",
        category: "Juegos"
    },
    {
        id: 180,
        title: "Muerte de Prince",
        year: 2016,
        description: "El genio de Minneapolis fallece inesperadamente.",
        image: "🎸",
        category: "Música"
    },
    {
        id: 181,
        title: "Viral 'Doge' (Kabosu)",
        year: 2013,
        description: "La perra Shiba Inu que originó la criptomoneda y el meme.",
        image: "🐕",
        category: "Meme"
    },
    {
        id: 182,
        title: "El Rubius hace su primer 'Directo'",
        year: 2014,
        description: "Empieza la transición de los YouTubers hacia el contenido en vivo.",
        image: "📹",
        category: "Tecnología"
    },
    {
        id: 183,
        title: "Inauguración del Museo Guggenheim Bilbao",
        year: 1997,
        description: "Sustituimos por: 'Inauguración de la Torre Agbar (Barcelona)'.",
        image: "🏢",
        category: "Historia"
    },
    {
        id: 183,
        title: "Inauguración de la Torre Agbar",
        year: 2005,
        description: "El nuevo icono del skyline de Barcelona se ilumina por primera vez.",
        image: "🏢",
        category: "Historia"
    },
    {
        id: 184,
        title: "Viral 'Trollface'",
        year: 2008,
        description: "Aparece el dibujo que definiría una era entera de internet.",
        image: "🤡",
        category: "Meme"
    },
    {
        id: 185,
        title: "España gana el Eurobasket (Polonia)",
        year: 2009,
        description: "Primer oro europeo de la mejor generación de la historia del basket.",
        image: "🏀",
        category: "Deporte"
    },
    {
        id: 186,
        title: "Lanzamiento de Nintendo Switch Lite",
        year: 2019,
        description: "La versión puramente portátil de la exitosa consola.",
        image: "🎮",
        category: "Tecnología"
    },
    {
        id: 187,
        title: "Viral 'Woman Yelling at a Cat'",
        year: 2019,
        description: "La mujer de un reality gritándole a un gato sentado en una mesa.",
        image: "🐱",
        category: "Meme"
    },
    {
        id: 188,
        title: "Muerte de Amy Winehouse",
        year: 2011,
        description: "La reina del soul moderno fallece a los 27 años.",
        image: "🎤",
        category: "Música"
    },
    {
        id: 189,
        title: "Lanzamiento de Assassin's Creed",
        year: 2007,
        description: "Empieza una de las sagas más largas y famosas de los videojuegos.",
        image: "⚔️",
        category: "Juegos"
    },
    {
        id: 190,
        title: "Viral 'Kony 2012'",
        year: 2012,
        description: "El video documental que intentó hacer famoso a un criminal de guerra.",
        image: "📽️",
        category: "Cultura Pop"
    },
    {
        id: 191,
        title: "Lanzamiento de Google Maps en España",
        year: 2006,
        description: "Ya no hace falta abrir el mapa de carreteras de la guantera del coche.",
        image: "📍",
        category: "Tecnología"
    },
    {
        id: 192,
        title: "Viral 'Salt Bae'",
        year: 2017,
        description: "Un chef turco echando sal de forma curiosa se hace viral.",
        image: "🧂",
        category: "Meme"
    },
    {
        id: 193,
        title: "España bate el récord de donación de órganos",
        year: 2018,
        description: "Líder mundial indiscutible durante 27 años consecutivos.",
        image: "❤️",
        category: "Ciencia"
    },
    {
        id: 194,
        title: "Lanzamiento de Windows Vista",
        year: 2007,
        description: "El sistema operativo que todo el mundo odió por ser lento.",
        image: "💻",
        category: "Tecnología"
    },
    {
        id: 195,
        title: "Viral 'Baby Shark'",
        year: 2016,
        description: "La canción que ha vuelto locos a todos los niños (y padres) del planeta.",
        image: "🦈",
        category: "Música"
    },
    {
        id: 196,
        title: "Se retira Roger Federer",
        year: 2022,
        description: "El fin de una era en el tenis mundial.",
        image: "🎾",
        category: "Deporte"
    },
    {
        id: 197,
        title: "Viral 'Bernie Sanders en manoplas'",
        year: 2021,
        description: "Su foto sentado en una silla durante la investidura de Biden fue editada en todo el mundo.",
        image: "🧤",
        category: "Meme"
    },
    {
        id: 198,
        title: "Lanzamiento de Valorant",
        year: 2020,
        description: "Riot Games lanza su competidor directo de Counter-Strike.",
        image: "🔫",
        category: "Juegos"
    },
    {
        id: 199,
        title: "Viral 'Corn Kid' (It's Corn!)",
        year: 2022,
        description: "Un niño explicando su amor por el maíz conquista TikTok.",
        image: "🌽",
        category: "Meme"
    },
    {
        id: 200,
        title: "Lanzamiento de Threads (Meta)",
        year: 2023,
        description: "Mark Zuckerberg lanza la competencia directa a Twitter tras su compra por Elon Musk.",
        image: "🧵",
        category: "Tecnología"
    }
];

module.exports = { eventsData };
