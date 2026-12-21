/*!
 * OSIGN · idioma / language
 * ---------------------------------------------------------------
 * - Primera visita: pantalla "¿En qué idioma…? / Which language…?"
 * - Después: se recuerda la elección. Se cambia con el menú de idioma del encabezado.
 * - El HTML queda en español (texto base). Cada elemento con `data-i18n` se traduce
 *   buscando su texto en español dentro del diccionario EN de abajo.
 * - Para agregar o corregir un texto en inglés: edita el diccionario EN (la clave es el
 *   texto exacto en español del HTML).
 * - Enlace directo a un idioma: index.html?lang=en  ·  index.html?lang=es
 */
(function () {
  'use strict';

  /* ---- Ajustes ---------------------------------------------------- */
  var STORE_KEY = 'osign-lang';
  // true  = recuerda el idioma en próximas visitas (no vuelve a preguntar).
  // false = pregunta otra vez en cada visita nueva (se recuerda solo mientras la pestaña esté abierta).
  var REMEMBER_ACROSS_VISITS = true;

  /* ---- Diccionario ES -> EN -------------------------------------- */
  var EN = {
  "Contacto": "Contact",
  "Inicio": "Home",
  "Menú": "Menu",
  "Trabajo": "Work",
  "Sobre mí": "About me",
  "Volver arriba": "Back to top",
  "Imagen": "Image",
  "OSIGN, inicio": "OSIGN, home",
  "Principal": "Main",
  "Menú móvil": "Mobile menu",
  "Áreas de trabajo": "Work areas",
  "Información": "Information",
  "Imagen de relleno": "Placeholder image",
  "Idioma": "Language",
  "Branding": "Branding",
  "UX UI": "UX UI",
  "Productos": "Products",
  "Ilustración y<br>montaje": "Illustration &amp;<br>montage",
  "Ilustración y montaje": "Illustration &amp; montage",
  "Fotografía": "Photography",
  "Identidades y sistemas visuales": "Identities and visual systems",
  "Interfaces y productos digitales": "Interfaces and digital products",
  "Objetos, empaques y piezas": "Objects, packaging and pieces",
  "Imágenes con narrativa": "Images with a story",
  "Retrato, producto y lugar": "Portrait, product and place",
  "Diseño marcas y productos digitales que se entienden a primera vista.": "I design brands and digital products that make sense at first glance.",
  "Conecto estrategia, comunicación visual y funcionalidad para desarrollar soluciones de diseño claras y coherentes.": "I connect strategy, visual communication and functionality to build clear, coherent design solutions.",
  "Herramientas": "Tools",
  "Idiomas": "Languages",
  "Español · Nativo<br>Inglés": "Spanish · Native<br>English",
  "Hablemos →": "Let’s talk →",
  "Entra por área o recorre todo.": "Browse by area or see everything.",
  "Todos los proyectos": "All projects",
  "Nombre del proyecto": "Project name",
  "Cliente": "Client",
  "Nombres, logos y sistemas visuales para negocios que empiezan, o que cambiaron y cuya imagen se quedó atrás.": "Names, logos and visual systems for new businesses, or for ones that have changed and whose image has fallen behind.",
  "Productos digitales pensados desde quien los usa: investigación corta, prototipos pronto y pruebas con gente real.": "Digital products designed from the user’s point of view: short research, early prototypes and testing with real people.",
  "Objetos, empaques y piezas físicas. Del boceto a un prototipo que se pueda tocar.": "Objects, packaging and physical pieces. From sketch to a prototype you can touch.",
  "Imágenes con una idea detrás: collage, ilustración digital y fotomontaje.": "Images with an idea behind them: collage, digital illustration and photomontage.",
  "Retrato, producto y lugar. Luz natural casi siempre, y bastante paciencia.": "Portrait, product and place. Natural light almost always, and plenty of patience.",
  "← Fotografía": "← Photography",
  "← Branding": "← Branding",
  "← UX UI": "← UX UI",
  "← Productos": "← Products",
  "← Ilustración y montaje": "← Illustration &amp; montage",
  "← Todo el trabajo": "← All work",
  "UX UI →": "UX UI →",
  "Productos →": "Products →",
  "Ilustración y montaje →": "Illustration &amp; montage →",
  "Fotografía →": "Photography →",
  "Branding →": "Branding →",
  "Criterio visual y mentalidad de producto.": "Visual judgment and a product mindset.",
  "Vengo de la gráfica y la fotografía, y llevo ese ojo al diseño de interfaces. Me gusta entender el problema antes de dibujar la solución.": "I come from graphic design and photography, and I bring that eye to interface design. I like to understand the problem before drawing the solution.",
  "Trabajo con equipos y emprendedores en México y en remoto.": "I work with teams and entrepreneurs in Mexico and remotely.",
  "OSIGN viene de mi apellido, Oliva: la O verde es la inicial, y “sign” junta design con la firma que dejo en cada proyecto.": "OSIGN comes from my last name, Oliva: the green O is the initial, and “sign” blends design with the signature I leave on every project.",
  "Figma, Illustrator, Photoshop, Lightroom y Office.": "Figma, Illustrator, Photoshop, Lightroom and Office.",
  "Español nativo, inglés.": "Native Spanish, English.",
  "¿Tienes un proyecto en mente?": "Have a project in mind?",
  "Cuéntame en dos o tres líneas qué necesitas y para cuándo, y si ya tienes algo hecho.": "Tell me in two or three lines what you need and by when, and whether you already have something made.",
  "Nombre": "Name",
  "Rol": "Role",
  "Diseño UX/UI": "UX/UI design",
  "Año": "Year",
  "El problema": "The problem",
  "Qué necesitaba el cliente y qué no estaba funcionando, en tres o cuatro líneas. Con un dato, si lo hay.": "What the client needed and what wasn’t working, in three or four lines. With a data point, if there is one.",
  "El proceso": "The process",
  "Cómo lo investigaste, qué descubriste y qué decisiones tomaste, incluidas las ideas que descartaste.": "How you researched it, what you found and what decisions you made, including the ideas you discarded.",
  "La solución": "The solution",
  "Las pantallas finales y los detalles que las hacen funcionar.": "The final screens and the details that make them work.",
  "El resultado": "The result",
  "Qué cambió después. Métricas si las tienes; si no, lo que aprendiste y lo que dijo el cliente.": "What changed afterwards. Metrics if you have them; if not, what you learned and what the client said.",
  "OSIGN · Diseño de marcas y productos digitales": "OSIGN · Brand and digital product design",
  "Contacto · OSIGN": "Contact · OSIGN",
  "Sobre mí · OSIGN": "About me · OSIGN",
  "Trabajo · OSIGN": "Work · OSIGN",
  "Branding · OSIGN": "Branding · OSIGN",
  "UX UI · OSIGN": "UX UI · OSIGN",
  "Productos · OSIGN": "Products · OSIGN",
  "Ilustración y montaje · OSIGN": "Illustration &amp; montage · OSIGN",
  "Fotografía · OSIGN": "Photography · OSIGN",
  "Caso de estudio · OSIGN": "Case study · OSIGN",
  "Portafolio de OSIGN, diseñador en Mérida, Yucatán: branding, UX/UI, productos, ilustración y fotografía.": "OSIGN’s portfolio, a designer in Mérida, Yucatán: branding, UX/UI, products, illustration and photography.",
  "Escribe a OSIGN para hablar de tu proyecto.": "Write to OSIGN to talk about your project.",
  "Quién es OSIGN: diseñador en Mérida, Yucatán. Herramientas, idiomas y origen del nombre.": "Who is OSIGN: a designer in Mérida, Yucatán. Tools, languages and the origin of the name.",
  "Todos los proyectos de OSIGN por área: branding, UX UI, productos, ilustración y fotografía.": "All OSIGN projects by area: branding, UX UI, products, illustration and photography.",
  "Caso de estudio de UX UI: problema, proceso, solución y resultado.": "UX UI case study: problem, process, solution and result.",
  "Cerveza Indio": "Indio beer",
  "Producto": "Product",
  "Lata de cerveza Indio sobre un fondo ámbar": "Can of Indio beer against an amber background",
  "Iguana": "Iguana",
  "Fauna": "Wildlife",
  "Primer plano de una iguana verde": "Close-up of a green iguana",
  "Anillo brújula": "Compass ring",
  "Anillo plateado grabado con una rosa de los vientos sobre fondo negro": "Silver ring engraved with a compass rose on a black background",
  "Retrato al atardecer": "Sunset portrait",
  "Retrato": "Portrait",
  "Retrato de una mujer de cabello oscuro con la luz del atardecer detrás": "Portrait of a dark-haired woman with sunset light behind her",
  "Jaguar": "Jaguar",
  "Jaguar sentado entre la vegetación con la boca abierta": "Jaguar sitting among the vegetation with its mouth open",
  "Reloj Nivea": "Nivea watch",
  "Reloj de pulsera rectangular sobre fondo rojo con su reflejo": "Rectangular wristwatch on a red background with its reflection",
  "Guitarra": "Guitar",
  "Joven de cabello largo tocando una guitarra acústica frente a un fondo oscuro": "Young man with long hair playing an acoustic guitar against a dark background",
  "Ukulele": "Ukulele",
  "Ukulele de madera frente a una tela de colores con estampado": "Wooden ukulele in front of a colorful patterned fabric",
  "Tigre": "Tiger",
  "Tigre recostado sobre una superficie de madera": "Tiger lying on a wooden surface",
  "Aretes dorados": "Gold hoops",
  "Par de aretes de aro dorados sobre una tela azul marino": "Pair of gold hoop earrings on navy blue fabric",
  "Músico en el camino": "Musician on the road",
  "Joven de cabello largo con una guitarra en un camino rodeado de vegetación": "Young man with long hair holding a guitar on a road surrounded by vegetation",
  "CK One Shock": "CK One Shock",
  "Frasco de perfume CK One Shock sobre un fondo verde brillante": "CK One Shock perfume bottle on a bright green background",
  "Mirada de jaguar": "Jaguar’s gaze",
  "Primer plano del ojo y el pelaje manchado de un jaguar": "Close-up of a jaguar’s eye and spotted fur",
  "Ensayo": "Rehearsal",
  "Música": "Music",
  "Dos músicos con batería y guitarra en un cuarto de ensayo": "Two musicians with a drum kit and guitar in a rehearsal room",
  "Venado": "Deer",
  "Detalle de un venado de pelaje claro con las astas recortadas": "Detail of a light-furred deer with trimmed antlers",
  "Anillo bronce": "Bronze ring",
  "Anillo de bronce con un diseño de flor de lis sobre un fondo oscuro": "Bronze ring with a fleur-de-lis design on a dark background",
  "Audífonos": "Headphones",
  "Mujer con audífonos mirando un mural de colores": "Woman wearing headphones looking at a colorful mural",
  "Cuerda trenzada": "Braided rope",
  "Detalle": "Detail",
  "Detalle de una cuerda gris trenzada sobre un fondo verde desenfocado": "Detail of a braided gray rope against a blurred green background",
  "Camiseta a rayas": "Striped shirt",
  "Retrato de un joven con camiseta de rayas rojas y blancas sobre un fondo oscuro": "Portrait of a young man in a red and white striped shirt against a dark background",
  "Selección de fotografía": "Photography selection",
  "Todo": "All",
  "Filtrar fotografías": "Filter photographs",
  "Personas": "People",
  "Fauna y producto": "Wildlife and product",
  "Fauna y producto. Luz natural casi siempre, y bastante paciencia.": "Wildlife and product. Natural light almost always, and plenty of patience.",
  "Fachadas, rótulos e iluminación": "Storefronts, signs and lighting",
  "Objetos y piezas fabricadas": "Objects and fabricated pieces",
  "Objetos y piezas físicas. Del boceto a un prototipo que se pueda tocar.": "Objects and physical pieces. From sketch to a prototype you can touch.",
  "Letreros y rotulación →": "Signs &amp; lettering →",
  "← Letreros y rotulación": "← Signs &amp; lettering",
  "Letreros y rotulación": "Signs &amp; lettering",
  "Letreros para fachadas: del diseño o la vectorización a archivos listos para imprimir y fabricar.": "Storefront signs: from design or vectorization to files ready to print and fabricate.",
  "Letreros para fachadas: diseño, vectorización y archivos para impresión y fabricación.": "Storefront signs: design, vectorization and files for printing and fabrication.",
  "Letreros y rotulación · OSIGN": "Signs &amp; lettering · OSIGN",
  "Los logotipos son de cada negocio.": "Each logo belongs to its business.",
  "Vectorización de logotipos y preparación de archivos para impresión y fabricación de letreros: letras corpóreas, cajas de luz y letreros de bandera.": "Logo vectorization and print- and fabrication-ready files for signs: channel letters, light boxes and projecting signs.",
  "Letreros para negocios": "Business signs",
  "Diseño completo de un letrero nuevo para la tienda de ropa regional, inspirado en el juego de pelota.": "Complete design of a new sign for this regional clothing store, inspired by the Mesoamerican ball game.",
  "Guisa: letrero de bandera circular": "Guisa: round projecting sign",
  "Grupo Dental Montejo: letrero con íconos y letras blancas": "Grupo Dental Montejo: sign with icons and white letters",
  "Billarmanía: letrero de bandera circular": "Billarmanía: round projecting sign",
  "Big Apple: logotipo y letras corpóreas amarillas": "Big Apple: logo and yellow channel letters",
  "Las Clásicas: letrero iluminado con ilustración": "Las Clásicas: illuminated sign with illustration",
  "Dinora: letras y personaje en relieve": "Dinora: raised letters and character",
  "Monograma de una T en muro de concreto": "T monogram on a concrete wall",
  "Tribu: logotipo de loto en fachada blanca": "Tribu: lotus logo on a white façade",
  "Teenek: letras corpóreas con luz trasera": "Teenek: backlit channel letters",
  "TireXpress: letrero de llanta con letras en relieve": "TireXpress: tire sign with raised letters",
  "Proyecto freelance en curso.": "Ongoing freelance project.",
  "Publicaciones para redes sociales de una marca de joyería. Diseñé una serie de estilos, cada uno con su color, su portada y publicaciones de producto con precios, en español e inglés.": "Social media posts for a jewelry brand. I designed a series of styles, each with its own color, cover and product posts with prices, in Spanish and English.",
  "Nice": "Nice",
  "Nice: portada del estilo Trendsetter": "Nice: Trendsetter style cover",
  "Nice: portada del estilo Para él": "Nice: For Him style cover",
  "Nice: portada del estilo Minimalista": "Nice: Minimalist style cover",
  "Nice: publicación de producto, La que ama brillar": "Nice: product post, The One Who Loves to Shine",
  "Nice: publicación de producto, Romántica": "Nice: product post, Romantic",
  "Nice: publicación de producto, Atemporal": "Nice: product post, Timeless",
  "Nice: portada del estilo La que ama brillar": "Nice: The One Who Loves to Shine style cover",
  "Nice: portada del estilo Romántica": "Nice: Romantic style cover",
  "Nice: portada del estilo Atemporal": "Nice: Timeless style cover",
  "Video": "Video",
  "Edición con CapCut y Adobe Premiere": "Editing with CapCut and Adobe Premiere",
  "Preprensa, impresión digital, offset y gran formato, corte y grabado láser, letreros y rotulación": "Prepress, digital, offset and large-format printing, laser cutting and engraving, signs and lettering",
  "Producción": "Production",
  "Design systems, prototipado en Figma, investigación con usuarios, arquitectura de información y wireframes": "Design systems, Figma prototyping, user research, information architecture and wireframes",
  "Identidad de marca, manuales, ilustración, fotografía y contenido para redes sociales": "Brand identity, brand manuals, illustration, photography and social media content",
  "Gráfico": "Graphic",
  "Habilidades": "Skills",
  "Página siguiente": "Next page",
  "Página anterior": "Previous page",
  "Feathers & Scales: portada del manual de identidad": "Feathers &amp; Scales: identity manual cover",
  "Feathers & Scales: carteles publicitarios": "Feathers &amp; Scales: advertising posters",
  "Feathers & Scales: portavasos": "Feathers &amp; Scales: coasters",
  "Feathers & Scales: reglas del juego": "Feathers &amp; Scales: game rules",
  "Feathers & Scales: cartas, monedas y fichas": "Feathers &amp; Scales: cards, coins and tokens",
  "Feathers & Scales: caja del juego": "Feathers &amp; Scales: game box",
  "Feathers & Scales: bolsas": "Feathers &amp; Scales: tote bags",
  "Feathers & Scales: aplicación de la marca": "Feathers &amp; Scales: brand in use",
  "Feathers & Scales: logotipo": "Feathers &amp; Scales: logo",
  "Feathers & Scales: paleta de colores": "Feathers &amp; Scales: color palette",
  "Feathers & Scales: tipografía": "Feathers &amp; Scales: typography",
  "Feathers & Scales: la marca": "Feathers &amp; Scales: the brand",
  "Feathers & Scales: introducción del manual": "Feathers &amp; Scales: manual introduction",
  "Feathers & Scales: área de protección del logotipo": "Feathers &amp; Scales: logo clear space",
  "Feathers & Scales: usos correctos e incorrectos": "Feathers &amp; Scales: correct and incorrect uses",
  "Nova Lu’um: logotipo": "Nova Lu’um: logo",
  "Nova Lu’um: anuncio de albercas": "Nova Lu’um: pools ad",
  "Nova Lu’um: anuncio de barda perimetral": "Nova Lu’um: perimeter wall ad",
  "Nova Lu’um: portada para redes": "Nova Lu’um: social media cover",
  "Nova Lu’um: anuncio de remodelación de baños": "Nova Lu’um: bathroom remodeling ad",
  "Nova Lu’um: anuncio de acabados para albercas": "Nova Lu’um: pool finishes ad",
  "Miniaturas de monstruos y aventureros en MDF": "MDF miniatures of monsters and adventurers",
  "Miniaturas grabadas con láser, vista cercana": "Laser-engraved miniatures, close-up",
  "Cuatro miniaturas junto a un dado de veinte caras": "Four miniatures next to a twenty-sided die",
  "Miniatura de un minotauro": "Miniature of a minotaur",
  "Letrero Pok Ta Pok iluminado de noche": "Pok Ta Pok sign lit at night",
  "Fachada de la tienda Pok Ta Pok": "Pok Ta Pok storefront",
  "Reconocimiento i6 iluminado": "i6 award, lit",
  "Reconocimiento i6, vista frontal": "i6 award, front view",
  "Reconocimiento i6, vista lateral izquierda": "i6 award, left side view",
  "Reconocimiento i6, vista lateral derecha": "i6 award, right side view",
  "Portada del single “No sé” de Matilda’s Sunflower": "Cover of the single “No sé” by Matilda’s Sunflower",
  "Portada del álbum de Matilda’s Sunflower": "Matilda’s Sunflower album cover",
  "Colección “O”: diablo": "“O” collection: devil",
  "Colección “O”: ciclista": "“O” collection: cyclist",
  "Colección “O”: brócoli": "“O” collection: broccoli",
  "Colección “O”: espacio": "“O” collection: space",
  "Colección “O”: ojo": "“O” collection: eye",
  "Ilustración de un desierto con un cactus, una camioneta y un ovni": "Illustration of a desert with a cactus, a van and a UFO",
  "Board20: página de inicio": "Board20: home page",
  "Board20: catálogo de juegos": "Board20: game catalog",
  "Board20: página de producto": "Board20: product page",
  "Board20: pago": "Board20: checkout",
  "Accesorios": "Accessories",
  "Demasiadas opciones": "Too many options",
  "Confusión": "Confusion",
  "Flujo completo del prototipo": "Full prototype flow",
  "Imagen ampliada": "Enlarged image",
  "Imagen anterior": "Previous image",
  "Imagen siguiente": "Next image",
  "Ver tráiler →": "Watch trailer →",
  "Juego de mesa nacido de la pasión por jugar, el folclore medieval y la fantasía. Diseñado por Ernesto Oliva: branding, mecánicas, producción y arte.": "A board game born from a love of playing, medieval folklore and fantasy. Designed by Ernesto Oliva: branding, mechanics, production and art.",
  "Es un eurogame de recolección de puntos para 2 a 4 jugadores.": "It is a point-gathering eurogame for 2 to 4 players.",
  "Feathers &amp; Scales": "Feathers &amp; Scales",
  "Manual de identidad": "Identity manual",
  "Reglas del juego": "Game rules",
  "Caja del juego": "Game box",
  "Identidad y publicidad para una empresa de arquitectura y construcción en Mérida, Yucatán.": "Identity and advertising for an architecture and construction company in Mérida, Yucatán.",
  "“Tierra nueva, vida nueva.”": "“New land, new life.”",
  "Nova Lu’um": "Nova Lu’um",
  "Logotipo": "Logo",
  "Albercas": "Pools",
  "Barda perimetral": "Perimeter wall",
  "Remodelación de baños": "Bathroom remodeling",
  "Albercas: acabados": "Pools: finishes",
  "Miniaturas de MDF, con grabado y corte hechos en cortadora láser.": "MDF miniatures, engraved and cut on a laser cutter.",
  "Miniaturas de Dungeons and Dragons": "Dungeons and Dragons miniatures",
  "Miniaturas": "Miniatures",
  "Rediseño del letrero original de la tienda de ropa regional, con un letrero nuevo que representa el juego de pelota.": "Redesign of the original sign for this regional clothing store, adding a new piece that depicts the Mesoamerican ball game.",
  "Ilustración y archivos de producción: Ernesto Oliva, Proyecto de Provisión.": "Illustration and production files: Ernesto Oliva, Proyecto de Provisión.",
  "Letrero para Pok Ta Pok": "Sign for Pok Ta Pok",
  "Letrero Pok Ta Pok": "Pok Ta Pok sign",
  "Fabricado en triplay de dzalam con corte láser y carpintería, donde lo artesanal se junta con el futuro.": "Made of dzalam plywood with laser cutting and woodworking, where craft meets the future.",
  "Fabricado por César Facio Chuc, JOZU y Ernesto Oliva Salazar.": "Made by César Facio Chuc, JOZU and Ernesto Oliva Salazar.",
  "Reconocimiento Congreso Yucatán i6": "Yucatán i6 Congress award",
  "Reconocimiento i6": "i6 award",
  "Matilda’s Sunflower": "Matilda’s Sunflower",
  "Portada del single “No sé”": "Cover for the single “No sé”",
  "Portada “No sé”": "“No sé” cover",
  "Portada de álbum": "Album cover",
  "Portada del álbum": "Album cover art",
  "Colección de ilustración “O”": "“O” illustration collection",
  "Colección “O”": "“O” collection",
  "Paisaje en el desierto": "Desert landscape",
  "Ilustración del desierto": "Desert illustration",
  "Ver caso de estudio →": "View case study →",
  "Abrir prototipo en Figma →": "Open Figma prototype →",
  "Investigación, prototipado, diseño de UI y jerarquización de la información por Ernesto Oliva Salazar.": "Research, prototyping, UI design and information hierarchy by Ernesto Oliva Salazar.",
  "Sitio web diseñado para usuarios interesados en juegos de mesa y juegos de rol.": "A website designed for users interested in board games and role-playing games.",
  "Board20": "Board20",
  "Inicio de Board20": "Board20 home page",
  "Investigación, prototipado y diseño de UI": "Research, prototyping and UI design",
  "Personas apasionadas por los juegos de mesa y juegos de rol.": "People passionate about board games and role-playing games.",
  "¿Quiénes son los usuarios?": "Who are the users?",
  "Juegos de mesa": "Board games",
  "Dungeons and Dragons": "Dungeons and Dragons",
  "Confusión, desorientación y desinformación.": "Confusion, disorientation and misinformation.",
  "¿Qué problemas se encontraron?": "What problems were found?",
  "Exceso de opciones": "Too many options",
  "Filtros saturados": "Cluttered filters",
  "Orden, información fácil y orientación.": "Order, easy information and guidance.",
  "¿Cuál fue la solución?": "What was the solution?",
  "Filtros claros": "Clear filters",
  "Ficha del juego": "Game card",
  "Filtro de artículos y flujo de compra de productos.": "Item filtering and product purchase flow.",
  "Prototipado": "Prototyping",
  "Flujo completo": "Full flow",
  "Detalle del flujo": "Flow detail",
  "Board20 · OSIGN": "Board20 · OSIGN",
  "Tomadas con Canon Rebel EOS T7 y lentes 55-250, 18-55 y 28-80 mm.": "Shot on a Canon Rebel EOS T7 with 55-250, 18-55 and 28-80 mm lenses.",
  "Foto ampliada": "Enlarged photo",
  "Cerrar": "Close",
  "Foto anterior": "Previous photo",
  "Foto siguiente": "Next photo"
};

  /* ---------------------------------------------------------------- */
  var LANGS = ['es', 'en'];
  var html = document.documentElement;
  var lang = null;
  var originals = { title: null, desc: null };

  function store() {
    try { return REMEMBER_ACROSS_VISITS ? window.localStorage : window.sessionStorage; }
    catch (e) { return null; }
  }
  function readLang() {
    var v = null, st = store();
    try { if (st) v = st.getItem(STORE_KEY); } catch (e) {}
    if (!v) { // respaldo si el navegador bloquea el almacenamiento
      var m = /(?:^|;)osign-lang=(es|en)(?:;|$)/.exec(window.name || '');
      if (m) v = m[1];
    }
    return LANGS.indexOf(v) > -1 ? v : null;
  }
  function saveLang(l) {
    var st = store();
    try { if (st) st.setItem(STORE_KEY, l); } catch (e) {}
    if (!window.name || /^osign-lang=/.test(window.name)) window.name = 'osign-lang=' + l;
  }
  function qa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function plain(s) { var d = document.createElement('div'); d.innerHTML = s; return d.textContent; }

  /* ---- ?lang=en / ?lang=es --------------------------------------- */
  var q = /[?&]lang=(es|en)(?:&|#|$)/i.exec(window.location.search);
  if (q) saveLang(q[1].toLowerCase());
  lang = readLang();

  /* ---- CSS (usa las variables del sitio, respeta modo oscuro) ----- */
  var css = [
    /* Oculta la página hasta traducirla: evita ver un destello en español */
    'html.i18n-pending{background:var(--bg,#1C1D1D)}',
    'html.i18n-pending body{visibility:hidden}',
    'html.lg-open{overflow:hidden}',

    /* Menú de idioma del encabezado */
    'header>nav{margin-left:auto}',
    '.lang{position:relative;margin-left:26px;font:400 .95rem var(--jost,sans-serif)}',
    '.lang button{appearance:none;-webkit-appearance:none;background:none;border:0;border-radius:0;color:var(--muted);font:inherit;cursor:pointer;transition:color .2s}',
    '.lang button:hover,.lang-b[aria-expanded="true"]{color:var(--ink)}',
    '.lang-b{display:flex;align-items:center;gap:7px;min-height:44px;padding:0 0 3px;letter-spacing:.06em}',
    '.lang-b::after{content:"";width:6px;height:6px;margin-top:-4px;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:rotate(45deg);transition:transform .2s}',
    '.lang-b[aria-expanded="true"]::after{margin-top:3px;transform:rotate(225deg)}',
    '.lang-m{position:absolute;right:0;top:100%;z-index:30;min-width:136px;padding:6px 0;background:var(--surface);border:1px solid var(--line)}',
    '.lang-m[hidden]{display:none}',
    '.lang-m button{display:block;width:100%;min-height:42px;padding:0 18px;text-align:left}',
    '.lang-m button[aria-current="true"]{color:var(--ink);font-weight:600}',
    '@media (max-width:820px){.lang{margin-left:auto;margin-right:20px}}',

    /* Pantalla de elección de idioma */
    '.lang-gate{position:fixed;inset:0;z-index:1000;background:#373838;color:#EFEFEB;display:flex;flex-direction:column;',
    'padding:max(28px,env(safe-area-inset-top,0px)) clamp(20px,5vw,64px) max(28px,env(safe-area-inset-bottom,0px));',
    'overflow:auto;font:400 18px/1.5 var(--jost,sans-serif);animation:lgIn .35s ease both}',
    '.lang-gate.lg-out{opacity:0;transition:opacity .22s ease;pointer-events:none}',
    '.lang-gate .lg-wm{font-size:clamp(1.8rem,4vw,2.6rem);color:#EFEFEB;align-self:flex-start}',
    '.lang-gate .lg-wm .o>span{color:#A3B359}',
    '.lang-gate .lg-in{margin:auto 0;padding:clamp(28px,6vw,72px) 0;width:100%;max-width:1100px}',
    '.lang-gate .lg-rule{display:block;width:52px;height:4px;background:#A3B359;margin-bottom:28px}',
    '.lang-gate .lg-q{margin:0 0 clamp(28px,5vw,52px);font:600 clamp(1.9rem,5vw,3.6rem)/1.08 var(--jost,sans-serif);letter-spacing:-.02em}',
    '.lang-gate .lg-q span{display:block;margin-top:14px;font-weight:300;font-size:clamp(1.05rem,2vw,1.5rem);letter-spacing:0;opacity:.7}',
    '.lang-gate .lg-btns{display:grid;grid-template-columns:1fr 1fr;gap:clamp(14px,2vw,24px)}',
    '.lang-gate button{appearance:none;-webkit-appearance:none;display:flex;flex-direction:column;align-items:flex-start;gap:8px;',
    'text-align:left;background:transparent;color:#EFEFEB;border:2px solid #EFEFEB;border-radius:0;cursor:pointer;',
    'padding:clamp(22px,3.4vw,38px);font:inherit;transition:background .2s,color .2s,border-color .2s}',
    '.lang-gate button b{font:700 clamp(1.5rem,3.6vw,2.6rem)/1 var(--jost,sans-serif);text-transform:uppercase;letter-spacing:.06em}',
    '.lang-gate button small{font-size:1rem;opacity:.75}',
    '.lang-gate button:hover,.lang-gate button:focus-visible{background:#A3B359;border-color:#A3B359;color:#1C1D1D}',
    '.lang-gate button:hover small,.lang-gate button:focus-visible small{opacity:.9}',
    '.lang-gate button:focus-visible{outline:3px solid #EFEFEB;outline-offset:3px}',
    '@media (max-width:620px){.lang-gate .lg-btns{grid-template-columns:1fr}.lang-gate{font-size:17px}}',
    '@keyframes lgIn{from{opacity:0}to{opacity:1}}',
    '@media (prefers-reduced-motion:reduce){.lang-gate{animation:none}.lang-gate.lg-out{transition:none}.lang-gate button{transition:none}}'
  ].join('');

  var st = document.createElement('style');
  st.setAttribute('data-i18n-css', '');
  st.textContent = css;
  document.head.appendChild(st);

  if (lang !== 'es') html.classList.add('i18n-pending');
  // Seguro: pase lo que pase, la página nunca se queda oculta
  window.setTimeout(function () { html.classList.remove('i18n-pending'); }, 4000);

  /* ---- Motor de traducción --------------------------------------- */
  function cacheOriginals() {
    qa('[data-i18n]').forEach(function (el) {
      if (el._es === undefined) el._es = el.innerHTML.trim();
    });
    qa('[data-i18n-attr]').forEach(function (el) {
      if (el._esAttr) return;
      el._esAttr = {};
      el.getAttribute('data-i18n-attr').split(',').forEach(function (a) {
        a = a.trim();
        if (a && el.hasAttribute(a)) el._esAttr[a] = el.getAttribute(a);
      });
    });
    var md = document.querySelector('meta[name="description"]');
    originals.title = document.title;
    originals.desc = md ? md.getAttribute('content') : null;
  }

  function apply(l) {
    html.lang = l;
    var en = l === 'en';
    qa('[data-i18n]').forEach(function (el) {
      var es = el._es;
      el.innerHTML = (en && EN[es] != null) ? EN[es] : es;
    });
    qa('[data-i18n-attr]').forEach(function (el) {
      Object.keys(el._esAttr || {}).forEach(function (a) {
        var es = el._esAttr[a];
        el.setAttribute(a, (en && EN[es] != null) ? plain(EN[es]) : es);
      });
    });
    if (originals.title != null) {
      document.title = (en && EN[originals.title] != null) ? plain(EN[originals.title]) : originals.title;
    }
    var md = document.querySelector('meta[name="description"]');
    if (md && originals.desc != null) {
      md.setAttribute('content', (en && EN[originals.desc] != null) ? plain(EN[originals.desc]) : originals.desc);
    }
    qa('.lang-b').forEach(function (b) {
      b.textContent = l.toUpperCase();
      b.setAttribute('aria-label', en ? 'Language: English' : 'Idioma: español');
    });
    qa('.lang-m button').forEach(function (b) {
      if (b.getAttribute('data-set-lang') === l) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
  }

  function setLang(l) {
    lang = l;
    saveLang(l);
    apply(l);
  }

  /* ---- Menú de idioma en el encabezado --------------------------- */
  function buildMenu() {
    var header = document.querySelector('header');
    if (!header || header.querySelector('.lang')) return;
    var box = document.createElement('div');
    box.className = 'lang';
    box.innerHTML =
      '<button type="button" class="lang-b" aria-expanded="false" aria-controls="lang-m">ES</button>' +
      '<div class="lang-m" id="lang-m" hidden>' +
        '<button type="button" data-set-lang="es" lang="es">Español</button>' +
        '<button type="button" data-set-lang="en" lang="en">English</button>' +
      '</div>';
    var mm = header.querySelector('details.mm');
    header.insertBefore(box, mm || null);
    var btn = box.querySelector('.lang-b'), menu = box.querySelector('.lang-m');
    function toggle(open) {
      menu.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open && mm) mm.removeAttribute('open');
    }
    btn.addEventListener('click', function () { toggle(menu.hidden); });
    qa('button', menu).forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-set-lang')); toggle(false); btn.focus({ preventScroll: true }); });
    });
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) toggle(false); });
    box.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { toggle(false); btn.focus(); } });
    box.addEventListener('focusout', function (e) { if (e.relatedTarget && !box.contains(e.relatedTarget)) toggle(false); });
  }

  /* ---- Pantalla de elección de idioma ---------------------------- */
  function fitWordmark(root) {
    qa('.wm .o', root).forEach(function (o) {
      var s = o.firstElementChild, fs = parseFloat(getComputedStyle(o).fontSize);
      if (s && fs) o.style.width = (s.offsetWidth / fs * 0.9) + 'em';
    });
  }

  function openGate() {
    var g = document.createElement('div');
    g.className = 'lang-gate';
    g.setAttribute('role', 'dialog');
    g.setAttribute('aria-modal', 'true');
    g.setAttribute('aria-labelledby', 'lg-q');
    g.innerHTML =
      '<span class="wm lg-wm" role="img" aria-label="OSIGN"><span class="o"><span>O</span></span>SIGN</span>' +
      '<div class="lg-in">' +
        '<span class="lg-rule"></span>' +
        '<p class="lg-q" id="lg-q" lang="es">¿En qué idioma quieres ver el portafolio?' +
        '<span lang="en">Which language would you like to view the portfolio in?</span></p>' +
        '<div class="lg-btns">' +
          '<button type="button" data-set-lang="es" lang="es"><b>Español</b><small>Ver el portafolio en español</small></button>' +
          '<button type="button" data-set-lang="en" lang="en"><b>English</b><small>View the portfolio in English</small></button>' +
        '</div>' +
      '</div>';

    var blocked = [];
    qa('body > *').forEach(function (c) {
      if (c.tagName !== 'SCRIPT' && c.tagName !== 'NOSCRIPT') { c.setAttribute('inert', ''); blocked.push(c); }
    });
    document.body.appendChild(g);
    html.classList.add('lg-open');
    fitWordmark(g);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fitWordmark(g); });
    window.addEventListener('load', function () { fitWordmark(g); });

    var btns = qa('button', g);
    function choose(l, fromKeyboard) {
      setLang(l);
      blocked.forEach(function (c) { c.removeAttribute('inert'); });
      html.classList.remove('lg-open');
      g.classList.add('lg-out');
      window.setTimeout(function () { if (g.parentNode) g.parentNode.removeChild(g); }, 240);
      // Solo con teclado se mueve el foco (con mouse/dedo se vería un recuadro innecesario)
      var home = document.querySelector('header .wm');
      if (fromKeyboard && home) home.focus({ preventScroll: true });
      else if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function (ev) { choose(b.getAttribute('data-set-lang'), ev.detail === 0); });
    });
    g.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var first = btns[0], last = btns[btns.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    // Sugiere el idioma del navegador (teclado: Enter confirma)
    var pref = ((navigator.language || 'es').slice(0, 2).toLowerCase() === 'en') ? 1 : 0;
    html.classList.remove('i18n-pending'); // un elemento oculto no puede recibir foco
    btns[pref].focus({ preventScroll: true });
  }

  /* ---- Arranque --------------------------------------------------- */
  function init() {
    try {
      buildMenu();
      cacheOriginals();
      if (lang) {
        apply(lang);
      } else {
        apply('es');
        openGate();
      }
    } finally {
      html.classList.remove('i18n-pending');
    }
  }

  window.addEventListener('storage', function (e) {
    if (e.key === STORE_KEY && LANGS.indexOf(e.newValue) > -1 && e.newValue !== lang) { lang = e.newValue; apply(lang); }
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
