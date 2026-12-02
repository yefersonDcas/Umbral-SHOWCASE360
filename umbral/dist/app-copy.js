const artworkVisuals = [
  { id:'orbita', room:0, title:{es:'Órbita',en:'Orbit'}, alt:{es:'Un círculo terracota atravesado por una órbita oscura sobre un fondo marfil.',en:'A terracotta circle crossed by a dark orbit on an ivory background.'}, detailImage:'./media/showcase360-logo.jpg', detailKind:'logo', detailAlt:{es:'Logo de SHOWCASE360 con una cámara de 360 grados y el nombre de la marca.',en:'SHOWCASE360 logo with a 360-degree camera and the brand name.'} },
  { id:'silencio', room:1, title:{es:'Silencio',en:'Silence'}, alt:{es:'Planos escultóricos en azul profundo y marfil, separados por un espacio de luz.',en:'Sculptural planes in deep blue and ivory, separated by a space of light.'} },
  { id:'pliegue', room:0, title:{es:'Pliegue',en:'Fold'}, alt:{es:'Formas curvas en verde oliva que se doblan como una tela sobre un fondo cálido.',en:'Olive-green curves folding like fabric against a warm background.'} },
  { id:'eco', room:2, title:{es:'Eco',en:'Echo'}, alt:{es:'Arcos concéntricos en tonos terracota y arena que se expanden desde un punto común.',en:'Concentric arches in terracotta and sand tones expanding from a shared centre.'}, detailImage:'./media/showcase360-poster.png', detailKind:'poster', detailAlt:{es:'Póster de SHOWCASE360: Your vision in 360°, con fotografía de 360 grados, recorridos virtuales y contenido inmersivo.',en:'SHOWCASE360 poster: Your vision in 360°, featuring 360-degree photography, virtual tours and immersive content.'} },
  { id:'horizonte', room:1, title:{es:'Horizonte',en:'Horizon'}, alt:{es:'Campos horizontales de color arena, oliva y azul grisáceo bajo un sol tenue.',en:'Horizontal fields of sand, olive and grey-blue beneath a muted sun.'} },
  { id:'encuentro', room:2, title:{es:'Encuentro',en:'Encounter'}, alt:{es:'Dos figuras geométricas de tonos oscuros y tierra que se superponen en el centro.',en:'Two geometric figures in dark and earthy tones overlapping in the centre.'} },
];

