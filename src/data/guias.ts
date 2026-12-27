// Páginas de aterrizaje por búsqueda (SEO). Los precios y paquetes salen de paquetes.ts / planes.ts:
// aquí no se escribe ningún monto. El inglés va en el mismo orden en `guiasEn`.
export interface Guia {
  slug: string;
  /** <title> y descripción de Google. */
  titulo: string;
  descripcion: string;
  h1: string;
  intro: string;
  puntos: string[];
  /** id de paquete a mostrar; 'todos' muestra la sección completa de precios. */
  paquete: string;
  /** slug de un proyecto de ejemplo. */
  ejemplo?: string;
  faq: { p: string; r: string }[];
}

export const guias: Guia[] = [
  {
    slug: 'carta-digital-qr',
    titulo: 'Carta digital con QR para restaurantes y cafeterías · KuroDev',
    descripcion:
      'Carta digital con código QR para tu restaurante o cafetería en Chile: la actualizas tú, pedidos por WhatsApp y página propia en Google. Borrador antes de cobrar.',
    h1: 'Carta digital con QR para tu restaurante o cafetería',
    intro:
      'Tus clientes escanean el QR de la mesa y ven tu carta en el celular. Cuando cambian los precios o los platos, la actualizas tú y el mismo QR muestra la versión nueva, sin reimprimir nada.',
    puntos: [
      'Carta que tú mismo actualizas',
      'QR para las mesas, listo para imprimir',
      'Pedidos por WhatsApp',
      'Rápida en el celular, que es donde la abren tus clientes',
      'Página propia con horario, mapa y contacto',
    ],
    paquete: 'carta-digital',
    ejemplo: 'cafe-cahve',
    faq: [
      {
        p: '¿Tengo que reimprimir el QR cuando cambio la carta?',
        r: 'No. El QR apunta a tu carta en línea: al actualizar precios o platos, el mismo QR muestra la versión nueva.',
      },
      {
        p: '¿Cuánto demora hacerla?',
        r: 'Entre 10 y 15 días hábiles con el paquete Carta Digital, y te muestro un borrador antes de cobrar.',
      },
      {
        p: '¿Los clientes pueden pedir desde la carta?',
        r: 'Sí, los pedidos llegan por WhatsApp, sin comisiones por venta.',
      },
    ],
  },
  {
    slug: 'pagina-web-restaurante',
    titulo: 'Página web para restaurantes en Chile · KuroDev',
    descripcion:
      'Página web para tu restaurante: carta, horario, ubicación y pedidos por WhatsApp en un sitio rápido y fácil de actualizar. Mira ejemplos y pide tu borrador.',
    h1: 'Página web para restaurantes',
    intro:
      'Si tu restaurante hoy vive solo en Instagram o WhatsApp, quien te busca en Google no ve tu carta ni sabe cómo llegar. Una página propia lo muestra todo en un solo lugar y deja pedir por WhatsApp.',
    puntos: [
      'Tu carta siempre al día',
      'Horario, mapa y botón de WhatsApp',
      'Pedidos directos, sin intermediarios',
      'SEO local para aparecer en Google',
      'Hecha para el celular',
    ],
    paquete: 'carta-digital',
    ejemplo: 'piu-pizza',
    faq: [
      {
        p: '¿Sirve si ya tengo Instagram?',
        r: 'Sí. Instagram muestra tu día a día; la página es tuya, no depende de un algoritmo y aparece cuando te buscan en Google.',
      },
      {
        p: '¿Necesito tener dominio propio?',
        r: 'No es necesario tenerlo de antemano: el plan Básico incluye hosting, SSL y dominio.',
      },
      {
        p: '¿Puedo actualizar la carta yo mismo?',
        r: 'Sí, la carta se actualiza sin pedirme cada cambio.',
      },
    ],
  },
  {
    slug: 'pagina-web-cafeteria',
    titulo: 'Página web para cafeterías en Chile · KuroDev',
    descripcion:
      'Página web para tu cafetería: carta, horario, ubicación y pedidos por WhatsApp. Diseño propio para tu local, listo desde 10 días hábiles y con borrador antes de cobrar.',
    h1: 'Página web para cafeterías',
    intro:
      'Una cafetería se elige por cómo se ve y por cómo se siente. Tu página muestra tu carta, tu local y tu horario con tu propio estilo, y te encuentran cuando buscan un café cerca.',
    puntos: [
      'Diseño propio, no una plantilla genérica',
      'Carta con QR para las mesas',
      'Horario, mapa y WhatsApp a un toque',
      'Galería de tu local y tus productos',
      'Fácil de actualizar',
    ],
    paquete: 'carta-digital',
    ejemplo: 'cafe-cahve',
    faq: [
      {
        p: '¿Cuánto cuesta una página para una cafetería?',
        r: 'Depende del paquete: mira los precios más abajo. Primero te muestro un borrador y solo cobras si te convence.',
      },
      {
        p: '¿Puedo ver un ejemplo?',
        r: 'Sí, Café Cahve es una demo de cafetería que puedes abrir y probar desde esta página.',
      },
      {
        p: '¿Incluye mantención?',
        r: 'Los primeros 3 meses de mantención van incluidos; después hay planes mensuales opcionales.',
      },
    ],
  },
  {
    slug: 'cuanto-cuesta-una-pagina-web-en-chile',
    titulo: '¿Cuánto cuesta una página web en Chile? Precios 2026 · KuroDev',
    descripcion:
      'Precios reales de páginas web para negocios en Chile: paquetes desde un pago inicial, planes mensuales de mantención y opción sin pago inicial. Sin letra chica.',
    h1: '¿Cuánto cuesta una página web en Chile?',
    intro:
      'Depende de lo que necesite tu negocio: una sola página para que te escriban cuesta menos que un sitio con carta, reservas o tienda. Estos son mis precios publicados, un pago por la página y un plan mensual opcional para mantenerla.',
    puntos: [
      'Los precios están a la vista, sin letra chica',
      'Borrador antes de cobrar',
      '3 meses de mantención incluidos',
      'Opción sin pago inicial, con permanencia mínima de 12 meses',
    ],
    paquete: 'todos',
    faq: [
      {
        p: '¿Qué hace que una página cueste más o menos?',
        r: 'Cuántas páginas necesitas y si incluye funciones como carta con QR, reservas o pedidos.',
      },
      {
        p: '¿Hay que pagar mensualidad?',
        r: 'El pago inicial es por la página. La mantención (hosting, SSL, dominio y cambios) es un plan mensual aparte, y los primeros 3 meses van incluidos.',
      },
      {
        p: '¿Qué es el precio fundador?',
        r: 'Es un precio rebajado para los primeros clientes de KuroDev.',
      },
      {
        p: '¿Puedo ver algo antes de pagar?',
        r: 'Sí, preparo un borrador antes de cobrar.',
      },
    ],
  },
  {
    slug: 'pagina-web-peluqueria',
    titulo: 'Página web para peluquerías y salones en Chile · KuroDev',
    descripcion:
      'Página web para tu peluquería o salón: servicios y precios, galería de tus trabajos y reservas de hora online. Más clientes que te encuentran en Google. Borrador antes de cobrar.',
    h1: 'Página web para peluquerías y salones',
    intro:
      'Tus clientas te conocen por Instagram, pero quien busca una peluquería en Google no te encuentra. Una página propia muestra tus servicios y precios, tu galería y deja reservar hora sin ir y venir por mensajes.',
    puntos: [
      'Servicios y precios siempre visibles',
      'Galería de tus trabajos',
      'Reservas de hora online, propias o con AgendaPro',
      'Mapa, horario y botón de WhatsApp',
      'Ficha de Google Business Profile',
    ],
    paquete: 'vitrina-agenda',
    faq: [
      {
        p: '¿Puedo recibir reservas de hora desde la página?',
        r: 'Sí. El paquete Vitrina + Agenda incluye reservas de hora online, con un sistema propio o con AgendaPro.',
      },
      {
        p: '¿Y si solo quiero mostrar mis servicios?',
        r: 'El paquete Vitrina es una página única con tu galería, servicios, precios y botón de WhatsApp, sin agenda.',
      },
      {
        p: '¿Necesito saber de tecnología?',
        r: 'No. Me paso la información por WhatsApp, preparo un borrador y lo ajustamos antes de cobrar.',
      },
    ],
  },
  {
    slug: 'pagina-web-tatuadores',
    titulo: 'Página web para tatuadores y tatuadoras en Chile · KuroDev',
    descripcion:
      'Página web para tatuadores y tatuadoras: portafolio de tus trabajos, servicios y un botón de WhatsApp para que te escriban. Listo en 5 a 7 días hábiles, con borrador antes de cobrar.',
    h1: 'Página web para tatuadores y tatuadoras',
    intro:
      'Tu trabajo se ve mejor en una galería propia que entre las publicaciones de Instagram. Una página única muestra tu portafolio, cómo trabajas y cómo agendar, enfocada en que te escriban.',
    puntos: [
      'Galería de tus trabajos, con tu estilo',
      'Servicios y precios de referencia',
      'Botón de WhatsApp para consultas y citas',
      'Mapa y horario',
      'Ficha de Google Business Profile',
    ],
    paquete: 'vitrina',
    faq: [
      {
        p: '¿Cuánto demora?',
        r: 'Entre 5 y 7 días hábiles con el paquete Vitrina, y te muestro un borrador antes de cobrar.',
      },
      {
        p: '¿Sirve si ya tengo Instagram?',
        r: 'Sí. Instagram es tu vitrina del día a día; la página es tuya, no depende de un algoritmo y aparece cuando te buscan en Google.',
      },
      {
        p: '¿Puedo cambiar las fotos después?',
        r: 'Sí. Los primeros 3 meses de mantención van incluidos y después hay planes mensuales opcionales.',
      },
    ],
  },
  {
    slug: 'pagina-web-manicurista',
    titulo: 'Página web para manicuristas y uñas en Chile · KuroDev',
    descripcion:
      'Página web para manicuristas y estudios de uñas: galería de diseños, servicios con precios y WhatsApp para agendar. Simple, rápida y hecha para el celular. Borrador antes de cobrar.',
    h1: 'Página web para manicuristas',
    intro:
      'Tus diseños de uñas merecen una galería ordenada, con tus servicios y precios a la vista. Una página única hace que tus clientas te encuentren y te escriban para agendar sin tener que buscar entre publicaciones.',
    puntos: [
      'Galería de tus diseños',
      'Servicios y precios claros',
      'Botón de WhatsApp para agendar',
      'Mapa y horario',
      'Hecha para el celular',
    ],
    paquete: 'vitrina',
    faq: [
      {
        p: '¿Puedo tener reservas de hora en la página?',
        r: 'Con el paquete Vitrina las citas se agendan por WhatsApp. Si quieres reservas online, el paquete Vitrina + Agenda las incluye.',
      },
      {
        p: '¿Cuánto demora?',
        r: 'Entre 5 y 7 días hábiles, y te muestro un borrador antes de cobrar.',
      },
      {
        p: '¿Incluye mantención?',
        r: 'Los primeros 3 meses de mantención van incluidos; después hay planes mensuales opcionales.',
      },
    ],
  },
  {
    slug: 'paginas-web-para-negocios',
    titulo: 'Páginas web para negocios en Chile · KuroDev',
    descripcion:
      'Páginas web para negocios y emprendimientos en Chile: precios publicados, borrador antes de cobrar y 3 meses de mantención incluidos. Elige tu paquete.',
    h1: 'Páginas web para negocios en Chile',
    intro:
      'Si tu negocio no está en Google, los clientes que te buscan terminan en la competencia. Hago páginas web rápidas, claras y pensadas para el celular, con los precios a la vista y un borrador para que lo veas antes de pagar.',
    puntos: [
      'Precios publicados, sin cotizaciones misteriosas',
      'Borrador antes de cobrar',
      '3 meses de mantención incluidos',
      'Opción sin pago inicial, con permanencia mínima de 12 meses',
      'Hecha para el celular y para aparecer en Google',
    ],
    paquete: 'todos',
    ejemplo: 'cafe-cahve',
    faq: [
      {
        p: '¿Para qué tipo de negocio sirve?',
        r: 'Para negocios locales y emprendimientos: restaurantes, cafeterías, peluquerías, tatuadores, manicuristas, tiendas y servicios en general.',
      },
      {
        p: '¿Qué necesito para empezar?',
        r: 'Solo escribirme por WhatsApp y contarme de tu negocio. Con eso preparo un borrador para que lo veas antes de pagar.',
      },
      {
        p: '¿Cuánto demora tener la página lista?',
        r: 'Depende del paquete: entre 5 y 15 días hábiles según lo que incluya. Mira el detalle de cada uno más abajo.',
      },
      {
        p: '¿La página va a aparecer en Google?',
        r: 'La dejo preparada para buscadores, pero ningún sitio puede garantizar una posición. El posicionamiento se construye con el tiempo.',
      },
    ],
  },
  {
    slug: 'pagina-web-para-negocio-local',
    titulo: 'Página web para negocio local en Chile · KuroDev',
    descripcion:
      'Una página web para tu negocio local: horarios, mapa, WhatsApp y tus servicios en un sitio rápido que aparece cuando te buscan cerca. Borrador antes de cobrar.',
    h1: 'Página web para tu negocio local',
    intro:
      'Cuando alguien busca algo cerca de su casa, abre el celular y elige entre lo que encuentra. Una página propia con tus horarios, tu ubicación y un botón de WhatsApp hace que te encuentren y te escriban en vez de irse a otro lado.',
    puntos: [
      'Horarios, mapa y contacto a la vista',
      'Botón de WhatsApp para que te escriban directo',
      'Tus servicios y fotos en un solo lugar',
      'Carga rápida en el celular',
      'Preparada para buscadores',
    ],
    paquete: 'vitrina',
    faq: [
      {
        p: '¿Para qué sirve si ya tengo Instagram?',
        r: 'Instagram muestra tu día a día; la página es tuya, no depende de un algoritmo y aparece cuando alguien te busca en Google.',
      },
      {
        p: '¿Puedo pedir cambios después?',
        r: 'Sí. Los primeros 3 meses de mantención van incluidos y después hay planes mensuales opcionales.',
      },
      {
        p: '¿Necesito tener dominio propio?',
        r: 'No hace falta tenerlo antes: el plan de mantención incluye hosting, SSL y dominio.',
      },
    ],
  },
  {
    slug: 'diseno-web-para-pymes-chile',
    titulo: 'Diseño web para pymes en Chile · KuroDev',
    descripcion:
      'Diseño web para pymes en Chile: sitios a medida, con carta, reservas o página de ventas según lo que necesites. Precios claros y borrador antes de cobrar.',
    h1: 'Diseño web para pymes en Chile',
    intro:
      'Una pyme necesita una web que trabaje por ella: que explique qué haces, genere confianza y facilite que te contacten. Diseño cada sitio según tu negocio, sin plantillas repetidas, y lo dejo listo para que lo administres con calma.',
    puntos: [
      'Diseño propio, no una plantilla genérica',
      'Funciones según tu negocio: carta, reservas o ventas',
      'Código propio, rápido y fácil de mantener',
      'Borrador antes de cobrar',
      'Soporte y mantención con plan mensual opcional',
    ],
    paquete: 'todos',
    faq: [
      {
        p: '¿En qué se diferencia de armar la web yo mismo?',
        r: 'En el tiempo y el resultado: tú te dedicas a tu negocio y yo me encargo del diseño, la carga rápida y la parte técnica.',
      },
      {
        p: '¿Puedo agregar funciones más adelante?',
        r: 'Sí, el sitio puede crecer. Empezamos con lo esencial y sumamos reservas, carta o ventas cuando lo necesites.',
      },
      {
        p: '¿Cómo se paga?',
        r: 'Un pago inicial por la página y, si quieres, un plan mensual de mantención. También hay una opción sin pago inicial con permanencia mínima de 12 meses.',
      },
    ],
  },
  {
    slug: 'como-hacer-una-carta-digital-con-qr',
    titulo: 'Cómo hacer una carta digital con QR, paso a paso · KuroDev',
    descripcion:
      'Cómo hacer una carta digital con código QR para tu restaurante o cafetería: qué necesitas, qué debe incluir y cuánto demora. Guía clara y sin tecnicismos.',
    h1: 'Cómo hacer una carta digital con QR para tu local',
    intro:
      'Una carta digital con QR se arma con tres piezas: una página con tu carta, un código QR que apunta a ella y un lugar donde el cliente lo escanee. Esta guía explica cada paso y qué conviene evitar.',
    puntos: [
      'Una carta que tú mismo actualizas',
      'QR listo para imprimir',
      'Pedidos por WhatsApp',
      'Carga rápida en el celular',
      'Página propia con horario y mapa',
    ],
    paquete: 'carta-digital',
    ejemplo: 'cafe-cahve',
    faq: [
      {
        p: '¿Qué necesito para tener una carta digital con QR?',
        r: 'Tres cosas: tu carta con los precios al día, una página donde publicarla y un código QR que apunte a esa página. El QR es solo la puerta de entrada; lo importante es que la página cargue rápido en el celular.',
      },
      {
        p: '¿Cómo se hace el código QR?',
        r: 'Se genera a partir de la dirección (URL) de tu carta. Conviene que apunte a una dirección propia y estable, así puedes cambiar la carta sin volver a imprimir el QR.',
      },
      {
        p: '¿Es mejor un PDF o una página web?',
        r: 'Una página web suele funcionar mejor: se adapta a la pantalla del celular, se actualiza sin reenviar archivos y puede aparecer en Google. El PDF es más rápido de armar, pero obliga a hacer zoom y a descargar un archivo.',
      },
      {
        p: '¿Qué debe tener una buena carta digital?',
        r: 'Nombres y precios claros, categorías fáciles de recorrer, fotos solo donde ayudan y un botón para pedir o escribirte por WhatsApp. Si un precio cambia, debes poder actualizarlo en minutos.',
      },
      {
        p: '¿Dónde pongo el QR?',
        r: 'En las mesas, en la barra o la entrada, en la vitrina y en tus redes. Imprímelo con buen contraste y de un tamaño que se escanee fácil desde el celular.',
      },
      {
        p: '¿Cuánto cuesta y cuánto demora?',
        r: 'Depende del paquete: mira los precios más abajo. Con el paquete Carta Digital el plazo es de 10 a 15 días hábiles y te muestro un borrador antes de cobrar.',
      },
    ],
  },
  {
    slug: 'como-crear-una-pagina-web-para-mi-negocio',
    titulo: 'Cómo crear una página web para tu negocio · KuroDev',
    descripcion:
      'Cómo crear la página web de tu negocio en Chile: qué necesitas, si hacerla tú o encargarla, qué incluir y cómo ayudar a que te encuentren en Google.',
    h1: 'Cómo crear una página web para tu negocio',
    intro:
      'Crear la web de tu negocio no es complicado si sabes qué necesitas. Estos son los pasos básicos, las opciones que tienes y qué conviene incluir desde el primer día.',
    puntos: [
      'Borrador para que lo veas antes de pagar',
      'Precios publicados, sin cotizaciones misteriosas',
      'Hecha para el celular',
      'Preparada para aparecer en Google',
      '3 meses de mantención incluidos',
    ],
    paquete: 'todos',
    faq: [
      {
        p: '¿Qué necesito para crear una página web?',
        r: 'Un dominio (por ejemplo tunegocio.cl), un hosting donde publicarla, el contenido (qué ofreces, fotos, horarios y contacto) y un diseño que se vea bien en el celular.',
      },
      {
        p: '¿La hago yo o la encargo?',
        r: 'Si tienes tiempo y te gusta aprender, un constructor sirve para empezar. Si prefieres dedicarte a tu negocio y que quede profesional y rápida, conviene encargarla. En ambos casos lo importante es que esté pensada para el celular.',
      },
      {
        p: '¿Qué debe tener la web de un negocio local?',
        r: 'Qué haces y para quién, tus servicios o productos, fotos reales, horarios, ubicación y un botón claro para contactarte, por ejemplo por WhatsApp.',
      },
      {
        p: '¿Cómo hago para que me encuentren en Google?',
        r: 'Usa en la página las palabras con las que te buscan tus clientes, deja tus datos de contacto claros y cuida que cargue rápido. Los resultados llegan con el tiempo y no se pueden garantizar.',
      },
      {
        p: '¿Necesito tener redes sociales además de la web?',
        r: 'No es obligatorio, pero se complementan: Instagram muestra tu día a día y la web reúne la información que genera confianza y aparece cuando te buscan.',
      },
      {
        p: '¿Cuánto cuesta una página web?',
        r: 'Depende de lo que necesites. Mis precios están publicados más abajo y puedes ver un borrador antes de pagar.',
      },
    ],
  },
];

