/* ============================================
   Can Joan Empordà — Interactive bits
   ============================================ */

// ---------- Language ----------
const translations = {
  CA: {},
  ES: {
    "nav.inici": "Inicio",
    "nav.casa": "La Casa",
    "nav.entorn": "El entorno",
    "nav.ubicacio": "Ubicación",
    "nav.contacte": "Contacto",
    "nav.reserva": "Reserva",
    "nav.loft": "Can Joan Loft",
    "top.location": "Ordis · Alt Empordà · Catalunya",
    "top.coords": "42°15′N · 2°57′E",
    "book": "Reservar",
    "open.eyebrow": "Casa de pueblo · Ordis · Alt Empordà",
    "open.title": "Una casa de pueblo",
    "open.accent": "en el Alt Empordà.",
    "open.lede": "Tres plantas, piedra original y once plazas. Restaurada en 2021 conservando los elementos originales de la casa.",
    "open.cap": "El portalón · Carrer de la Mar",
    "casa.h": "La casa",
    "casa.lede": "Tres plantas, piedra original, cuatro habitaciones y una terraza. Once plazas.",
    "ordis.eyebrow": "El pueblo",
    "ordis.h": "Ordis, Alt Empordà.",
    "ordis.p1": "Ordis es un pueblo tranquilo del Alt Empordà, cerca de todo lo que hace especial esta comarca. A 25 minutos de la Costa Brava, a 45 de Cadaqués, a 20 de Besalú, a 35 de Girona. Un buen punto de partida para explorarlo todo sin prisa.",
    "entorn.eyebrow": "El entorno",
    "entorn.h": "Lo que hay alrededor, según el día.",
    "entorn.lede": "El Alt Empordà tiene mar, montaña, viñas y pueblos. No vamos a recomendarles lo obvio. Estas son las cosas que les diríamos si hubiesen venido a cenar.",
    "entorn.mar.label": "Si queréis mar",
    "entorn.mar.h": "Los tres sitios donde vamos nosotros",
    "entorn.bici.label": "Si queréis un día de bici o caminando",
    "entorn.bici.h": "Por los caminos rurales",
    "entorn.bici.1": "Vías Verdes — tramo de Olot",
    "entorn.bici.3": "El camino costero de Llançà",
    "entorn.menjar.label": "Si queréis comer bien",
    "entorn.menjar.h": "Dónde os enviaríamos",
    "entorn.menjar.2.where": "De tapas",
    "entorn.plou.label": "Si llueve",
    "entorn.plou.h": "Cosas para hacer sin mojarse",
    "entorn.plou.1": "Museo Dalí — Figueres",
    "entorn.plou.2": "Windoor Empuriabrava",
    "entorn.fam.label": "Si venís en familia",
    "entorn.fam.h": "Cosas que los niños tienen que ver",
    "entorn.fam.1.note": "Caminos llanos, flamencos si hay suerte. Ningún riesgo de perderse. Traed prismáticos.",
    "entorn.fam.2.note": "Vuelta en barca de pedales. Helado en la plaza. Nunca falla.",
    "entorn.fam.3": "Ruinas de Ampurias",
    "entorn.fam.3.note": "Contadle a los niños que aquí había griegos. Se quedan alucinados. Playa al lado para después.",
    "entorn.res.label": "Si queréis no hacer nada",
    "entorn.res.h": "Nuestras recomendaciones",
    "entorn.res.1": "Quedaos en la terraza",
    "entorn.res.2": "Una tumbona en la terraza",
    "entorn.res.3": "El Volei, a las siete",
    "entorn.res.where": "En Can Joan",
    "reviews.h": "Quien ha pasado por aquí",
    "reviews.nota": "9,3 sobre 10 · 31 opiniones en Booking.com",
    "reviews.p": "Las dejamos como nos las dejaron. Sin retocar.",
    "reserva.eyebrow": "Reserva",
    "reserva.h": "Pregúntennos cuándo querrían venir.",
    "reserva.p": "Contesta Carme, normalmente el mismo día. Si prefieren reservar directamente, también encontrarán Can Joan en Airbnb y Booking — aunque por aquí sale algo más económico.",
    "form.submit": "Enviar la consulta",
    "footer.tag": "Una casa de pueblo en el corazón del Alt Empordà. Once plazas.",
    "footer.credit": "Diseñado por",
    "footer.visita": "Visita",
    "footer.estada": "Estancia",
    "footer.tarifes": "Tarifas",
    "footer.reservar": "Reservar",
    "footer.contacte.h": "Contacto",
    "faq.h": "Preguntas frecuentes",
    "faq.1.q": "¿Se puede fumar dentro de la casa?",
    "faq.1.a": "No, dentro no. En la terraza sí.",
    "faq.2.q": "¿Hay piscina?",
    "faq.2.a": "En la casa no, pero la piscina municipal está a 6 o 7 minutos en coche. Es una casa de pueblo en el centro de Ordis, no una masía aislada. La playa está a 25 minutos, y Banyoles a 20 si queréis agua dulce.",
    "faq.3.q": "Tenemos un bebé. ¿Hay cuna?",
    "faq.3.a": "Sí, tenemos una cuna de viaje y una trona, sin coste adicional. Pedidlo cuando reservéis y os lo preparamos. Si venís con biberones, hay esterilizador.",
    "faq.4.q": "¿Aceptáis animales?",
    "faq.4.a": "En general no, pero consultadnos antes de reservar.",
    "faq.5.q": "¿Se puede organizar una fiesta o un evento?",
    "faq.5.a": "Cumpleaños, cenas de amigos, reuniones familiares: sin problema. No se puede poner música alta por la noche.",
    "faq.6.q": "¿Cuáles son los horarios de entrada y salida?",
    "faq.6.a": "Entrada a partir de las 16 h. Salida antes de las 11 h. Si llegáis antes o salís más tarde, normalmente podemos arreglarlo — depende de quién haya los días anteriores o posteriores. Preguntadnos.",
    "faq.7.q": "¿Hay lugar para aparcar?",
    "faq.7.a": "Sí. Hay sitio libre en la misma calle y en el aparcamiento de la iglesia, a dos minutos a pie. No hace falta reservar ni pagar nada.",
    "faq.8.q": "¿Y si queremos venir por trabajo (ir a una conferencia en Girona, por ejemplo)?",
    "faq.8.a": "Sin problema. Tenemos Wi-Fi de fibra en todas las plantas y mesas adecuadas para trabajar. Si venís solos entre semana fuera de temporada, podemos haceros un precio reducido — escribidnos.",
    "faq.9.q": "¿Cuántas personas caben?",
    "faq.9.a": "Hasta once. Son cuatro habitaciones —tres dobles y una de cinco camas— repartidas en tres plantas, con dos baños. Si sois menos, la casa se alquila igualmente entera: no la compartiréis con nadie.",
    "faq.10.q": "¿A qué distancia quedan la playa, Figueres y Girona?",
    "faq.10.a": "La playa está a unos 25 minutos en coche, Figueres a 12 km (un cuarto de hora) y Girona a menos de una hora. El aeropuerto de Girona queda a 40 minutos y la AP-7 a cinco, por la salida 4.",
    "faq.11.q": "¿Es una casa adecuada para venir con niños?",
    "faq.11.a": "Sí, y de hecho vienen muchas familias. Hay cuna y trona gratuitas, terraza y jardín, sala de juegos con ping-pong y un pueblo tranquilo, sin tráfico. Tened en cuenta que hay tres plantas y escaleras: con criaturas que acaban de empezar a andar, hay que estar encima.",
    "faq.12.q": "¿Caben más de once personas?",
    "faq.12.a": "En la casa, hasta once. Si alquiláis también Can Joan Loft, que está en la planta baja de la misma casa y tiene capacidad para cuatro, llegáis a quince.",
    "faq.13.q": "¿Hay estancia mínima?",
    "faq.13.a": "Sí, dos noches.",
    "faq.14.q": "¿El Loft tiene escaleras?",
    "faq.14.a": "No. El Loft está en la planta baja, junto a la puerta principal, y se entra sin ninguna escalera. La casa grande, en cambio, tiene tres plantas.",
    "ctp.form.q": "¿Qué queréis preguntarnos?",
    "ctp.fine": "No os añadiremos a ninguna lista. No os escribiremos si no nos escribís primero.",
    "ordis.btn": "Ver el entorno →",
    "ordis.cap": "Ordis · una calle del pueblo",
    "ess.eyebrow": "Esencial",
    "ess.h": "Un espacio único.",
    "ess.col1.h": "Piedra y bóveda",
    "ess.col1.p": "Muros, bóvedas catalanas y vigas originales del siglo XVII, conservados tal como estaban.",
    "ess.col2.h": "Tres plantas",
    "ess.col2.p": "Cocina equipada, sala, 3 habitaciones dobles y 1 habitación de 5 camas, y terraza.",
    "ess.col3.h": "Once plazas",
    "ess.col3.p": "Para grupos y familias. Una sala de estar y dos salas de juegos en la planta baja.",
    "ess.col4.h": "Bien situado",
    "ess.col4.p": "Entre la Costa Brava y los pueblos medievales. 15 min de Figueres, 25 de la costa, 45 de Cadaqués.",
    "cp.eyebrow": "La casa",
    "cp.h1": "La casa. Piedra, madera y tres plantas.",
    "cp.lede": "Casa de pueblo del siglo XVII rehabilitada en 2021. Se conservaron la piedra original, las bóvedas catalanas, las vigas y los suelos. 3 habitaciones dobles y 1 habitación de 5 camas, dos baños y terraza.",
    "cp.intro.micro": "La casa · desde 1847",
    "cp.intro.h": "Piedra, madera y tres plantas.",
    "cp.intro.p": "Una casa de pueblo del siglo XVII, rehabilitada con calma. Aprendimos a no tener prisa. Aprendimos a dejar cosas tal como estaban.",
    "cp.sala": "Sala de estar-comedor y cocina",
    "cp.hab1": "Habitación 1",
    "cp.hab2": "Habitación 2",
    "cp.hab3": "Habitación 3",
    "cp.hab3.tag": "con baño en suite",
    "cp.hab4": "Habitación 4",
    "cp.hab4.tag": "4 camas individuales + 1 supletorio",
    "cp.bany1": "Baño 1",
    "cp.bany2": "Baño 2",
    "cp.terrassa": "Terraza",
    "cp.baix": "Planta baja",
    "cp.exterior": "Exterior",
    "cp.exterior.tag": "el gran portalón",
    "cp.exterior.p": "La casa se abre a la Carrer de la Mar por un portalón de medio punto con la madera original y los clavos de forja. Es lo primero que se ve de Can Joan, y lo que menos ha cambiado en trescientos años.",
    "lp.eyebrow": "El entorno",
    "lp.h1": "El entorno. Un paisaje por descubrir.",
    "lp.lede": "Desde Ordis llegas en minutos a las calas de la Costa Brava, los pueblos medievales del interior y el Triángulo Dalí.",
    "up.eyebrow": "Ubicación · cómo llegar",
    "up.mapa.cap": "Los círculos marcan 10, 25 y 50 km desde el portalón",
    "up.h1": "Cómo llegar. Calle de la Mar, 5. Ordis.",
    "up.lede": "Can Joan Empordà está en el centro del pueblo de Ordis, en el Alt Empordà. Fácil de llegar en coche desde la autopista AP-7.",
    "up.micro": "Cómo llegar",
    "up.h2": "Una hora y media desde Barcelona.",
    "up.p": "Ordis está cerca de la AP-7 (salida 4, Figueres Nord). Una vez en el pueblo, la casa está en Carrer de la Mar, 5, en el centro.",
    "up.nearby": "Lo que hay cerca, sin hacer una lista.",
    "ctp.eyebrow": "Contacto",
    "ctp.h1": "Contacto. Reservad vuestra estancia.",
    "ctp.lede": "Escribidnos por correo o WhatsApp. Respondemos el mismo día.",
    "ctp.correu": "Correo",
    "ctp.tel": "Tel · WhatsApp",
    "ctp.adreca": "Dirección",
    "rp.eyebrow": "Reserva",
    "rp.h1": "¿Cuándo queréis venir?",
    "rp.lede": "Consultad disponibilidad, precios y condiciones. Podéis reservar directamente o a través de las principales plataformas.",
    "rp.tarifes": "Tarifas",
    "rp.h2": "Lo que cuesta, según cuándo vengáis.",
    "rp.prop": "Propietarios",
    "rp.prop.p": "Somos nosotros quienes os responderemos. Escribidnos directamente y os ayudamos con lo que haga falta.",
    "rp.baixa": "Temporada baja",
    "rp.nit": "/ noche",
    "rp.baixa.em": "Octubre, noviembre, diciembre, enero, febrero y marzo.",
    "rp.mitjana": "Temporada media",
    "rp.mitjana.em": "Abril, mayo, junio y septiembre.",
    "rp.alta": "Temporada alta",
    "rp.alta.em": "Julio.",
    "rp.agost": "Agosto",
    "rp.agost.em": "Mínimo 5 noches.",
    "rp.especials": "Fechas especiales",
    "rp.purissima": "Puente de la Inmaculada",
    "rp.purissima.em": "Del 6 al 8 de diciembre.",
    "rp.stjoan": "San Juan",
    "rp.stjoan.em": "Noche del 23 al 24 de junio.",
    "rp.nadal": "Navidad",
    "rp.nadal.em": "Mínimo 3 noches.",
    "rp.capdany": "Nochevieja",
    "rp.capdany.em": "Mínimo 3 noches.",
    "form.checkin": "Entrada",
    "form.checkout": "Salida",
    "form.adults": "Adultos",
    "form.kids": "Niños",
    "form.babies": "Bebés",
    "form.nom": "Nombre",
    "form.correu": "Correo",
    "form.tel": "Teléfono",
    "form.donn": "¿De dónde venís? (Opcional)",
    "form.msg": "¿Queréis decirnos algo más?",
    "form.ok": "Gracias. Os escribimos hoy mismo.",
    "nav.menu": "Menú",
    "nav.close": "Cerrar",
    "lp.cap": "Costa Brava · Cadaqués · Alt Empordà",
    "lp.costa.micro": "Costa",
    "lp.costa.h": "La costa.",
    "lp.costa.p": "La Costa Brava ofrece mucho más que las playas masificadas. A pocos kilómetros de Can Joan encontraréis calas vírgenes accesibles a pie, el Parque Natural del Cap de Creus y las aguas cristalinas del Alt Empordà.",
    "lp.costa.1.cap": "Cadaqués · 35 km",
    "lp.costa.1.sub": "Pueblo blanco sobre el mar.",
    "lp.costa.2.cap": "Cap de Creus · 40 km",
    "lp.costa.2.sub": "Parque natural con calas a pie.",
    "lp.costa.3.cap": "Empúries · 25 km",
    "lp.costa.3.sub": "Ruinas greco-romanas frente al mar.",
    "lp.costa.4.cap": "Portlligat · 38 km",
    "lp.costa.4.sub": "Casa-estudio de Salvador Dalí.",
    "lp.interior.micro": "Interior",
    "lp.interior.h": "El interior.",
    "lp.interior.p": "Besalú · 22 km. Peratallada · 35 km. Banyoles · 28 km. Pueblos medievales, viñas y paisaje rural.",
    "lp.interior.1.cap": "Besalú",
    "lp.interior.1.sub": "25 min — puente, judería, quesos",
    "lp.interior.2.cap": "Sant Pere de Rodes",
    "lp.interior.2.sub": "30 min — monasterio medieval, vistas al mar",
    "lp.interior.3.cap": "Peratallada · 35 km",
    "lp.interior.3.sub": "Pueblo medieval tallado en piedra.",
    "lp.interior.4.cap": "Banyoles · 20 km",
    "lp.interior.4.sub": "Lago natural, casco antiguo.",
    "lp.dali.micro": "Dalí",
    "lp.dali.h": "El Triángulo Dalí. Tres espacios, un genio.",
    "lp.dali.p": "El Alt Empordà es el escenario de la vida y la obra de Salvador Dalí. Los tres museos del Triángulo Dalí forman uno de los itinerarios artísticos más singulares de Europa.",
    "lp.dali.1.cap": "Teatro-Museo Dalí · Figueres",
    "lp.dali.1.sub": "12 km — el gran museo surrealista. Dalí lo concibió, diseñó y habitó. Está enterrado en la cripta.",
    "lp.dali.2.cap": "Casa Salvador Dalí · Portlligat",
    "lp.dali.2.sub": "39 km — la casa-estudio donde Dalí vivió y trabajó durante décadas. Vistas a la bahía de Cadaqués.",
    "lp.dali.3.cap": "Castillo Gala Dalí · Púbol",
    "lp.dali.3.sub": "45 km — el castillo medieval que Dalí regaló y decoró para su musa y esposa, Gala.",
    "lp.cta.h": "El Empordà es fácil de explorar desde Ordis.",
    "lp.cta.p": "A 15 minutos de Figueres, 25 de la costa y 40 del Cap de Creus.",
    "letter.h": "Una casa de pueblo, recuperada con cuidado.",
    "letter.p": "Can Joan es una casa del siglo XVII en el corazón de Ordis, rehabilitada en 2021 conservando la piedra, las vigas y los suelos originales. Tres plantas, 3 habitaciones dobles y 1 de 5 camas, y una terraza. Ideal para grupos y familias que quieren explorar el Alt Empordà.",
    "floor.distrib.h": "Distribución",
    "floor.distrib.p": "Tres plantas conectadas por una escalera interior. Cada planta tiene su propio espacio y ambiente.",
    "floor.baixa": "Planta baja",
    "floor.primera": "Primera planta",
    "floor.segona": "Segunda planta",
    "floor.baixa.h": "Entrada y dos salas de juegos.",
    "floor.baixa.p": "Dos salas de juegos: una con billar y otra con ping-pong.",
    "floor.primera.h": "Cocina, sala y tres habitaciones.",
    "floor.primera.p": "Cocina equipada con mesa grande. Tres habitaciones dobles, dos baños — uno en suite.",
    "floor.segona.h": "Habitación y terraza.",
    "floor.segona.p": "Habitación con cinco camas. La terraza está una planta más arriba, accesible por unas escaleras adicionales.",
    "floor.terrat": "Terrado",
    "floor.terrat.h": "Terraza con vistas al pueblo.",
    "floor.terrat.p": "Terraza exterior con barbacoa y zona de fuego.",
    "reviews.h": "Qué dicen nuestros huéspedes.",
    "up.bcn.p": "1 h 30 min en coche · AP-7 · salida 4",
    "up.bcn.alt": "O bien tren hasta Figueres + 15 min en coche",
    "up.gir.p": "40 min en coche · N-II norte",
    "up.gir.alt": "Alquiler de coche en el aeropuerto",
    "up.ave.p": "Figueres Vilafant · AVE 1 h desde Barcelona",
    "up.ave.alt": "15 min en coche hasta Ordis",
    "ctp.submit": "Enviar el mensaje",
    "cp.meta.any": "Rehabilitada",
    "cp.meta.sup": "Superficie",
    "cp.meta.places": "Plazas",
    "cal.free": "Libre",
    "cal.booked": "Reservado",
    "cal.yours": "Vuestra estada",
    "rp.step.label": "Preguntadnos disponibilidad",
    "rp.form.h": "Un formulario, como cualquier otro.",
    "rp.online.eyebrow": "Reserva en línea",
    "rp.online.h": "Comprueba disponibilidad y reserva ahora.",
    "loft.eyebrow": "Can Joan Loft",
    "loft.h": "El hermano pequeño.",
    "loft.p": "Un loft de diseño junto a Can Joan. El mismo carácter, la misma piedra del siglo XVII, la escala de uno o dos.",
    "loft.s1": "1 dormitorio",
    "loft.s2": "2–4 huéspedes",
    "loft.s3": "Piedra del s. XVII",
    "gp.eyebrow": "Guía del Empordà",
    "gp.h1": "Qué hacer en el Alt Empordà.",
    "gp.lede": "Las salidas que hacemos nosotros cuando tenemos el día libre, ordenadas por el tipo de día que os apetezca. Casi todo queda a menos de una hora de Ordis.",
    "gp.cap": "Cadaqués · Cap de Creus · a 35 km de Ordis",
    "gp.mar.micro": "Mar",
    "gp.mar.h": "Un día de mar.",
    "gp.mar.p": "La costa empieza a veinticinco minutos. Las playas de l’Escala son las de siempre y las más fáciles con niños; el Cap de Creus pide caminar un rato, y por eso se está tranquilo. La cala Tavallera y la playa del Borró hay que ganárselas a pie, y se gana.",
    "gp.pedra.micro": "Piedra",
    "gp.pedra.h": "Un día de pueblos.",
    "gp.pedra.p": "Calles empedradas, puentes y murallas, todos a media hora o menos. Besalú se hace en una mañana y se come bien; Peralada tiene pueblo, castillo y bodega en la misma vuelta. Girona merece el día entero.",
    "gp.dali.micro": "Dalí",
    "gp.dali.h": "El rastro de Dalí.",
    "gp.dali.p": "Tres casas de un mismo hombre, y las tres se pueden ver desde aquí. El museo de Figueres es lo más cercano de todos los planes de esta página: doce kilómetros. Comprad la entrada antes de ir.",
    "gp.muntanya.micro": "Montaña",
    "gp.muntanya.h": "Un día hacia arriba.",
    "gp.muntanya.p": "Cuando en la costa hay demasiada gente, nosotros tiramos tierra adentro. La Albera y la Muga para bañarse en pozas de agua fría, y la Garrotxa para caminar entre volcanes dormidos y hayedos.",
    "gp.refugi.micro": "Lluvia y niños",
    "gp.refugi.h": "Si llueve, o si venís con niños.",
    "gp.refugi.p": "Los días en que el Empordà se pone gris hay planes que no dependen del tiempo. Los aiguamolls se hacen en llano y con escondites para mirar pájaros; el Windoor es un túnel de viento bajo techo, y el estany de Banyoles se rodea entero en bicicleta.",
    "gp.rodes.micro": "A pie y en bici",
    "gp.rodes.h": "Saliendo de la misma casa.",
    "gp.rodes.p": "De los caminos de Ordis salen vueltas llanas entre campos, buenas para hacer antes de desayunar. Si queréis más, el Empordà está cosido de rutas señalizadas, y el camí de ronda se puede tomar a trozos.",
    "gp.taula.micro": "Mesa",
    "gp.taula.h": "Dónde comemos nosotros.",
    "gp.taula.p": "Ninguno de estos sitios es grande. Si queréis ir un sábado, llamad unos días antes.",
    "gp.taula.h3": "Para comer y cenar",
    "gp.compra.h3": "Para llenar la nevera",
    "gp.compra.nota": "En el mismo Ordis hay carnicería. Para la compra grande, Figueres está a un cuarto de hora.",
    "gp.end.h": "Esta es la guía que reciben los huéspedes.",
    "gp.end.p": "Quien se queda recibe la versión larga, con los horarios, los mapas y lo que usamos nosotros cada semana. La casa está en el centro de Ordis, tiene once plazas y se alquila entera.",
    "gp.end.cta": "Ver fechas y precios",
    "gp.end.alt": "O mirad la casa por dentro",
    "gp.w.carnisseria": "carnicería",
    "gp.w.celler": "pueblo, castillo y bodega",
    "gp.w.basilica": "basílica y pueblo medieval",
    "gp.w.btt": "rutas señalizadas",
    "gp.w.ronda": "por tramos",
    "nav.guia": "Guía",
    "loft.junts": "Se pueden alquilar las dos a la vez: hasta quince personas.",
    "press.eyebrow": "Han hablado de nosotros",
    "press.cita": "«Una casa de pueblo del siglo XVII, rehabilitada con mucho gusto y que conserva elementos originales.»",
    "press.font": "mama, què fem demà? · 2026 · artículo original en catalán",
    "press.cta": "Leer el artículo →",
    "loft.cta": "Descubrir el Loft →"
  },
  EN: {
    "nav.inici": "Home",
    "nav.casa": "The House",
    "nav.entorn": "Surroundings",
    "nav.ubicacio": "Location",
    "nav.contacte": "Contact",
    "nav.reserva": "Book",
    "nav.loft": "Can Joan Loft",
    "top.location": "Ordis · Alt Empordà · Catalonia",
    "top.coords": "42°15′N · 2°57′E",
    "book": "Book a stay",
    "open.eyebrow": "Village house · Ordis · Alt Empordà",
    "open.title": "A village house",
    "open.accent": "in the Alt Empordà.",
    "open.lede": "Three floors, original stone and eleven places. Restored in 2021, preserving the original elements of the house.",
    "open.cap": "The great door · Carrer de la Mar",
    "casa.h": "The house",
    "casa.lede": "Three floors, original stone, four bedrooms and a terrace. Eleven places.",
    "ordis.eyebrow": "The village",
    "ordis.h": "Ordis, Alt Empordà.",
    "ordis.p1": "Ordis is a quiet village in the Alt Empordà, close to everything that makes this area special. 25 minutes from the Costa Brava, 45 from Cadaqués, 20 from Besalú, 35 from Girona. A good base to explore it all without rushing.",
    "entorn.eyebrow": "Around here",
    "entorn.h": "What's nearby, depending on the day.",
    "entorn.lede": "The Alt Empordà has sea, mountains, vineyards and villages. We're not going to recommend the obvious. These are the things we'd tell you if you'd come over for dinner.",
    "entorn.mar.label": "If you want the sea",
    "entorn.mar.h": "The three places we go ourselves",
    "entorn.bici.label": "If you want a day walking or cycling",
    "entorn.bici.h": "Along the old paths",
    "entorn.bici.1": "Greenways — Olot stretch",
    "entorn.bici.3": "The coastal path of Llançà",
    "entorn.menjar.label": "If you want to eat well",
    "entorn.menjar.h": "Where we'd send you",
    "entorn.menjar.2.where": "Tapas bar",
    "entorn.plou.label": "If it rains",
    "entorn.plou.h": "Things to do without getting wet",
    "entorn.plou.1": "Dalí Museum — Figueres",
    "entorn.plou.2": "Windoor Empuriabrava",
    "entorn.fam.label": "If you come as a family",
    "entorn.fam.h": "Things the kids need to see",
    "entorn.fam.1.note": "Flat paths, flamingos if you're lucky. No risk of getting lost. Bring binoculars.",
    "entorn.fam.2.note": "Pedal boat ride. Ice cream in the square. Never fails.",
    "entorn.fam.3": "Empúries ruins",
    "entorn.fam.3.note": "Tell the kids there were Greeks here. They're blown away. Beach next to it for after.",
    "entorn.res.label": "If you want to do nothing",
    "entorn.res.h": "Our recommendations",
    "entorn.res.1": "Stay on the terrace",
    "entorn.res.2": "A sun lounger on the terrace",
    "entorn.res.3": "El Volei, at seven",
    "entorn.res.where": "At Can Joan",
    "reviews.h": "People who have been here",
    "reviews.nota": "9.3 out of 10 · 31 reviews on Booking.com",
    "reviews.p": "Left as they left them. Untouched.",
    "reserva.eyebrow": "Booking",
    "reserva.h": "Tell us when you'd like to come.",
    "reserva.p": "Carme replies, usually the same day. If you'd rather book directly, you'll also find Can Joan on Airbnb and Booking — though it comes out a little cheaper through us.",
    "form.submit": "Send enquiry",
    "footer.tag": "A village house in the heart of the Alt Empordà. Eleven places.",
    "footer.credit": "Designed by",
    "footer.visita": "Explore",
    "footer.estada": "Your stay",
    "footer.tarifes": "Rates",
    "footer.reservar": "Book",
    "footer.contacte.h": "Contact",
    "faq.h": "Things people always ask us",
    "faq.1.q": "Can you smoke inside?",
    "faq.1.a": "No, not inside. On the terrace yes.",
    "faq.2.q": "Is there a pool?",
    "faq.2.a": "Not at the house, but the municipal pool is a 6–7 minute drive away. It's a village house in the centre of Ordis, not an isolated farmhouse. The beach is 25 minutes away, and Banyoles 20 minutes if you want fresh water.",
    "faq.3.q": "We have a baby. Is there a cot?",
    "faq.3.a": "Yes, we have a travel cot and a highchair, free of charge. Ask when you book and we'll have it ready. If you come with bottles, there's a steriliser.",
    "faq.4.q": "Do you accept pets?",
    "faq.4.a": "Generally no, but ask us before booking.",
    "faq.5.q": "Can we host a party or an event?",
    "faq.5.a": "Birthdays, dinners with friends, family reunions: no problem. You cannot play loud music at night.",
    "faq.6.q": "What are the check-in and check-out times?",
    "faq.6.a": "Check-in from 16:00. Check-out before 11:00. If you arrive earlier or leave later, we can usually arrange it — it depends on who's there the days before or after. Just ask.",
    "faq.7.q": "Is there parking?",
    "faq.7.a": "Yes. There's free space on the street itself and at the church car park, two minutes on foot. No need to book or pay anything.",
    "faq.8.q": "What if we want to come for work (attending a conference in Girona, for instance)?",
    "faq.8.a": "No problem. We have fibre Wi-Fi on all floors and proper desks for working. If you're coming alone on weekdays outside peak season, we can offer a reduced rate — drop us a line.",
    "faq.9.q": "How many people does it sleep?",
    "faq.9.a": "Up to eleven. Four bedrooms — three doubles and one with five beds — across three floors, with two bathrooms. If there are fewer of you, you still get the whole house: you won't be sharing it with anyone.",
    "faq.10.q": "How far are the beach, Figueres and Girona?",
    "faq.10.a": "The beach is about 25 minutes by car, Figueres is 12 km away (a quarter of an hour) and Girona under an hour. Girona airport is 40 minutes, and the AP-7 motorway five, at junction 4.",
    "faq.11.q": "Is the house suitable for children?",
    "faq.11.a": "Yes, and plenty of families come. There's a free cot and high chair, a terrace and garden, a games room with table tennis, and a quiet village with no traffic. Do bear in mind there are three floors and stairs: with toddlers who have just started walking, you'll need to keep an eye out.",
    "faq.12.q": "Can more than eleven people stay?",
    "faq.12.a": "The house sleeps up to eleven. If you also rent Can Joan Loft, which is on the ground floor of the same house and sleeps four, you get to fifteen.",
    "faq.13.q": "Is there a minimum stay?",
    "faq.13.a": "Yes, two nights.",
    "faq.14.q": "Does the Loft have stairs?",
    "faq.14.a": "No. The Loft is on the ground floor, right beside the front door, with no stairs to get in. The main house, by contrast, has three floors.",
    "ctp.form.q": "What would you like to ask?",
    "ctp.fine": "We won't add you to any list. We won't write to you unless you write to us first.",
    "ordis.btn": "Explore surroundings →",
    "ordis.cap": "Ordis · a village street",
    "ess.eyebrow": "Essential",
    "ess.h": "A unique space.",
    "ess.col1.h": "Stone & vaulting",
    "ess.col1.p": "17th-century stone walls, Catalan vaulting and original beams, preserved as they were.",
    "ess.col2.h": "Three floors",
    "ess.col2.p": "Equipped kitchen, living room, 3 double bedrooms and 1 room with 5 beds, and terrace.",
    "ess.col3.h": "Sleeps eleven",
    "ess.col3.p": "For groups and families. One living room and two games rooms on the ground floor.",
    "ess.col4.h": "Well located",
    "ess.col4.p": "Between the Costa Brava and medieval villages. 15 min from Figueres, 25 from the coast, 45 from Cadaqués.",
    "cp.eyebrow": "The house",
    "cp.h1": "The house. Stone, wood and three floors.",
    "cp.lede": "17th-century village house restored in 2021. Original stone, Catalan vaulting, beams and floors preserved. 3 double bedrooms and 1 room with 5 beds, two bathrooms and terrace.",
    "cp.intro.micro": "The house · since 1847",
    "cp.intro.h": "Stone, wood and three floors.",
    "cp.intro.p": "A 17th-century village house, restored with care. We learned not to rush. We learned to leave things as they were.",
    "cp.sala": "Living-dining room and kitchen",
    "cp.hab1": "Bedroom 1",
    "cp.hab2": "Bedroom 2",
    "cp.hab3": "Bedroom 3",
    "cp.hab3.tag": "with en suite bathroom",
    "cp.hab4": "Bedroom 4",
    "cp.hab4.tag": "4 single beds + 1 extra",
    "cp.bany1": "Bathroom 1",
    "cp.bany2": "Bathroom 2",
    "cp.terrassa": "Terrace",
    "cp.baix": "Ground floor",
    "cp.exterior": "Outside",
    "cp.exterior.tag": "the great door",
    "cp.exterior.p": "The house opens onto Carrer de la Mar through a round-arched doorway with its original timber and hand-forged studs. It is the first thing you see of Can Joan, and the part that has changed least in three hundred years.",
    "lp.eyebrow": "Surroundings",
    "lp.h1": "Around here. A landscape to explore.",
    "lp.lede": "From Ordis you can reach the coves of the Costa Brava, medieval inland villages and the Dalí Triangle in minutes.",
    "up.eyebrow": "Location · how to get here",
    "up.mapa.cap": "The circles mark 10, 25 and 50 km from the front door",
    "up.h1": "How to get here. Carrer de la Mar, 5. Ordis.",
    "up.lede": "Can Joan Empordà is in the centre of the village of Ordis, in the Alt Empordà. Easy to reach by car from the AP-7 motorway.",
    "up.micro": "How to get here",
    "up.h2": "An hour and a half from Barcelona.",
    "up.p": "Ordis is close to the AP-7 motorway (exit 4, Figueres Nord). Once in the village, the house is at Carrer de la Mar, 5, in the centre.",
    "up.nearby": "What's nearby, without making a list.",
    "ctp.eyebrow": "Contact",
    "ctp.h1": "Contact. Book your stay.",
    "ctp.lede": "Write to us by email or WhatsApp. We reply the same day.",
    "ctp.correu": "Email",
    "ctp.tel": "Tel · WhatsApp",
    "ctp.adreca": "Address",
    "rp.eyebrow": "Booking",
    "rp.h1": "When would you like to come?",
    "rp.lede": "Check availability, prices and conditions. You can book directly or through the main platforms.",
    "rp.tarifes": "Rates",
    "rp.h2": "What it costs, depending on when you come.",
    "rp.prop": "Owners",
    "rp.prop.p": "You will be writing to us directly. Get in touch and we will help with whatever you need.",
    "rp.baixa": "Low season",
    "rp.nit": "/ night",
    "rp.baixa.em": "October, November, December, January, February and March.",
    "rp.mitjana": "Mid season",
    "rp.mitjana.em": "April, May, June and September.",
    "rp.alta": "High season",
    "rp.alta.em": "July.",
    "rp.agost": "August",
    "rp.agost.em": "Minimum 5 nights.",
    "rp.especials": "Special dates",
    "rp.purissima": "Immaculate Conception weekend",
    "rp.purissima.em": "6–8 December.",
    "rp.stjoan": "Saint John's Eve",
    "rp.stjoan.em": "Night of 23–24 June.",
    "rp.nadal": "Christmas",
    "rp.nadal.em": "Minimum 3 nights.",
    "rp.capdany": "New Year's Eve",
    "rp.capdany.em": "Minimum 3 nights.",
    "form.checkin": "Check-in",
    "form.checkout": "Check-out",
    "form.adults": "Adults",
    "form.kids": "Children",
    "form.babies": "Babies",
    "form.nom": "Name",
    "form.correu": "Email",
    "form.tel": "Phone",
    "form.donn": "Where are you coming from? (Optional)",
    "form.msg": "Anything else you'd like to tell us?",
    "form.ok": "Thank you. We'll write to you today.",
    "nav.menu": "Menu",
    "nav.close": "Close",
    "lp.cap": "Costa Brava · Cadaqués · Alt Empordà",
    "lp.costa.micro": "Coast",
    "lp.costa.h": "The coast.",
    "lp.costa.p": "The Costa Brava offers much more than crowded beaches. A few kilometres from Can Joan you'll find untouched coves accessible on foot, the Cap de Creus Natural Park and the crystal-clear waters of the Alt Empordà.",
    "lp.costa.1.cap": "Cadaqués · 35 km",
    "lp.costa.1.sub": "White village by the sea.",
    "lp.costa.2.cap": "Cap de Creus · 40 km",
    "lp.costa.2.sub": "Natural park with coves on foot.",
    "lp.costa.3.cap": "Empúries · 25 km",
    "lp.costa.3.sub": "Greco-Roman ruins facing the sea.",
    "lp.costa.4.cap": "Portlligat · 38 km",
    "lp.costa.4.sub": "Salvador Dalí's studio-home.",
    "lp.interior.micro": "Inland",
    "lp.interior.h": "The inland.",
    "lp.interior.p": "Besalú · 22 km. Peratallada · 35 km. Banyoles · 28 km. Medieval villages, vineyards and rural landscape.",
    "lp.interior.1.cap": "Besalú",
    "lp.interior.1.sub": "25 min — bridge, old Jewish quarter, cheeses",
    "lp.interior.2.cap": "Sant Pere de Rodes",
    "lp.interior.2.sub": "30 min — medieval monastery, sea views",
    "lp.interior.3.cap": "Peratallada · 35 km",
    "lp.interior.3.sub": "Medieval village carved in stone.",
    "lp.interior.4.cap": "Banyoles · 20 km",
    "lp.interior.4.sub": "Natural lake, old town.",
    "lp.dali.micro": "Dalí",
    "lp.dali.h": "The Dalí Triangle. Three spaces, one genius.",
    "lp.dali.p": "The Alt Empordà is the setting of Salvador Dalí's life and work. The three museums of the Dalí Triangle form one of Europe's most unique artistic itineraries.",
    "lp.dali.1.cap": "Dalí Theatre-Museum · Figueres",
    "lp.dali.1.sub": "12 km — the great surrealist museum. Dalí conceived, designed and inhabited it. He is buried in the crypt.",
    "lp.dali.2.cap": "Salvador Dalí House · Portlligat",
    "lp.dali.2.sub": "39 km — the studio-home where Dalí lived and worked for decades. Views over the bay of Cadaqués.",
    "lp.dali.3.cap": "Gala Dalí Castle · Púbol",
    "lp.dali.3.sub": "45 km — the medieval castle that Dalí gave and decorated for his muse and wife, Gala.",
    "lp.cta.h": "The Empordà is easy to explore from Ordis.",
    "lp.cta.p": "15 minutes from Figueres, 25 from the coast and 40 from Cap de Creus.",
    "letter.h": "A village house, carefully restored.",
    "letter.p": "Can Joan is a 17th-century house in the heart of Ordis, restored in 2021 keeping the original stone, beams and floors. Three floors, 3 double bedrooms and 1 with 5 beds, and a terrace. Ideal for groups and families wanting to explore the Alt Empordà.",
    "floor.distrib.h": "Layout",
    "floor.distrib.p": "Three floors connected by an internal staircase. Each floor has its own space and feel.",
    "floor.baixa": "Ground floor",
    "floor.primera": "First floor",
    "floor.segona": "Second floor",
    "floor.baixa.h": "Entrance and two games rooms.",
    "floor.baixa.p": "Two games rooms: one with a billiard table and one with ping-pong.",
    "floor.primera.h": "Kitchen, living room and three bedrooms.",
    "floor.primera.p": "Equipped kitchen with a large table. Three double bedrooms, two bathrooms — one en suite.",
    "floor.segona.h": "Bedroom and terrace.",
    "floor.segona.p": "Five-bed room. The terrace is one floor higher, accessible via a short additional staircase.",
    "floor.terrat": "Rooftop",
    "floor.terrat.h": "Terrace with views of the village.",
    "floor.terrat.p": "Outdoor terrace with barbecue and fire area.",
    "reviews.h": "What our guests say.",
    "up.bcn.p": "1 h 30 min by car · AP-7 · exit 4",
    "up.bcn.alt": "Or train to Figueres + 15 min by car",
    "up.gir.p": "40 min by car · N-II north",
    "up.gir.alt": "Car hire at the airport",
    "up.ave.p": "Figueres Vilafant · High-speed train 1 h from Barcelona",
    "up.ave.alt": "15 min by car to Ordis",
    "ctp.submit": "Send the message",
    "cp.meta.any": "Restored",
    "cp.meta.sup": "Floor area",
    "cp.meta.places": "Sleeps",
    "cal.free": "Free",
    "cal.booked": "Booked",
    "cal.yours": "Your stay",
    "rp.step.label": "Ask us about availability",
    "rp.form.h": "A form, like any other.",
    "rp.online.eyebrow": "Book online",
    "rp.online.h": "Check availability and book now.",
    "loft.eyebrow": "Can Joan Loft",
    "loft.h": "The little brother.",
    "loft.p": "A design loft next to Can Joan. Same character, same 17th-century stone, built for one or two.",
    "loft.s1": "1 bedroom",
    "loft.s2": "Sleeps 2–4",
    "loft.s3": "17th-century stone",
    "gp.eyebrow": "Empordà guide",
    "gp.h1": "What to do in the Alt Empordà.",
    "gp.lede": "The outings we make ourselves on a free day, sorted by the kind of day you feel like having. Nearly all of it is under an hour from Ordis.",
    "gp.cap": "Cadaqués · Cap de Creus · 35 km from Ordis",
    "gp.mar.micro": "Sea",
    "gp.mar.h": "A day by the sea.",
    "gp.mar.p": "The coast starts twenty-five minutes away. The beaches at l’Escala are the familiar ones and the easiest with children; Cap de Creus asks for a walk, which is why it stays quiet. Cala Tavallera and Platja del Borró have to be earned on foot, and they are worth it.",
    "gp.pedra.micro": "Stone",
    "gp.pedra.h": "A day of villages.",
    "gp.pedra.p": "Cobbled streets, bridges and walls, all half an hour away or less. Besalú takes a morning and feeds you well; Peralada has the village, the castle and the winery on one loop. Girona deserves the whole day.",
    "gp.dali.micro": "Dalí",
    "gp.dali.h": "On Dalí’s trail.",
    "gp.dali.p": "Three houses belonging to one man, and all three can be seen from here. The Figueres museum is the closest thing on this whole page: twelve kilometres. Buy the ticket before you go.",
    "gp.muntanya.micro": "Mountains",
    "gp.muntanya.h": "A day inland and up.",
    "gp.muntanya.p": "When the coast gets too crowded, we head inland instead. The Albera and the Muga for swimming in cold rock pools, and the Garrotxa for walking among sleeping volcanoes and beech woods.",
    "gp.refugi.micro": "Rain and children",
    "gp.refugi.h": "If it rains, or if you come with children.",
    "gp.refugi.p": "On the days the Empordà turns grey there are plans that do not depend on the weather. The marshes are flat walking with hides for watching birds; the Windoor is an indoor wind tunnel, and the lake at Banyoles can be ridden right round by bike.",
    "gp.rodes.micro": "On foot and by bike",
    "gp.rodes.h": "Straight from the door.",
    "gp.rodes.p": "The tracks around Ordis make flat loops through the fields, good before breakfast. If you want more, the Empordà is stitched with waymarked routes, and the coastal path can be taken in sections.",
    "gp.taula.micro": "Table",
    "gp.taula.h": "Where we eat.",
    "gp.taula.p": "None of these places is big. If you want a Saturday table, call a few days ahead.",
    "gp.taula.h3": "Lunch and dinner",
    "gp.compra.h3": "Filling the fridge",
    "gp.compra.nota": "There is a butcher in Ordis itself. For the big shop, Figueres is fifteen minutes away.",
    "gp.end.h": "This is the guide our guests receive.",
    "gp.end.p": "Anyone who stays gets the long version, with opening times, maps and the places we use ourselves every week. The house is in the middle of Ordis, sleeps eleven and is rented whole.",
    "gp.end.cta": "See dates and rates",
    "gp.end.alt": "Or look inside the house",
    "gp.w.carnisseria": "butcher",
    "gp.w.celler": "village, castle and winery",
    "gp.w.basilica": "basilica and medieval village",
    "gp.w.btt": "waymarked routes",
    "gp.w.ronda": "in sections",
    "nav.guia": "Guide",
    "loft.junts": "Both can be rented together: up to fifteen people.",
    "press.eyebrow": "In the press",
    "press.cita": "“A 17th-century village house, restored with real taste, that keeps its original features.”",
    "press.font": "mama, què fem demà? · 2026 · original article in Catalan",
    "press.cta": "Read the article →",
    "loft.cta": "Discover the Loft →"
  },
  FR: {
    "nav.inici": "Accueil",
    "nav.casa": "La Maison",
    "nav.entorn": "Les environs",
    "nav.ubicacio": "Situation",
    "nav.contacte": "Contact",
    "nav.reserva": "Réserver",
    "nav.loft": "Can Joan Loft",
    "top.location": "Ordis · Alt Empordà · Catalogne",
    "top.coords": "42°15′N · 2°57′E",
    "book": "Réserver",
    "open.eyebrow": "Maison de village · Ordis · Alt Empordà",
    "open.title": "Une maison de village",
    "open.accent": "en Alt Empordà.",
    "open.lede": "Trois étages, pierre originale et onze places. Restaurée en 2021 en conservant les éléments originaux de la maison.",
    "open.cap": "Le grand portail · Carrer de la Mar",
    "casa.h": "La maison",
    "casa.lede": "Trois étages, pierre originale, quatre chambres et une terrasse. Onze places.",
    "ordis.eyebrow": "Le village",
    "ordis.h": "Ordis, Alt Empordà.",
    "ordis.p1": "Ordis est un village tranquille de l'Alt Empordà, à portée de tout ce qui rend cette région spéciale. À 25 minutes de la Costa Brava, à 45 de Cadaqués, à 20 de Besalú, à 35 de Gérone. Un bon point de départ pour tout explorer sans se presser.",
    "entorn.eyebrow": "Autour",
    "entorn.h": "Ce qu'il y a autour, selon le jour.",
    "entorn.lede": "L'Alt Empordà, c'est de la mer, de la montagne, des vignes et des villages. Nous n'allons pas vous recommander l'évident. Voici ce qu'on vous dirait si vous étiez venus dîner.",
    "entorn.mar.label": "Si vous voulez la mer",
    "entorn.mar.h": "Les trois endroits où on va",
    "entorn.bici.label": "Si vous voulez une journée à vélo ou à pied",
    "entorn.bici.h": "Sur les anciens chemins",
    "entorn.bici.1": "Voie Verte — tronçon d'Olot",
    "entorn.bici.3": "Le sentier côtier de Llançà",
    "entorn.menjar.label": "Si vous voulez bien manger",
    "entorn.menjar.h": "Où on vous enverrait",
    "entorn.menjar.2.where": "Bar à tapas",
    "entorn.plou.label": "S'il pleut",
    "entorn.plou.h": "Des choses à faire sans se mouiller",
    "entorn.plou.1": "Musée Dalí — Figueres",
    "entorn.plou.2": "Windoor Empuriabrava",
    "entorn.fam.label": "Si vous venez en famille",
    "entorn.fam.h": "Des choses que les enfants doivent voir",
    "entorn.fam.1.note": "Chemins plats, flamants roses si vous avez de la chance. Aucun risque de se perdre. Prenez des jumelles.",
    "entorn.fam.2.note": "Tour en pédalo. Glace sur la place. Ça ne rate jamais.",
    "entorn.fam.3": "Ruines d'Empúries",
    "entorn.fam.3.note": "Dites aux enfants qu'il y avait des Grecs ici. Ils n'en reviennent pas. La plage juste à côté pour après.",
    "entorn.res.label": "Si vous ne voulez rien faire",
    "entorn.res.h": "Nos recommandations",
    "entorn.res.1": "Restez sur la terrasse",
    "entorn.res.2": "Un transat sur la terrasse",
    "entorn.res.3": "El Volei, à sept heures",
    "entorn.res.where": "À Can Joan",
    "reviews.h": "Ceux qui sont passés",
    "reviews.nota": "9,3 sur 10 · 31 avis sur Booking.com",
    "reviews.p": "Laissés tels qu'on nous les a laissés. Sans retouche.",
    "reserva.eyebrow": "Réservation",
    "reserva.h": "Dites-nous quand vous voulez venir.",
    "reserva.p": "Carme répond, en général le jour même. Si vous préférez réserver directement, vous trouverez aussi Can Joan sur Airbnb et Booking — c'est légèrement moins cher chez nous.",
    "form.submit": "Envoyer la demande",
    "footer.tag": "Une maison de village au cœur de l'Alt Empordà. Onze places.",
    "footer.credit": "Conçu par",
    "footer.visita": "Explorer",
    "footer.estada": "Séjour",
    "footer.tarifes": "Tarifs",
    "footer.reservar": "Réserver",
    "footer.contacte.h": "Contact",
    "faq.h": "Ce qu'on nous demande toujours",
    "faq.1.q": "Peut-on fumer à l'intérieur ?",
    "faq.1.a": "Non, pas à l'intérieur. Sur la terrasse oui.",
    "faq.2.q": "Y a-t-il une piscine ?",
    "faq.2.a": "Pas à la maison, mais la piscine municipale est à 6 ou 7 minutes en voiture. C'est une maison de village au centre d'Ordis, pas une ferme isolée. La plage est à 25 minutes, et Banyoles à 20 si vous voulez de l'eau douce.",
    "faq.3.q": "Nous avons un bébé. Y a-t-il un lit de bébé ?",
    "faq.3.a": "Oui, nous avons un lit de voyage et une chaise haute, gratuits. Demandez-le à la réservation et nous le préparerons. Si vous venez avec des biberons, il y a un stérilisateur.",
    "faq.4.q": "Acceptez-vous les animaux ?",
    "faq.4.a": "En général non, mais consultez-nous avant de réserver.",
    "faq.5.q": "Peut-on organiser une fête ou un événement ?",
    "faq.5.a": "Anniversaires, dîners entre amis, retrouvailles familiales : pas de problème. On ne peut pas mettre de la musique forte la nuit.",
    "faq.6.q": "Quels sont les horaires d'arrivée et de départ ?",
    "faq.6.a": "Arrivée à partir de 16 h. Départ avant 11 h. Si vous arrivez plus tôt ou partez plus tard, on peut généralement s'arranger — selon les réservations avant et après. Demandez-nous.",
    "faq.7.q": "Y a-t-il du stationnement ?",
    "faq.7.a": "Oui. Il y a de la place dans la rue et au parking de l'église, à deux minutes à pied. Pas besoin de réserver ni de payer quoi que ce soit.",
    "faq.8.q": "Et si on vient pour le travail (une conférence à Gérone, par exemple) ?",
    "faq.8.a": "Pas de problème. Nous avons la fibre Wi-Fi à tous les étages et des tables adaptées pour travailler. Si vous venez seuls en semaine hors saison, on peut vous faire un prix réduit — écrivez-nous.",
    "faq.9.q": "Combien de personnes peut-on être ?",
    "faq.9.a": "Jusqu'à onze. Quatre chambres — trois doubles et une de cinq lits — réparties sur trois étages, avec deux salles de bains. Si vous êtes moins nombreux, la maison se loue quand même entière : vous ne la partagerez avec personne.",
    "faq.10.q": "À quelle distance se trouvent la plage, Figueres et Gérone ?",
    "faq.10.a": "La plage est à environ 25 minutes en voiture, Figueres à 12 km (un quart d'heure) et Gérone à moins d'une heure. L'aéroport de Gérone est à 40 minutes et l'AP-7 à cinq, par la sortie 4.",
    "faq.11.q": "La maison convient-elle aux enfants ?",
    "faq.11.a": "Oui, et beaucoup de familles y viennent. Il y a un lit parapluie et une chaise haute gratuits, une terrasse et un jardin, une salle de jeux avec ping-pong et un village tranquille, sans circulation. Attention toutefois : trois étages et des escaliers — avec des tout-petits qui commencent à marcher, il faut rester vigilant.",
    "faq.12.q": "Peut-on être plus de onze ?",
    "faq.12.a": "La maison accueille jusqu’à onze personnes. Si vous louez aussi Can Joan Loft, qui se trouve au rez-de-chaussée de la même maison et accueille quatre personnes, vous arrivez à quinze.",
    "faq.13.q": "Y a-t-il une durée minimale de séjour ?",
    "faq.13.a": "Oui, deux nuits.",
    "faq.14.q": "Le Loft a-t-il des escaliers ?",
    "faq.14.a": "Non. Le Loft est au rez-de-chaussée, juste à côté de la porte principale, et on y entre sans aucun escalier. La grande maison, elle, compte trois étages.",
    "ctp.form.q": "Que voulez-vous nous demander ?",
    "ctp.fine": "Nous ne vous ajouterons à aucune liste. Nous ne vous écrirons pas si vous ne nous écrivez pas d'abord.",
    "ordis.btn": "Voir les environs →",
    "ordis.cap": "Ordis · une rue du village",
    "ess.eyebrow": "Essentiel",
    "ess.h": "Un espace unique.",
    "ess.col1.h": "Pierre et voûte",
    "ess.col1.p": "Murs, voûtes catalanes et poutres originales du XVIIe siècle, conservés tels quels.",
    "ess.col2.h": "Trois étages",
    "ess.col2.p": "Cuisine équipée, salon, 3 chambres doubles et 1 chambre de 5 lits, et terrasse.",
    "ess.col3.h": "Onze places",
    "ess.col3.p": "Pour groupes et familles. Un séjour et deux salles de jeux au rez-de-chaussée.",
    "ess.col4.h": "Bien situé",
    "ess.col4.p": "Entre la Costa Brava et les villages médiévaux. 15 min de Figueres, 25 de la côte, 45 de Cadaqués.",
    "cp.eyebrow": "La maison",
    "cp.h1": "La maison. Pierre, bois et trois étages.",
    "cp.lede": "Maison de village du XVIIe siècle restaurée en 2021. Pierre, voûtes catalanes, poutres et sols d'origine conservés. 3 chambres doubles et 1 chambre de 5 lits, deux salles de bain et terrasse.",
    "cp.intro.micro": "La maison · depuis 1847",
    "cp.intro.h": "Pierre, bois et trois étages.",
    "cp.intro.p": "Une maison de village du XVIIe siècle, restaurée avec soin. Nous avons appris à ne pas avoir de hâte. Nous avons appris à laisser les choses telles qu'elles étaient.",
    "cp.sala": "Salon-salle à manger et cuisine",
    "cp.hab1": "Chambre 1",
    "cp.hab2": "Chambre 2",
    "cp.hab3": "Chambre 3",
    "cp.hab3.tag": "avec salle de bain privative",
    "cp.hab4": "Chambre 4",
    "cp.hab4.tag": "4 lits simples + 1 supplémentaire",
    "cp.bany1": "Salle de bain 1",
    "cp.bany2": "Salle de bain 2",
    "cp.terrassa": "Terrasse",
    "cp.baix": "Rez-de-chaussée",
    "cp.exterior": "Extérieur",
    "cp.exterior.tag": "le grand portail",
    "cp.exterior.p": "La maison s'ouvre sur la Carrer de la Mar par un portail en plein cintre au bois d'origine et aux clous forgés. C'est la première chose que l'on voit de Can Joan, et celle qui a le moins changé en trois cents ans.",
    "lp.eyebrow": "Les environs",
    "lp.h1": "Les environs. Un paysage à découvrir.",
    "lp.lede": "Depuis Ordis, vous accédez en quelques minutes aux criques de la Costa Brava, aux villages médiévaux de l'intérieur et au Triangle Dalí.",
    "up.eyebrow": "Situation · comment venir",
    "up.mapa.cap": "Les cercles marquent 10, 25 et 50 km depuis le portail",
    "up.h1": "Comment venir. Carrer de la Mar, 5. Ordis.",
    "up.lede": "Can Joan Empordà se trouve au centre du village d'Ordis, dans l'Alt Empordà. Facile d'accès en voiture depuis l'autoroute AP-7.",
    "up.micro": "Comment venir",
    "up.h2": "Une heure et demie depuis Barcelone.",
    "up.p": "Ordis est proche de l'AP-7 (sortie 4, Figueres Nord). Une fois au village, la maison se trouve Carrer de la Mar, 5, au centre.",
    "up.nearby": "Ce qu'il y a à proximité, sans en faire une liste.",
    "ctp.eyebrow": "Contact",
    "ctp.h1": "Contact. Réservez votre séjour.",
    "ctp.lede": "Écrivez-nous par mail ou WhatsApp. Nous répondons le jour même.",
    "ctp.correu": "Courrier",
    "ctp.tel": "Tél · WhatsApp",
    "ctp.adreca": "Adresse",
    "rp.eyebrow": "Réservation",
    "rp.h1": "Quand souhaitez-vous venir ?",
    "rp.lede": "Consultez disponibilité, prix et conditions. Vous pouvez réserver directement ou via les principales plateformes.",
    "rp.tarifes": "Tarifs",
    "rp.h2": "Ce que ça coûte, selon la période.",
    "rp.prop": "Propriétaires",
    "rp.prop.p": "C'est nous qui vous répondrons. Écrivez-nous directement et nous vous aiderons pour tout ce qu'il faut.",
    "rp.baixa": "Basse saison",
    "rp.nit": "/ nuit",
    "rp.baixa.em": "Octobre, novembre, décembre, janvier, février et mars.",
    "rp.mitjana": "Moyenne saison",
    "rp.mitjana.em": "Avril, mai, juin et septembre.",
    "rp.alta": "Haute saison",
    "rp.alta.em": "Juillet.",
    "rp.agost": "Août",
    "rp.agost.em": "Minimum 5 nuits.",
    "rp.especials": "Dates spéciales",
    "rp.purissima": "Pont de l'Immaculée",
    "rp.purissima.em": "Du 6 au 8 décembre.",
    "rp.stjoan": "Saint-Jean",
    "rp.stjoan.em": "Nuit du 23 au 24 juin.",
    "rp.nadal": "Noël",
    "rp.nadal.em": "Minimum 3 nuits.",
    "rp.capdany": "Nouvel An",
    "rp.capdany.em": "Minimum 3 nuits.",
    "form.checkin": "Arrivée",
    "form.checkout": "Départ",
    "form.adults": "Adultes",
    "form.kids": "Enfants",
    "form.babies": "Bébés",
    "form.nom": "Nom",
    "form.correu": "Courrier",
    "form.tel": "Téléphone",
    "form.donn": "D'où venez-vous ? (Optionnel)",
    "form.msg": "Voulez-vous nous dire autre chose ?",
    "form.ok": "Merci. Nous vous écrivons aujourd'hui.",
    "nav.menu": "Menu",
    "nav.close": "Fermer",
    "lp.cap": "Costa Brava · Cadaqués · Alt Empordà",
    "lp.costa.micro": "Côte",
    "lp.costa.h": "La côte.",
    "lp.costa.p": "La Costa Brava offre bien plus que les plages bondées. À quelques kilomètres de Can Joan, vous trouverez des criques vierges accessibles à pied, le Parc Naturel du Cap de Creus et les eaux cristallines de l'Alt Empordà.",
    "lp.costa.1.cap": "Cadaqués · 35 km",
    "lp.costa.1.sub": "Village blanc sur la mer.",
    "lp.costa.2.cap": "Cap de Creus · 40 km",
    "lp.costa.2.sub": "Parc naturel avec criques à pied.",
    "lp.costa.3.cap": "Empúries · 25 km",
    "lp.costa.3.sub": "Ruines gréco-romaines face à la mer.",
    "lp.costa.4.cap": "Portlligat · 38 km",
    "lp.costa.4.sub": "Maison-atelier de Salvador Dalí.",
    "lp.interior.micro": "Intérieur",
    "lp.interior.h": "L'intérieur.",
    "lp.interior.p": "Besalú · 22 km. Peratallada · 35 km. Banyoles · 28 km. Villages médiévaux, vignes et paysage rural.",
    "lp.interior.1.cap": "Besalú",
    "lp.interior.1.sub": "25 min — pont, juiverie, fromages",
    "lp.interior.2.cap": "Sant Pere de Rodes",
    "lp.interior.2.sub": "30 min — monastère médiéval, vues sur la mer",
    "lp.interior.3.cap": "Peratallada · 35 km",
    "lp.interior.3.sub": "Village médiéval taillé dans la pierre.",
    "lp.interior.4.cap": "Banyoles · 20 km",
    "lp.interior.4.sub": "Lac naturel, vieille ville.",
    "lp.dali.micro": "Dalí",
    "lp.dali.h": "Le Triangle Dalí. Trois espaces, un génie.",
    "lp.dali.p": "L'Alt Empordà est le décor de la vie et de l'œuvre de Salvador Dalí. Les trois musées du Triangle Dalí forment l'un des itinéraires artistiques les plus singuliers d'Europe.",
    "lp.dali.1.cap": "Théâtre-Musée Dalí · Figueres",
    "lp.dali.1.sub": "12 km — le grand musée surréaliste. Dalí l'a conçu, conçu et habité. Il est enterré dans la crypte.",
    "lp.dali.2.cap": "Maison Salvador Dalí · Portlligat",
    "lp.dali.2.sub": "39 km — la maison-atelier où Dalí a vécu et travaillé pendant des décennies. Vues sur la baie de Cadaqués.",
    "lp.dali.3.cap": "Château Gala Dalí · Púbol",
    "lp.dali.3.sub": "45 km — le château médiéval que Dalí offrit et décora pour sa muse et épouse, Gala.",
    "lp.cta.h": "L'Empordà est facile à explorer depuis Ordis.",
    "lp.cta.p": "À 15 minutes de Figueres, 25 de la côte et 40 du Cap de Creus.",
    "letter.h": "Une maison de village, restaurée avec soin.",
    "letter.p": "Can Joan est une maison du XVIIe siècle au cœur d'Ordis, rénovée en 2021 en conservant la pierre, les poutres et les sols d'origine. Trois étages, 3 chambres doubles et 1 de 5 lits, et une terrasse. Idéale pour les groupes et familles qui veulent explorer l'Alt Empordà.",
    "floor.distrib.h": "Disposition",
    "floor.distrib.p": "Trois étages reliés par un escalier intérieur. Chaque étage a son propre espace et atmosphère.",
    "floor.baixa": "Rez-de-chaussée",
    "floor.primera": "Premier étage",
    "floor.segona": "Deuxième étage",
    "floor.baixa.h": "Entrée et deux salles de jeux.",
    "floor.baixa.p": "Deux salles de jeux : une avec billard et une avec ping-pong.",
    "floor.primera.h": "Cuisine, salon et trois chambres.",
    "floor.primera.p": "Cuisine équipée avec grande table. Trois chambres doubles, deux salles de bain — dont une en suite.",
    "floor.segona.h": "Chambre et terrasse.",
    "floor.segona.p": "Chambre de cinq lits. La terrasse est un niveau plus haut, accessible par quelques marches supplémentaires.",
    "floor.terrat": "Terrasse",
    "floor.terrat.h": "Terrasse avec vues sur le village.",
    "floor.terrat.p": "Terrasse extérieure avec barbecue et espace feu.",
    "reviews.h": "Ce que disent nos hôtes.",
    "up.bcn.p": "1 h 30 min en voiture · AP-7 · sortie 4",
    "up.bcn.alt": "Ou train jusqu'à Figueres + 15 min en voiture",
    "up.gir.p": "40 min en voiture · N-II nord",
    "up.gir.alt": "Location de voiture à l'aéroport",
    "up.ave.p": "Figueres Vilafant · TGV 1 h depuis Barcelone",
    "up.ave.alt": "15 min en voiture jusqu'à Ordis",
    "ctp.submit": "Envoyer le message",
    "cp.meta.any": "Restaurée",
    "cp.meta.sup": "Surface",
    "cp.meta.places": "Places",
    "cal.free": "Libre",
    "cal.booked": "Réservé",
    "cal.yours": "Votre séjour",
    "rp.step.label": "Demandez-nous la disponibilité",
    "rp.form.h": "Un formulaire, comme un autre.",
    "rp.online.eyebrow": "Réservation en ligne",
    "rp.online.h": "Vérifiez la disponibilité et réservez maintenant.",
    "loft.eyebrow": "Can Joan Loft",
    "loft.h": "Le petit frère.",
    "loft.p": "Un loft de caractère à côté de Can Joan. La même pierre du XVIIe siècle, l'échelle d'un ou deux.",
    "loft.s1": "1 chambre",
    "loft.s2": "2 à 4 personnes",
    "loft.s3": "Pierre du XVIIe siècle",
    "gp.eyebrow": "Guide de l’Empordà",
    "gp.h1": "Que faire dans l’Alt Empordà.",
    "gp.lede": "Les sorties que nous faisons nous-mêmes quand nous avons une journée libre, classées par type de journée. Presque tout se trouve à moins d’une heure d’Ordis.",
    "gp.cap": "Cadaqués · Cap de Creus · à 35 km d’Ordis",
    "gp.mar.micro": "Mer",
    "gp.mar.h": "Une journée en mer.",
    "gp.mar.p": "La côte commence à vingt-cinq minutes. Les plages de l’Escala sont les plus classiques et les plus faciles avec des enfants ; le Cap de Creus demande de marcher un peu, et c’est pour cela qu’on y est tranquille. La crique de Tavallera et la plage du Borró se méritent à pied, et elles le valent.",
    "gp.pedra.micro": "Pierre",
    "gp.pedra.h": "Une journée de villages.",
    "gp.pedra.p": "Rues pavées, ponts et remparts, tous à une demi-heure ou moins. Besalú se fait en une matinée et on y mange bien ; Peralada réunit le village, le château et le cellier dans la même boucle. Gérone mérite la journée entière.",
    "gp.dali.micro": "Dalí",
    "gp.dali.h": "Sur les traces de Dalí.",
    "gp.dali.p": "Trois maisons d’un même homme, et toutes trois se visitent depuis ici. Le musée de Figueres est le plus proche de tous les plans de cette page : douze kilomètres. Achetez le billet avant d’y aller.",
    "gp.muntanya.micro": "Montagne",
    "gp.muntanya.h": "Une journée vers les hauteurs.",
    "gp.muntanya.p": "Quand la côte est trop fréquentée, nous partons vers l’intérieur. L’Albera et la Muga pour se baigner dans des vasques d’eau froide, et la Garrotxa pour marcher parmi des volcans endormis et des hêtraies.",
    "gp.refugi.micro": "Pluie et enfants",
    "gp.refugi.h": "S’il pleut, ou si vous venez avec des enfants.",
    "gp.refugi.p": "Les jours où l’Empordà vire au gris, certains plans ne dépendent pas du temps. Les marais se parcourent à plat, avec des affûts pour observer les oiseaux ; le Windoor est une soufflerie couverte, et l’étang de Banyoles se contourne entièrement à vélo.",
    "gp.rodes.micro": "À pied et à vélo",
    "gp.rodes.h": "En partant de la maison.",
    "gp.rodes.p": "Les chemins d’Ordis forment des boucles plates à travers champs, parfaites avant le petit-déjeuner. Pour aller plus loin, l’Empordà est cousu d’itinéraires balisés, et le chemin de ronde se prend par tronçons.",
    "gp.taula.micro": "Table",
    "gp.taula.h": "Où nous mangeons.",
    "gp.taula.p": "Aucune de ces adresses n’est grande. Pour un samedi, appelez quelques jours à l’avance.",
    "gp.taula.h3": "Déjeuner et dîner",
    "gp.compra.h3": "Pour remplir le frigo",
    "gp.compra.nota": "Il y a une boucherie à Ordis même. Pour les grandes courses, Figueres est à un quart d’heure.",
    "gp.end.h": "C’est le guide que reçoivent nos hôtes.",
    "gp.end.p": "Ceux qui séjournent reçoivent la version longue, avec les horaires, les cartes et les adresses que nous utilisons chaque semaine. La maison est au centre d’Ordis, accueille onze personnes et se loue entière.",
    "gp.end.cta": "Voir dates et tarifs",
    "gp.end.alt": "Ou visitez la maison",
    "gp.w.carnisseria": "boucherie",
    "gp.w.celler": "village, château et cellier",
    "gp.w.basilica": "basilique et village médiéval",
    "gp.w.btt": "itinéraires balisés",
    "gp.w.ronda": "par tronçons",
    "nav.guia": "Guide",
    "loft.junts": "Les deux peuvent être louées ensemble : jusqu’à quinze personnes.",
    "press.eyebrow": "Ils ont parlé de nous",
    "press.cita": "« Une maison de village du XVIIe siècle, rénovée avec beaucoup de goût et qui conserve des éléments d’origine. »",
    "press.font": "mama, què fem demà? · 2026 · article original en catalan",
    "press.cta": "Lire l’article →",
    "loft.cta": "Découvrir le Loft →"
  }
};