// Business sections are linked to each artwork's stable ID in both languages.
const information = {
  en: {
    orbita: {
      title:'Company Overview',
      fields:[
        {label:'Type of Business (product/service)',value:'Service'},
        {label:'Main Idea or Mission',value:'create an immersive web site show'},
        {label:'Vision',value:'To provide our services to individuals and businesses, helping them improve customer engagement through immersive experiences.'},
        {label:'Values',value:'Offer the best services to our customers, exceeding expectations through cutting-edge technology and personalized solutions.'},
      ],
    },
    pliegue: {
      title:'Target Market',
      fields:[
        {label:'Who is your target customer?',value:'Business and individual customer'},
        {label:'What are their needs or problems?',value:'Show business spaces, location, public space, and private space.'},
        {label:'How will your product/service solve them?',value:'InmersiveGo solves the challenge businesses face when they need to showcase a space, product, or concept to customers before it physically exists or when in-person visits are difficult. Through immersive augmented reality experiences, clients can visualize environments, explore products interactively, and make informed decisions with greater confidence.'},
      ],
    },
    silencio: {
      title:'Product / Service Description',
      fields:[
        {label:'Name of Product/Service',value:'Showcase360'},
        {label:'Key Features',value:'Allow customers to explore spaces from any device with a fully immersive 360° experience'},
        {label:'Unique Selling Point (USP)',value:'Transform any space into an immersive, interactive 360° experience that customers can explore from anywhere, helping businesses showcase, sell, and engage more effectively.'},
      ],
    },
    horizonte: {
      title:'Marketing and Promotion',
      fields:[
        {label:'How will you promote your company?',value:'Voice to voice, instagram. Facebook, youtube promotion'},
        {label:'Where will you advertise (online, posters, social media, etc.)?',value:'Online; social media.'},
      ],
    },
    encuentro: {
      title:'Financial Information',
      fields:[
        {label:'Estimated Initial Cost',value:'2.000.000 COP'},
        {label:'Expected Price of Product/Service',value:'1.500.000 COP'},
        {label:'Profit Expectation',value:'4.000.000 COP'},
      ],
    },
    eco: {
      title:'Future Goals',
      fields:[
        {label:'What are your company’s goals for the future?',value:'What we expect in the future with this service is to help boost online sales for everyone. Whit this model we can showcase everything from house interiors to product models or even food items, this helping any type of business'},
        {label:'How will you expand or improve?',value:'In the future, we plan to expand by reaching more types of businesses and improving our technology to create more realistic and interactive 3D models. We will improve rendering quality, add create a user-friendly platform so any person can easily upload and showcase their products or spaces to increase their online sales.'},
      ],
    },
  },
  es: {
    orbita: {
      title:'Descripción de la empresa',
      fields:[
        {label:'Tipo de negocio (producto/servicio)',value:'Servicio'},
        {label:'Idea principal o misión',value:'Crear una muestra de sitio web inmersivo.'},
        {label:'Visión',value:'Ofrecer nuestros servicios a personas y empresas, ayudándoles a mejorar la interacción con sus clientes mediante experiencias inmersivas.'},
        {label:'Valores',value:'Ofrecer los mejores servicios a nuestros clientes, superando sus expectativas mediante tecnología de vanguardia y soluciones personalizadas.'},
      ],
    },
    pliegue: {
      title:'Mercado objetivo',
      fields:[
        {label:'¿Quién es tu cliente objetivo?',value:'Empresas y clientes particulares.'},
        {label:'¿Cuáles son sus necesidades o problemas?',value:'Mostrar espacios comerciales, ubicaciones, espacios públicos y espacios privados.'},
        {label:'¿Cómo los resolverá tu producto o servicio?',value:'InmersiveGo resuelve el desafío de las empresas que necesitan mostrar un espacio, producto o concepto a sus clientes antes de que exista físicamente o cuando las visitas presenciales son difíciles. Mediante experiencias inmersivas de realidad aumentada, los clientes pueden visualizar entornos, explorar productos de forma interactiva y tomar decisiones informadas con mayor confianza.'},
      ],
    },
    silencio: {
      title:'Descripción del producto o servicio',
      fields:[
        {label:'Nombre del producto o servicio',value:'Showcase360'},
        {label:'Características principales',value:'Permitir que los clientes exploren espacios desde cualquier dispositivo con una experiencia de 360° totalmente inmersiva.'},
        {label:'Propuesta única de valor (USP)',value:'Transformar cualquier espacio en una experiencia de 360° inmersiva e interactiva que los clientes puedan explorar desde cualquier lugar, ayudando a las empresas a mostrar, vender y conectar de forma más efectiva.'},
      ],
    },
    horizonte: {
      title:'Marketing y promoción',
      fields:[
        {label:'¿Cómo promocionarás tu empresa?',value:'Voz a voz y promoción en Instagram, Facebook y YouTube.'},
        {label:'¿Dónde te anunciarás (internet, carteles, redes sociales, etc.)?',value:'En internet y en redes sociales.'},
      ],
    },
    encuentro: {
      title:'Información financiera',
      fields:[
        {label:'Costo inicial estimado',value:'2.000.000 COP'},
        {label:'Precio esperado del producto o servicio',value:'1.500.000 COP'},
        {label:'Expectativa de ganancias',value:'4.000.000 COP'},
      ],
    },
    eco: {
      title:'Objetivos futuros',
      fields:[
        {label:'¿Cuáles son los objetivos futuros de tu empresa?',value:'Lo que esperamos lograr con este servicio es ayudar a impulsar las ventas en línea de todos. Con este modelo podemos mostrar desde interiores de casas hasta modelos de productos e incluso alimentos, ayudando así a cualquier tipo de negocio.'},
        {label:'¿Cómo ampliarás o mejorarás el servicio?',value:'En el futuro, planeamos expandirnos para llegar a más tipos de negocios y mejorar nuestra tecnología para crear modelos 3D más realistas e interactivos. Mejoraremos la calidad del renderizado y crearemos una plataforma fácil de usar para que cualquier persona pueda subir y mostrar sus productos o espacios con facilidad y aumentar sus ventas en línea.'},
      ],
    },
  },
};

function localizedArtworks(language) {
  return artworkVisuals.map(art=>({id:art.id,room:art.room,title:art.title[language],alt:art.alt[language],information:information[language][art.id],detailImage:art.detailImage,detailKind:art.detailKind,detailAlt:art.detailAlt?.[language]}));
}

export const spanish = {
  roomNames:['La forma','El silencio','El encuentro'],
  roomDescriptions:['El principio de todas las cosas.','Un espacio para bajar el ritmo.','Todo cambia cuando te acercas.'],
  artworks:localizedArtworks('es'),
};

export const english = {
  roomNames:['Form','Silence','Encounter'],
  roomDescriptions:['The beginning of all things.','A space to slow down.','Everything changes when you come closer.'],
  artworks:localizedArtworks('en'),
};

export const messages = {
  es: {
    discover:'Abrir {section}, obra {title}', collection:'Colección SHOWCASE360', room:'SALA',
    pauseTour:'Pausar visita', guidedTour:'Visita guiada',
    preparing:'El museo se está preparando. Un momento…',
    soundOn:'Sonido on', soundOff:'Sonido off', soundEnable:'Activar sonido ambiente', soundDisable:'Desactivar sonido ambiente',
    audioUnavailable:'El sonido ambiente no está disponible en este navegador.',
    simplified:'Vista simplificada activa. Puedes seguir explorando las salas y las obras.',
    collectionWaiting:'La colección te espera más abajo.',
    sceneUnavailable:'El recorrido 3D no está disponible. Explora las obras en La colección.',
  },
  en: {
    discover:'Open {section}, artwork {title}', collection:'SHOWCASE360 Collection', room:'ROOM',
    pauseTour:'Pause tour', guidedTour:'Guided tour',
    preparing:'The museum is getting ready. Just a moment…',
    soundOn:'Sound on', soundOff:'Sound off', soundEnable:'Enable ambient sound', soundDisable:'Disable ambient sound',
    audioUnavailable:'Ambient sound is not available in this browser.',
    simplified:'Simplified view is active. You can still explore the rooms and artworks.',
    collectionWaiting:'The collection is waiting further down.',
    sceneUnavailable:'The 3D tour is unavailable. Explore the artworks in The collection.',
  },
};