// Inglés, en el mismo orden que `guias`. Slug, paquete y ejemplo se toman de arriba.
export const guiasEn: Partial<Guia>[] = [
  {
    titulo: 'Digital QR menu for restaurants and cafés in Chile · KuroDev',
    descripcion:
      'A digital menu with a QR code for your restaurant or café in Chile: you update it yourself, orders via WhatsApp and your own page on Google. Draft before you pay.',
    h1: 'A digital QR menu for your restaurant or café',
    intro:
      'Customers scan the QR on the table and see your menu on their phone. When prices or dishes change you update it yourself and the same QR shows the new version, with nothing to reprint.',
    puntos: [
      'A menu you update yourself',
      'QR codes for the tables, ready to print',
      'Orders via WhatsApp',
      'Fast on mobile, where your customers open it',
      'Your own page with hours, map and contact',
    ],
    faq: [
      {
        p: 'Do I have to reprint the QR when I change the menu?',
        r: 'No. The QR points to your online menu: when you update prices or dishes, the same QR shows the new version.',
      },
      {
        p: 'How long does it take?',
        r: '10 to 15 business days with the Digital Menu package, and I show you a draft before charging.',
      },
      {
        p: 'Can customers order from the menu?',
        r: 'Yes, orders arrive via WhatsApp, with no sales commissions.',
      },
    ],
  },
  {
    titulo: 'Website for restaurants in Chile · KuroDev',
    descripcion:
      'A website for your restaurant: menu, hours, location and WhatsApp orders on a fast site that is easy to update. See examples and ask for your draft.',
    h1: 'Websites for restaurants',
    intro:
      'If your restaurant only lives on Instagram or WhatsApp, people who find you on Google cannot see your menu or how to get there. Your own site shows everything in one place and lets people order via WhatsApp.',
    puntos: [
      'Your menu, always up to date',
      'Hours, map and WhatsApp button',
      'Direct orders, no middlemen',
      'Local SEO to show up on Google',
      'Built for mobile',
    ],
    faq: [
      {
        p: 'Is it worth it if I already have Instagram?',
        r: 'Yes. Instagram shows your day to day; the website is yours, does not depend on an algorithm and shows up when people search on Google.',
      },
      {
        p: 'Do I need my own domain?',
        r: 'You do not need one beforehand: the Basic plan includes hosting, SSL and domain.',
      },
      {
        p: 'Can I update the menu myself?',
        r: 'Yes, the menu can be updated without asking me for every change.',
      },
    ],
  },
  {
    titulo: 'Website for cafés in Chile · KuroDev',
    descripcion:
      'A website for your café: menu, hours, location and WhatsApp orders. A design made for your place, ready from 10 business days, with a draft before you pay.',
    h1: 'Websites for cafés',
    intro:
      'People choose a café by how it looks and feels. Your site shows your menu, your place and your hours in your own style, and people find you when they search for a coffee nearby.',
    puntos: [
      'A design of its own, not a generic template',
      'Menu with QR codes for the tables',
      'Hours, map and WhatsApp one tap away',
      'Gallery of your place and your products',
      'Easy to update',
    ],
    faq: [
      {
        p: 'How much does a café website cost?',
        r: 'It depends on the package: see the prices below. I show you a draft first and you only pay if you like it.',
      },
      {
        p: 'Can I see an example?',
        r: 'Yes, Café Cahve is a café demo you can open and try from this page.',
      },
      {
        p: 'Is maintenance included?',
        r: 'The first 3 months of maintenance are included; after that there are optional monthly plans.',
      },
    ],
  },
  {
    titulo: 'How much does a website cost in Chile? 2026 prices · KuroDev',
    descripcion:
      'Real prices for business websites in Chile: packages with a one-time payment, monthly maintenance plans and a no-upfront-payment option. No fine print.',
    h1: 'How much does a website cost in Chile?',
    intro:
      'It depends on what your business needs: a single page so people message you costs less than a site with a menu, bookings or a store. These are my published prices, one payment for the site and an optional monthly plan to maintain it.',
    puntos: [
      'Prices are public, no fine print',
      'A draft before you pay',
      '3 months of maintenance included',
      'No-upfront-payment option, with a 12-month minimum',
    ],
    faq: [
      {
        p: 'What makes a website cost more or less?',
        r: 'How many pages you need and whether it includes features like a QR menu, bookings or orders.',
      },
      {
        p: 'Is there a monthly fee?',
        r: 'The upfront payment covers the site. Maintenance (hosting, SSL, domain and changes) is a separate monthly plan, and the first 3 months are included.',
      },
      {
        p: 'What is the founder price?',
        r: 'A reduced price for the first KuroDev clients.',
      },
      {
        p: 'Can I see something before paying?',
        r: 'Yes, I prepare a draft before charging.',
      },
    ],
  },
  {
    titulo: 'Website for hair salons in Chile · KuroDev',
    descripcion:
      'A website for your hair salon: services and prices, a gallery of your work and online appointment booking. More clients who find you on Google. Draft before you pay.',
    h1: 'Websites for hair salons',
    intro:
      'Your clients know you from Instagram, but people searching for a hair salon on Google cannot find you. Your own site shows your services and prices, your gallery, and lets people book without back-and-forth messages.',
    puntos: [
      'Services and prices always visible',
      'Gallery of your work',
      'Online appointment booking, built-in or with AgendaPro',
      'Map, hours and WhatsApp button',
      'Google Business Profile listing',
    ],
    faq: [
      {
        p: 'Can I take appointment bookings from the site?',
        r: 'Yes. The Showcase + Booking package includes online appointment booking, built-in or with AgendaPro.',
      },
      {
        p: 'What if I only want to show my services?',
        r: 'The Showcase package is a single page with your gallery, services, prices and WhatsApp button, with no booking.',
      },
      {
        p: 'Do I need to know about technology?',
        r: 'No. You send me the information by WhatsApp, I prepare a draft and we adjust it before you pay.',
      },
    ],
  },
  {
    titulo: 'Website for tattoo artists in Chile · KuroDev',
    descripcion:
      'A website for tattoo artists: a portfolio of your work, your services and a WhatsApp button so people message you. Ready in 5 to 7 business days, with a draft before you pay.',
    h1: 'Websites for tattoo artists',
    intro:
      'Your work looks better in a gallery of its own than among Instagram posts. A single page shows your portfolio, how you work and how to book, built to get people to message you.',
    puntos: [
      'A gallery of your work, in your style',
      'Services and reference prices',
      'WhatsApp button for questions and appointments',
      'Map and hours',
      'Google Business Profile listing',
    ],
    faq: [
      {
        p: 'How long does it take?',
        r: '5 to 7 business days with the Showcase package, and I show you a draft before charging.',
      },
      {
        p: 'Is it worth it if I already have Instagram?',
        r: 'Yes. Instagram is your day-to-day window; the website is yours, does not depend on an algorithm and shows up when people search on Google.',
      },
      {
        p: 'Can I change the photos later?',
        r: 'Yes. The first 3 months of maintenance are included and after that there are optional monthly plans.',
      },
    ],
  },
  {
    titulo: 'Website for nail artists in Chile · KuroDev',
    descripcion:
      'A website for nail artists and nail studios: a gallery of your designs, services with prices and WhatsApp to book. Simple, fast and made for phones. Draft before you pay.',
    h1: 'Websites for nail artists',
    intro:
      'Your nail designs deserve a tidy gallery, with your services and prices in plain sight. A single page helps clients find you and message you to book, without digging through posts.',
    puntos: [
      'A gallery of your designs',
      'Clear services and prices',
      'WhatsApp button to book',
      'Map and hours',
      'Built for mobile',
    ],
    faq: [
      {
        p: 'Can I have online booking on the site?',
        r: 'With the Showcase package appointments are booked via WhatsApp. If you want online booking, the Showcase + Booking package includes it.',
      },
      {
        p: 'How long does it take?',
        r: '5 to 7 business days, and I show you a draft before charging.',
      },
      {
        p: 'Is maintenance included?',
        r: 'The first 3 months of maintenance are included; after that there are optional monthly plans.',
      },
    ],
  },
  {
    titulo: 'Websites for businesses in Chile · KuroDev',
    descripcion:
      'Websites for businesses and small ventures in Chile: published prices, a draft before you pay and 3 months of maintenance included. Pick your package.',
    h1: 'Websites for businesses in Chile',
    intro:
      'If your business is not on Google, customers who look for you end up with your competition. I build fast, clear, mobile-first websites with prices in plain sight and a draft you can see before you pay.',
    puntos: [
      'Published prices, no mystery quotes',
      'Draft before charging',
      '3 months of maintenance included',
      'No-upfront-payment option, with a 12-month minimum term',
      'Built for mobile and for showing up on Google',
    ],
    faq: [
      {
        p: 'What kind of business is it for?',
        r: 'Local businesses and small ventures: restaurants, cafés, hair salons, tattoo artists, nail artists, shops and services in general.',
      },
      {
        p: 'What do I need to get started?',
        r: 'Just message me on WhatsApp and tell me about your business. I prepare a draft so you can see it before paying.',
      },
      {
        p: 'How long until the site is ready?',
        r: 'It depends on the package: 5 to 15 business days depending on what it includes. See the details of each one below.',
      },
      {
        p: 'Will the site show up on Google?',
        r: 'I leave it ready for search engines, but no site can guarantee a ranking. Ranking is built over time.',
      },
    ],
  },
  {
    titulo: 'Website for a local business in Chile · KuroDev',
    descripcion:
      'A website for your local business: hours, map, WhatsApp and your services on a fast site that shows up when people search nearby. Draft before you pay.',
    h1: 'A website for your local business',
    intro:
      'When someone looks for something near home, they open their phone and pick from what they find. A site of your own with your hours, your location and a WhatsApp button gets you found and contacted instead of lost to someone else.',
    puntos: [
      'Hours, map and contact in plain sight',
      'WhatsApp button so people message you directly',
      'Your services and photos in one place',
      'Fast loading on mobile',
      'Ready for search engines',
    ],
    faq: [
      {
        p: 'What is it for if I already have Instagram?',
        r: 'Instagram shows your day to day; the website is yours, does not depend on an algorithm and shows up when people search on Google.',
      },
      {
        p: 'Can I ask for changes later?',
        r: 'Yes. The first 3 months of maintenance are included and after that there are optional monthly plans.',
      },
      {
        p: 'Do I need my own domain?',
        r: 'You do not need one beforehand: the maintenance plan includes hosting, SSL and domain.',
      },
    ],
  },
  {
    titulo: 'Web design for small businesses in Chile · KuroDev',
    descripcion:
      'Web design for small businesses in Chile: custom sites with a menu, bookings or a sales page depending on what you need. Clear prices and a draft before you pay.',
    h1: 'Web design for small businesses in Chile',
    intro:
      'A small business needs a site that works for it: explaining what you do, building trust and making it easy to get in touch. I design each site around your business, with no repeated templates, and leave it ready for you to manage calmly.',
    puntos: [
      'Original design, not a generic template',
      'Features that fit your business: menu, bookings or sales',
      'Custom code, fast and easy to maintain',
      'Draft before charging',
      'Support and maintenance with an optional monthly plan',
    ],
    faq: [
      {
        p: 'How is this different from building the site myself?',
        r: 'Time and result: you focus on your business and I take care of the design, fast loading and the technical side.',
      },
      {
        p: 'Can I add features later?',
        r: 'Yes, the site can grow. We start with the essentials and add bookings, a menu or sales when you need them.',
      },
      {
        p: 'How does payment work?',
        r: 'One upfront payment for the site and, if you want, an optional monthly maintenance plan. There is also a no-upfront-payment option with a 12-month minimum term.',
      },
    ],
  },
  {
    titulo: 'How to make a digital QR menu, step by step · KuroDev',
    descripcion:
      'How to make a digital menu with a QR code for your restaurant or café: what you need, what it should include and how long it takes. A clear guide without jargon.',
    h1: 'How to make a digital QR menu for your venue',
    intro:
      'A digital QR menu has three pieces: a page with your menu, a QR code that points to it and a place where customers scan it. This guide explains each step and what to avoid.',
    puntos: [
      'A menu you update yourself',
      'QR code ready to print',
      'Orders via WhatsApp',
      'Fast loading on mobile',
      'Your own page with hours and map',
    ],
    faq: [
      {
        p: 'What do I need to have a digital QR menu?',
        r: 'Three things: your menu with up-to-date prices, a page to publish it on and a QR code that points to that page. The QR is just the front door; what matters is that the page loads fast on a phone.',
      },
      {
        p: 'How is the QR code made?',
        r: 'It is generated from the address (URL) of your menu. It is best to point it to your own stable address, so you can change the menu without reprinting the QR.',
      },
      {
        p: 'Is a PDF or a web page better?',
        r: 'A web page usually works better: it fits the phone screen, updates without resending files and can show up on Google. A PDF is quicker to make, but it forces people to zoom and download a file.',
      },
      {
        p: 'What should a good digital menu have?',
        r: 'Clear names and prices, categories that are easy to browse, photos only where they help and a button to order or message you on WhatsApp. If a price changes, you should be able to update it in minutes.',
      },
      {
        p: 'Where do I put the QR?',
        r: 'On the tables, at the counter or entrance, in the window and on your social media. Print it with good contrast and a size that is easy to scan from a phone.',
      },
      {
        p: 'How much does it cost and how long does it take?',
        r: 'It depends on the package: see the prices below. With the Digital Menu package it takes 10 to 15 business days and I show you a draft before charging.',
      },
    ],
  },
  {
    titulo: 'How to create a website for your business · KuroDev',
    descripcion:
      'How to create a website for your business in Chile: what you need, whether to build it yourself or hire someone, what to include and how to help people find you on Google.',
    h1: 'How to create a website for your business',
    intro:
      'Creating your business website is not complicated once you know what you need. These are the basic steps, the options you have and what is worth including from day one.',
    puntos: [
      'A draft you can see before you pay',
      'Published prices, no mystery quotes',
      'Built for mobile',
      'Ready to show up on Google',
      '3 months of maintenance included',
    ],
    faq: [
      {
        p: 'What do I need to create a website?',
        r: 'A domain (for example yourbusiness.cl), hosting to publish it on, the content (what you offer, photos, hours and contact details) and a design that looks good on a phone.',
      },
      {
        p: 'Should I build it myself or hire someone?',
        r: 'If you have the time and like learning, a site builder is fine to start. If you would rather focus on your business and have it look professional and fast, hiring is worth it. Either way, make sure it is designed for mobile.',
      },
      {
        p: 'What should a local business website have?',
        r: 'What you do and who it is for, your services or products, real photos, hours, location and a clear button to contact you, for example on WhatsApp.',
      },
      {
        p: 'How do I get found on Google?',
        r: 'Use the words your customers search for on the page, keep your contact details clear and make sure it loads fast. Results come over time and cannot be guaranteed.',
      },
      {
        p: 'Do I also need social media?',
        r: 'It is not required, but they complement each other: Instagram shows your day to day and the website gathers the information that builds trust and shows up when people search for you.',
      },
      {
        p: 'How much does a website cost?',
        r: 'It depends on what you need. My prices are published below and you can see a draft before paying.',
      },
    ],
  },
];