const pageTitles = {
  CA: 'Can Joan Empordà — Casa de poble a Ordis, Alt Empordà',
  ES: 'Can Joan Empordà — Casa de pueblo en Ordis, Alt Empordà',
  EN: 'Can Joan Empordà — Village House in Ordis, Alt Empordà',
  FR: 'Can Joan Empordà — Maison de village à Ordis, Alt Empordà'
};
const pageDescriptions = {
  CA: 'Casa de poble del segle XVII rehabilitada a Ordis. 3 habitacions dobles i 1 de 5 llits, fins a 11 persones, terrassa i jardí.',
  ES: 'Casa de pueblo del siglo XVII rehabilitada en Ordis. 3 hab. dobles y 1 de 5 camas, hasta 11 personas, terraza y jardín.',
  EN: '17th-century village house restored in Ordis. 3 double bedrooms and 1 room with 5 beds, up to 11 guests, terrace and garden.',
  FR: "Maison de village du XVIIe siècle rénovée à Ordis. 3 chambres doubles et 1 de 5 lits, jusqu'à 11 personnes, terrasse et jardin."
};

/* Les pàgines es generen ja traduïdes amb generar-idiomes.py i cada idioma
   té la seva adreça (/es/, /en/, /fr/). Aquí no s'hi ha de tocar res: si ho
   féssim, qui hagués triat un idioma abans veuria /en/ en castellà. El
   commutador d'idioma ja són enllaços normals, no botons. */
