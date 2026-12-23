// ═══════════════════════════════════════════════════════════════
//  MISIONES SECRETAS
//  Para agregar una misión: copia una línea, cambia el número por
//  el siguiente libre (mira ÚLTIMO_NÚMERO abajo) y escribe el texto.
//  No cambies ni reutilices números viejos: ahí se guarda tu progreso.
// ═══════════════════════════════════════════════════════════════

// Tipos de misión: clave → nombre que se ve en la app.
// Para un tipo nuevo, agrega una línea aquí y úsalo en tus misiones.
const TIPOS = {
  actuacion: "Actuación",
  palabras: "Palabras clave",
  espia: "Espía",
  observacion: "Observación",
  musica: "Música",
  creativo: "Creativo",
  desafio: "Mini desafío",
  sentidos: "Sentidos",
  amabilidad: "Amabilidad",
  larga: "Larga",
  exploracion: "Exploración",
  fotografo: "Fotógrafo secreto",
  coleccionista: "Coleccionista",
  detective: "Detective",
  cocina: "Cocina rápida",
  tiempo: "Contra el tiempo",
  gratitud: "Gratitud",
  movimiento: "Movimiento",
  idiomas: "Idiomas",
  aprender: "Aprender",
  memoria: "Memoria",
  dibujo: "Dibujo",
  artes: "Artes",
  ciencia: "Ciencia",
  historia: "Historia",
};

// ÚLTIMO_NÚMERO usado: 187  (actualízalo si agregas misiones)