const JA_TRADUIT = document.documentElement.hasAttribute('data-prerendered');

function applyLang(lang) {
  document.documentElement.lang = lang.toLowerCase();
  const dict = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (lang === 'CA') {
      const ca = el.getAttribute('data-ca');
      // innerHTML per restaurar el marcatge original (els <br> dels títols).
      // El valor només surt de la pàgina mateixa, no de cap entrada externa.
      if (ca !== null) el.innerHTML = ca;
    } else if (dict && dict[key]) {
      el.textContent = dict[key];
    }
  });
  document.querySelectorAll('.lang button').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });
  if (pageTitles[lang]) document.title = pageTitles[lang];
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && pageDescriptions[lang]) metaDesc.setAttribute('content', pageDescriptions[lang]);
  try { localStorage.setItem('cj_lang', lang); } catch(e){}
  sincronitzaUrl(lang);
  sincronitzaFaq(lang);
}

/* El FAQPage del <head> està escrit en català. Si algú (o un bot) mira la
   pàgina en anglès, les dades estructurades han de dir el mateix que es
   veu a la pantalla, així que les tornem a construir des del propi DOM
   ja traduït en comptes de mantenir quatre blocs JSON a mà. */
function sincronitzaFaq(lang) {
  const node = document.querySelector('script[type="application/ld+json"][data-faq], script[type="application/ld+json"]');
  if (!node || !/FAQPage/.test(node.textContent)) return;
  const items = [...document.querySelectorAll('.faqs details')].map(d => ({
    "@type": "Question",
    name: d.querySelector('summary').textContent.trim(),
    acceptedAnswer: { "@type": "Answer", text: d.querySelector('p').textContent.trim() }
  }));
  if (!items.length) return;
  node.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang.toLowerCase(),
    mainEntity: items
  }, null, 2);
}

/* L'hreflang del <head> declara una URL per idioma (?lang=ES...). Perquè
   aquesta declaració sigui certa i no només decorativa, la URL ha de canviar
   quan canvia l'idioma, i el canonical ha d'apuntar a la URL que s'està
   mirant. El català és la versió neta, sense paràmetre. */
function sincronitzaUrl(lang) {
  try {
    const u = new URL(location.href);
    if (lang === 'CA') u.searchParams.delete('lang');
    else u.searchParams.set('lang', lang);
    history.replaceState(null, '', u.pathname + u.search + u.hash);

    const net = u.origin + u.pathname + u.search;
    const can = document.querySelector('link[rel="canonical"]');
    if (can) can.href = net;
    const og = document.querySelector('meta[property="og:url"]');
    if (og) og.setAttribute('content', net);
  } catch(e){}
}

document.querySelectorAll('.lang button').forEach(b => {
  b.addEventListener('click', () => applyLang(b.dataset.lang));
});

// Pre-stash Catalan originals so we can switch back.
// Guardem innerHTML i no textContent: en títols com "Pedra,<br>fusta i<br>tres
// plantes." el <br> no aporta cap caràcter, i amb textContent el català tornava
// com a "Pedra,fusta itres plantes." i a més perdia els salts de línia.
if (!JA_TRADUIT) document.querySelectorAll('[data-i18n]').forEach(el => {
  if (!el.hasAttribute('data-ca')) {
    el.setAttribute('data-ca', el.innerHTML);
  }
});