const MISIONES = [

  // ── Actuación ──
  m(1, "actuacion", "Saluda a una planta"),
  m(2, "actuacion", "Camina como pingüino"),
  m(7, "actuacion", "Haz una reverencia"),
  m(12, "actuacion", "Agradécele a una silla"),
  m(14, "actuacion", "Narra como documental"),
  m(19, "actuacion", "Choca los 5 con tu reflejo"),
  m(46, "actuacion", "Camina como robot 10 pasos"),
  m(47, "actuacion", "Habla como pirata 1 minuto"),
  m(48, "actuacion", "Actúa como turista en tu propia casa"),
  m(49, "actuacion", "Lee algo con voz de noticiero"),
  m(50, "actuacion", "Saluda a tu reflejo como agente secreto"),
  m(51, "actuacion", "Haz una entrada triunfal a una pieza"),
  m(52, "actuacion", "Come algo como si fuera un manjar carísimo"),

  // ── Palabras clave ──
  m(3, "palabras", "Di ornitorrinco hoy"),
  m(18, "palabras", "Di \"cambio y fuera\""),
  m(24, "palabras", "Saluda en otro idioma"),
  m(39, "palabras", "Di \"fascinante\" con voz de científico"),
  m(40, "palabras", "Mete un refrán en una conversación"),
  m(41, "palabras", "Termina una frase con \"según mis fuentes\""),
  m(42, "palabras", "Di \"efectivamente\" 3 veces hoy"),
  m(43, "palabras", "Usa la palabra \"chachachá\" hoy"),
  m(44, "palabras", "Responde algo con \"afirmativo\""),
  m(45, "palabras", "Di \"misión cumplida\" sin explicar nada"),

  // ── Espía ──
  m(4, "espia", "Bebe con el meñique arriba"),
  m(15, "espia", "Camina 5 pasos atrás"),
  m(21, "espia", "Esconde una moneda"),
  m(25, "espia", "Usa un calcetín de cada color"),
  m(26, "espia", "Cambia un objeto de lugar y ve si alguien lo nota"),
  m(27, "espia", "Sonríe a 3 desconocidos"),
  m(28, "espia", "Usa lentes de sol dentro de casa 5 minutos"),
  m(29, "espia", "Camina en puntillas por toda la casa una vez"),
  m(30, "espia", "Escribe una nota en código y escóndela"),

  // ── Observación ──
  m(5, "observacion", "Mira fijo a una paloma"),
  m(9, "observacion", "Cuenta tus escalones"),
  m(11, "observacion", "Busca la nube más rara"),
  m(16, "observacion", "Encuentra algo con cara"),
  m(31, "observacion", "Cuenta cuántas cosas rojas ves en 1 minuto"),
  m(32, "observacion", "Encuentra 5 cosas redondas"),
  m(33, "observacion", "Descubre el color de ojos de alguien cercano"),
  m(34, "observacion", "Busca una ñ en un cartel o envase"),
  m(35, "observacion", "Encuentra la planta más fea de tu casa"),
  m(36, "observacion", "Cuenta los pájaros que veas hoy"),
  m(37, "observacion", "Mira qué hora marca cada reloj de la casa"),
  m(38, "observacion", "Encuentra algo que no veías hace años"),

  // ── Música ──
  m(6, "musica", "Tararea sin parar 1 minuto"),
  m(17, "musica", "Silba sin razón"),
  m(82, "musica", "Toca un acorde a una hora exacta"),
  m(83, "musica", "Silba una canción completa"),
  m(84, "musica", "Golpea un ritmo en la mesa 30 segundos"),
  m(85, "musica", "Tararea la canción de una serie"),
  m(86, "musica", "Canta un verso con voz de ópera"),
  m(87, "musica", "Inventa una melodía de 4 notas"),

  // ── Creativo ──
  m(8, "creativo", "Ponle nombre a un objeto"),
  m(23, "creativo", "Ordena algo por colores"),
  m(68, "creativo", "Dibuja un bigote en algo tuyo"),
  m(69, "creativo", "Inventa tu nombre de agente"),
  m(70, "creativo", "Escribe un haiku sobre tu almuerzo"),
  m(71, "creativo", "Diseña tu insignia secreta"),
  m(72, "creativo", "Inventa un saludo secreto"),
  m(73, "creativo", "Dibuja tu pieza en 1 minuto"),
  m(74, "creativo", "Escribe 3 palabras que te describan hoy"),
  m(75, "creativo", "Haz un origami, aunque sea feo"),

  // ── Mini desafío ──
  m(10, "desafio", "Sé estatua 10 segundos"),
  m(13, "desafio", "Escribe con la otra mano"),
  m(60, "desafio", "Equilibra un libro en la cabeza 30 segundos"),
  m(61, "desafio", "Párate en un pie 1 minuto"),
  m(62, "desafio", "Aprende un trabalenguas"),
  m(63, "desafio", "Memoriza un número de 8 dígitos"),
  m(64, "desafio", "Encesta una bola de papel en 3 intentos"),
  m(65, "desafio", "Haz 10 sentadillas en secreto"),
  m(66, "desafio", "Dibuja un círculo perfecto a mano"),
  m(67, "desafio", "Abotona algo con los ojos cerrados"),

  // ── Sentidos ──
  m(20, "sentidos", "Come algo a ciegas"),
  m(76, "sentidos", "Escucha 1 minuto con los ojos cerrados"),
  m(77, "sentidos", "Huele 3 especias y adivina cuál es"),
  m(78, "sentidos", "Toma agua más lento que nunca"),
  m(79, "sentidos", "Identifica 5 sonidos a tu alrededor"),
  m(80, "sentidos", "Toca 3 texturas a ciegas"),
  m(81, "sentidos", "Come una fruta muy despacio"),

  // ── Amabilidad ──
  m(22, "amabilidad", "Deja un post-it amable"),
  m(53, "amabilidad", "Deja un mensaje bonito sin firmar"),
  m(54, "amabilidad", "Ordena algo común sin que lo noten"),
  m(55, "amabilidad", "Haz un cumplido sincero"),
  m(56, "amabilidad", "Lava una taza que no usaste"),
  m(57, "amabilidad", "Escríbele a alguien con quien no hablas hace tiempo"),
  m(58, "amabilidad", "Agradece algo pequeño a alguien"),
  m(59, "amabilidad", "Deja una moneda donde alguien la encuentre"),

  // ── Larga ──
  m(88, "larga", "Todo el día: di \"copiado\" en vez de \"ok\""),
  m(89, "larga", "Por 1 hora: no toques el celular"),
  m(90, "larga", "Todo el día: usa la otra mano para el mouse"),
  m(91, "larga", "Por 30 minutos: narra lo que haces en voz baja"),
  m(92, "larga", "Todo el día: anota cada vez que bosteces"),
  m(93, "larga", "Hoy: lleva un objeto secreto en el bolsillo"),
  m(94, "larga", "Por 1 hora: habla solo en susurros"),

  // ── Exploración ──
  m(95, "exploracion", "Toma una calle que nunca usas"),
  m(96, "exploracion", "Camina 10 minutos sin rumbo cerca de casa"),
  m(97, "exploracion", "Entra a una tienda donde nunca has entrado"),
  m(98, "exploracion", "Encuentra el árbol más grande de tu barrio"),
  m(99, "exploracion", "Siéntate 5 minutos en un lugar nuevo"),

  // ── Fotógrafo secreto ──
  m(100, "fotografo", "Fotografía una sombra interesante"),
  m(101, "fotografo", "Saca una foto de algo amarillo"),
  m(102, "fotografo", "Fotografía algo desde el suelo"),
  m(103, "fotografo", "Retrata un objeto como si fuera famoso"),
  m(104, "fotografo", "Saca una foto de una textura rara"),

  // ── Coleccionista ──
  m(105, "coleccionista", "Junta 3 hojas de formas distintas"),
  m(106, "coleccionista", "Encuentra 5 cosas que empiecen con tu inicial"),
  m(107, "coleccionista", "Reúne 3 objetos del mismo color"),
  m(108, "coleccionista", "Busca 4 cosas más pequeñas que una moneda"),
  m(109, "coleccionista", "Encuentra 3 cosas con números"),

  // ── Detective ──
  m(110, "detective", "Averigua el año de un objeto de tu casa"),
  m(111, "detective", "Descubre cuántas ventanas tiene tu casa"),
  m(112, "detective", "Averigua qué significa tu nombre"),
  m(113, "detective", "Descubre el origen de una palabra que usas mucho"),
  m(114, "detective", "Averigua la canción favorita de alguien"),

  // ── Cocina rápida ──
  m(115, "cocina", "Prepara una tostada con cara"),
  m(116, "cocina", "Inventa un sándwich de 3 ingredientes"),
  m(117, "cocina", "Prepara una bebida con nombre secreto"),
  m(118, "cocina", "Corta una fruta de forma creativa"),
  m(119, "cocina", "Sirve tu comida como en restaurante"),

  // ── Contra el tiempo ──
  m(120, "tiempo", "Ordena tu escritorio en 3 minutos"),
  m(121, "tiempo", "Haz algo exactamente a las 17:17"),
  m(122, "tiempo", "Escribe 10 palabras en 30 segundos"),
  m(123, "tiempo", "Calcula 1 minuto sin mirar el reloj"),
  m(124, "tiempo", "Termina un vaso de agua antes de las 12"),

  // ── Gratitud ──
  m(125, "gratitud", "Anota 3 cosas buenas de hoy"),
  m(126, "gratitud", "Mira una foto vieja y recuerda ese día"),
  m(127, "gratitud", "Escribe algo que te salió bien esta semana"),
  m(128, "gratitud", "Recuerda tu comida favorita de cuando eras chico"),
  m(129, "gratitud", "Agradece mentalmente a 3 personas"),

  // ── Movimiento ──
  m(130, "movimiento", "Estírate como gato 30 segundos"),
  m(131, "movimiento", "Baila una canción entera"),
  m(132, "movimiento", "Sube y baja una escalera 3 veces"),
  m(133, "movimiento", "Camina 100 pasos contados"),
  m(134, "movimiento", "Gira los hombros 10 veces"),

  // ── Idiomas ──
  m(135, "idiomas", "Aprende a decir \"secreto\" en 3 idiomas"),
  m(136, "idiomas", "Usa una palabra en inglés hoy"),
  m(137, "idiomas", "Aprende a contar hasta 5 en japonés"),
  m(138, "idiomas", "Saluda a alguien en francés"),
  m(139, "idiomas", "Aprende una palabra que no tenga traducción"),

  // ── Aprender ──
  m(140, "aprender", "Aprende a hacer un nudo nuevo"),
  m(141, "aprender", "Aprende un truco simple con una moneda"),
  m(142, "aprender", "Aprende el nombre de 3 constelaciones"),
  m(143, "aprender", "Aprende a doblar una polera en 2 segundos"),
  m(144, "aprender", "Aprende un atajo de teclado nuevo"),
  m(145, "aprender", "Averigua qué es el número áureo"),
  m(146, "aprender", "Intenta silbar con los dedos"),
  m(147, "aprender", "Aprende a hacer un avión de papel que planee"),

  // ── Memoria ──
  m(148, "memoria", "Memoriza 5 capitales de países"),
  m(149, "memoria", "Memoriza 10 palabras en 2 minutos y escríbelas"),
  m(150, "memoria", "Aprende de memoria un poema corto"),
  m(151, "memoria", "Recuerda qué comiste hace 3 días"),
  m(152, "memoria", "Memoriza la tabla del 13 hasta el 5"),
  m(153, "memoria", "Mira 8 objetos 30 segundos y anótalos sin mirar"),
  m(154, "memoria", "Memoriza 10 decimales de pi"),
  m(155, "memoria", "Dibuja de memoria el mapa de tu barrio"),

  // ── Dibujo ──
  m(156, "dibujo", "Dibuja tu mano sin mirar el papel"),
  m(157, "dibujo", "Dibuja un objeto solo con círculos"),
  m(158, "dibujo", "Dibuja algo con una sola línea continua"),
  m(159, "dibujo", "Dibuja tu desayuno"),
  m(160, "dibujo", "Dibuja un animal con la otra mano"),
  m(161, "dibujo", "Dibuja 5 caras con emociones distintas"),
  m(162, "dibujo", "Calca la sombra de un objeto"),
  m(163, "dibujo", "Dibuja la vista desde tu ventana"),

  // ── Artes ──
  m(164, "artes", "Haz una escultura con papel aluminio"),
  m(165, "artes", "Crea un collage con recortes"),
  m(166, "artes", "Escribe un cuento de 6 palabras"),
  m(167, "artes", "Haz arte con lo que haya en tu mesa"),
  m(168, "artes", "Pinta algo usando café o té"),
  m(169, "artes", "Diseña el logo de tu agencia secreta"),
  m(170, "artes", "Haz una figura con clips"),
  m(171, "artes", "Escribe una canción de 2 versos"),

  // ── Ciencia ──
  m(172, "ciencia", "Averigua por qué el cielo es azul"),
  m(173, "ciencia", "Haz flotar un clip en agua"),
  m(174, "ciencia", "Mira la Luna y anota su fase"),
  m(175, "ciencia", "Haz un arcoíris con un vaso de agua y luz"),
  m(176, "ciencia", "Averigua cuántos huesos tiene la mano"),
  m(177, "ciencia", "Observa una hoja con zoom de la cámara"),
  m(178, "ciencia", "Averigua cuál es la estrella más cercana después del Sol"),
  m(179, "ciencia", "Averigua por qué el hielo flota"),

  // ── Historia ──
  m(180, "historia", "Averigua el origen del nombre de tu comuna"),
  m(181, "historia", "Averigua qué pasó el 18 de septiembre de 1810"),
  m(182, "historia", "Busca una foto antigua de tu ciudad"),
  m(183, "historia", "Averigua quién fue Gabriela Mistral"),
  m(184, "historia", "Averigua quiénes eran los changos"),
  m(185, "historia", "Averigua en qué año se fundó tu ciudad"),
  m(186, "historia", "Averigua las teorías sobre el nombre de Chile"),
  m(187, "historia", "Averigua quién fue Violeta Parra"),

  // ── Tus misiones nuevas (puedes ponerlas aquí o en su tipo) ──

];

// Ayudante: arma cada misión. No hace falta tocarlo.
function m(numero, tipo, texto) { return { numero, tipo, texto }; }