if (!JA_TRADUIT) try {
  /* Prioritat: ?lang de la URL (és el que ha demanat qui hi arriba, i el que
     declara l'hreflang) i, si no n'hi ha, l'últim idioma triat en aquest
     navegador. */
  const demanat = new URLSearchParams(location.search).get('lang');
  const saved   = localStorage.getItem('cj_lang');
  const tria    = [demanat && demanat.toUpperCase(), saved].find(l => l && translations[l]);
  if (tria) applyLang(tria);
} catch(e){}

// ---------- Mobile drawer ----------
const drawer = document.querySelector('.drawer');
const menuToggle = document.querySelector('.menu-toggle');
const drawerClose = document.querySelector('.drawer-close');
if (menuToggle && drawer) {
  menuToggle.addEventListener('click', () => drawer.classList.add('open'));
}
if (drawerClose && drawer) {
  drawerClose.addEventListener('click', () => drawer.classList.remove('open'));
}
document.querySelectorAll('.drawer nav a').forEach(a => {
  a.addEventListener('click', () => drawer.classList.remove('open'));
});

// ---------- Reservation form: live pricing & validation ----------
const form = document.querySelector('.form');
if (form) {
  const ci = form.querySelector('[name=checkin]');
  const co = form.querySelector('[name=checkout]');
  const guests = form.querySelector('[name=guests]');
  const total = form.querySelector('.total');
  const nights = form.querySelector('.nights');
  const ok = form.querySelector('.ok');

  function pricePerNight(d) {
    const m = d.getMonth(); // 0-11
    // High season Jun-Sep, mid Apr-May/Oct, low Nov-Mar
    if (m >= 5 && m <= 8) return 480;
    if (m === 3 || m === 4 || m === 9) return 380;
    return 290;
  }

  function calc() {
    if (!ci.value || !co.value) {
      total.textContent = "—";
      nights.textContent = "Indica les dates";
      return;
    }
    const a = new Date(ci.value), b = new Date(co.value);
    const n = Math.round((b - a) / (1000*60*60*24));
    if (n <= 0) {
      total.textContent = "—";
      nights.textContent = "Dates no vàlides";
      return;
    }
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const d = new Date(a);
      d.setDate(a.getDate() + i);
      sum += pricePerNight(d);
    }
    total.textContent = sum.toLocaleString('ca-ES') + " €";
    nights.textContent = n + " " + (n === 1 ? "nit" : "nits");
  }
  [ci, co, guests].forEach(el => el && el.addEventListener('change', calc));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validació: el correu és obligatori
    const emailInput = form.querySelector('[name=email]');
    if (emailInput) {
      const val = emailInput.value.trim();
      const valid = val && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      emailInput.classList.toggle('error', !valid);
      let errMsg = emailInput.parentElement.querySelector('.error-msg');
      if (!valid) {
        if (!errMsg) {
          errMsg = document.createElement('span');
          errMsg.className = 'error-msg';
          errMsg.textContent = 'El correu és obligatori';
          emailInput.parentElement.appendChild(errMsg);
        }
        emailInput.focus();
        return;
      } else if (errMsg) {
        errMsg.remove();
      }
    }

    const btn = form.querySelector('.submit');
    btn.textContent = "Enviant...";
    btn.disabled = true;
    try {
      const res = await fetch('https://formspree.io/f/xykvkqnp', {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      if (res.ok) {
        ok.classList.add('visible');
        btn.textContent = "Enviat — gràcies";
        setTimeout(() => { ok.classList.remove('visible'); }, 8000);
      } else {
        btn.textContent = "Error — torneu-ho a intentar";
        btn.disabled = false;
      }
    } catch {
      btn.textContent = "Error — torneu-ho a intentar";
      btn.disabled = false;
    }
  });

  // Min date = today
  const today = new Date().toISOString().slice(0, 10);
  if (ci) ci.min = today;
  if (co) co.min = today;
}

// ---------- Lightbox ----------
(function () {
  const overlay = document.createElement('div');
  overlay.className = 'lb-overlay';
  overlay.innerHTML = '<div class="lb-inner"><button class="lb-close" aria-label="Tancar">&#x2715;</button><img id="lb-img" src="" alt=""></div>';
  document.body.appendChild(overlay);

  const lbImg = overlay.querySelector('#lb-img');

  function openLb(src, alt) {
    lbImg.src = src;
    lbImg.alt = alt || '';
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLb() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { lbImg.src = ''; }, 300);
  }

  overlay.querySelector('.lb-close').addEventListener('click', closeLb);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeLb(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLb(); });

  document.querySelectorAll('.room-img img').forEach(el => {
    el.addEventListener('click', () => openLb(el.src, el.alt));
  });
})();

// ---------- Floating book button (mobile only) ----------
const floatBook = document.querySelector('.float-book');
if (floatBook) {
  const header = document.querySelector('.header');
  const footer = document.querySelector('.footer');
  const syncFloatBook = () => {
    const headerBottom = header ? header.getBoundingClientRect().bottom : 0;
    // Amaguem el botó en arribar al peu de pàgina: si no, el botó fixat
    // a bottom:24px acaba tapant la línia de copyright/crèdit del footer.
    const footerVisible = footer ? footer.getBoundingClientRect().top < innerHeight : false;
    floatBook.classList.toggle('visible', headerBottom < 0 && !footerVisible);
  };
  window.addEventListener('scroll', syncFloatBook, { passive: true });
  window.addEventListener('resize', syncFloatBook, { passive: true });
  // estat inicial: si es recarrega enmig de la pàgina no hi ha cap event scroll
  syncFloatBook();
}
