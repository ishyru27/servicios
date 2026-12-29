const hero = {
  name: 'Luis Carvajal Salazar',
  title: 'Software a medida para tu club, tu local o tu empresa',
  text: 'Te ayudo a responder WhatsApp, vender por internet y dejar de cargar todo dos veces. Vos me contás el problema y yo construyo la solución.',
  years: '6',
  yearsLabel: 'años de experiencia haciendo software',
  card: 'Que tu WhatsApp conteste aunque estés ocupado',
  quote: 'Primero entiendo qué te hace perder tiempo. Después programo.',
}

const businesses = ['un club', 'un local', 'un consultorio', 'una empresa', 'un hotel']

const needs = [
  { label: 'responder WhatsApp', start: 'Un asistente que contesta las preguntas de siempre y toma turnos. Cuando hace falta una persona, te pasa la charla.' },
  { label: 'conectar Mercado Libre', start: 'Stock, precios y ventas al día entre Mercado Libre y tu sistema, empezando por los productos que más vendés.' },
  { label: 'ordenar los turnos', start: 'Un calendario único, donde tus clientes reservan solos y vos ves todo el día en una pantalla.' },
  { label: 'dejar las planillas', start: 'Pasar tu planilla más usada a un sistema simple, donde cada persona del equipo ve lo suyo.' },
  { label: 'controlar el stock', start: 'Tus productos con cantidad y vencimiento, y un aviso antes de que falten. Lo demás se suma después.' },
  { label: 'vender por internet', start: 'Un catálogo con pedidos en línea, y después lo que haga falta para cobrar y entregar.' },
  { label: 'tener una app', start: 'Una primera versión con la función que más se va a usar, para probarla con gente real.' },
]

const services = [
  { name: 'WhatsApp con IA', text: 'Un asistente que responde consultas, da turnos y reserva a cualquier hora. En Matchpoint ya consulta horarios y reserva canchas.' },
  { name: 'Mercado Libre y tu sistema', text: 'Publicaciones, stock, precios y ventas sincronizados con el sistema que ya usás.' },
  { name: 'Tareas que se hacen solas', text: 'Lo que hoy copiás de un lado al otro pasa solo: entra un pedido y el resto se mueve sin que nadie lo cargue.' },
  { name: 'Aplicaciones web', text: 'Paneles de gestión, reservas, cobros y portales para tus clientes, hechos a la medida de cómo trabajás.' },
  { name: 'Paneles y reportes', text: 'Tus números del día en una pantalla, sin esperar a que alguien arme la planilla.' },
  { name: 'Apps móviles', text: 'Para Android y iPhone, conectadas con tu sistema.' },
  { name: 'Cámaras que miden', text: 'Video analizado en el propio teléfono para seguir una pelota, contar o medir.' },
]

const matchpoint = {
  lead: 'Así se ve un club que trabaja con un solo sistema',
  text: 'Matchpoint es la plataforma que creé para clubes de tenis y pádel. Junta reservas, torneos y clases, y cobra la seña de cada cancha con Mercado Pago. Cada persona entra con su cuenta.',
  panels: [
    { name: 'El club', text: 'Ve todas las canchas del día en una pantalla y sabe qué falta confirmar.' },
    { name: 'El profesor', text: 'Organiza sus clases, toma asistencia y las suspende si llueve.' },
  ],
  phones: [
    { name: 'Elige cómo jugar', text: 'Con cancha reservada o buscando rival.' },
    { name: 'Desafía a su gente', text: 'Amigos y rivales con su nivel, a un toque.' },
    { name: 'Reserva la cancha', text: 'Compara superficies y precios sin llamar al club.' },
  ],
}

const vision = {
  lead: 'Medir un entrenamiento solo con un teléfono',
  text: 'Es mi propuesta para clubes y profesores. La app reconoce la cancha, sigue la pelota y busca contar golpes y piques y estimar la velocidad, sin instalar cámaras.',
  note: 'Hoy es un prototipo para Android. Si querés probarlo en tu club, escribime.',
  message: 'Hola Luis, me interesa probar Tennis Vision. ¿Lo charlamos?',
  shots: [
    { text: 'Se marcan las esquinas' },
    { text: 'La cancha queda calibrada' },
  ],
}

const work = {
  title: 'Cómo trabajo',
  lead: 'Hablás siempre conmigo: el que te escucha es el mismo que lo construye.',
  steps: [
    { name: 'Me contás el problema', text: 'Me escribís por WhatsApp y vemos qué te está haciendo perder tiempo.' },
    { name: 'Empezamos por lo más útil', text: 'Te propongo una primera versión chica, con lo que más vas a usar.' },
    { name: 'La probás y la ajustamos', text: 'Con tu equipo y tus clientes, antes de sumar más cosas.' },
  ],
}

const demo = {
  flow: ['Entra un pedido', 'Se descuenta el stock', 'Se avisa al cliente por WhatsApp', 'Queda en el reporte del día'],
  report: {
    title: 'Reservas por día en Club Demo',
    days: ['L', 'M', 'M', 'J', 'V', 'S', 'D'],
    values: [14, 12, 17, 19, 25, 32, 23],
    totals: [{ name: 'Reservas', value: '142' }, { name: 'Ocupación', value: '68 %' }],
  },
  chat: ['Hola, ¿hay cancha hoy a las 20?', '¡Hola! Sí, están libres la 2 y la 4. ¿Te reservo una?', 'La 2, porfa', 'Listo, cancha 2 a las 20. ¡Te esperamos!'],
  sync: {
    head: ['Stock', 'Mercado Libre', 'Tu sistema'],
    rows: [{ name: 'Remera negra', stock: 14 }, { name: 'Zapatilla 42', stock: 6 }, { name: 'Gorra azul', stock: 23 }],
  },
}

const fit = {
  title: '¿Te conviene un sistema propio?',
  lead: 'A veces no, y prefiero decírtelo antes de empezar.',
  sides: [
    { name: 'Todavía no', points: ['La planilla la usás solo vos y te alcanza.', 'Estás probando una idea que puede cambiar mañana.', 'Ya hay un programa barato que hace justo eso.'] },
    { name: 'Ya es momento', points: ['Varias personas tocan los mismos datos.', 'Cargás lo mismo en dos o tres lugares.', 'Se te pierden mensajes, turnos o pedidos.'] },
  ],
}

const cost = {
  chart: 'Si todo sigue igual',
  years: ['1 año', '2 años', '3 años'],
  title: '¿Cuánto te cuesta hacerlo a mano?',
  lead: 'Contestar siempre lo mismo y copiar datos también se paga. Mové los valores y mirá.',
  hours: 'Horas por semana en tareas repetidas',
  rate: 'Lo que te cuesta cada hora',
  perYear: 'Por año se te van',
  explain: (hours: string) => `Son ${hours} horas de trabajo. No todo se puede automatizar, pero sirve para saber por dónde empezar.`,
  action: 'Quiero bajar esas horas',
  message: (hours: number) => `Hola Luis, se me van unas ${hours} horas por semana en tareas repetidas. ¿Vemos qué se puede automatizar?`,
  money: { locale: 'es-AR', currency: 'ARS', min: 2000, max: 40000, step: 500, initial: 8000 },
}

const industries = {
  title: 'Sistemas para tu tipo de negocio',
  lead: 'La base es la misma: menos trabajo a mano. Lo que cambia es lo que cada uno necesita ver.',
  action: 'Quiero uno así',
  hotel: {
    title: 'Habitación',
    days: ['L', 'M', 'M', 'J', 'V', 'S', 'D'],
    kinds: ['WhatsApp', 'Web', 'Agencia'],
    rooms: [
      { name: 'Doble 1', stays: [{ from: 1, nights: 3, kind: 0 }, { from: 5, nights: 3, kind: 1 }] },
      { name: 'Doble 2', stays: [{ from: 2, nights: 2, kind: 2 }, { from: 4, nights: 3, kind: 0 }] },
      { name: 'Familiar', stays: [{ from: 1, nights: 2, kind: 1 }, { from: 4, nights: 4, kind: 0 }] },
      { name: 'Cabaña', stays: [{ from: 3, nights: 5, kind: 1 }] },
    ],
  },
  agenda: [
    { time: '09:00', what: 'Consulta', state: 'Confirmado', free: false },
    { time: '09:30', what: 'Control', state: 'Confirmado', free: false },
    { time: '10:00', what: 'Libre', state: 'Se ofrece solo', free: true },
    { time: '10:30', what: 'Primera vez', state: 'Recordatorio enviado', free: false },
    { time: '11:00', what: 'Consulta', state: 'Confirmado', free: false },
  ],
  items: [
    {
      name: 'Hoteles y cabañas',
      lead: 'Que te reserven directo y nunca se pise una habitación',
      features: ['Reservas desde tu web, sin comisión de agencias', 'Un calendario con todas las habitaciones', 'WhatsApp que responde precios y disponibilidad', 'Mensajes antes de llegar y después de irse'],
      message: 'Hola Luis, tengo un hotel o cabañas y me interesa un sistema de reservas. ¿Lo charlamos?',
    },
    {
      name: 'Comercios',
      lead: 'Vender en línea y saber siempre qué te queda',
      features: ['Tienda propia con carrito y Mercado Pago', 'Stock conectado con Mercado Libre', 'Fotos de productos prolijas, sin fotógrafo', 'Aviso cuando algo se está por terminar'],
      message: 'Hola Luis, tengo un comercio y me interesa un sistema de ventas y stock. ¿Lo charlamos?',
    },
    {
      name: 'Cocinas y residencias',
      lead: 'Que no falte nada y que no se venza nada',
      features: ['Stock por lote, con fecha de vencimiento', 'Alertas antes de que algo se venza', 'Menús de la semana y dietas especiales', 'Lista de compras y gastos del mes'],
      message: 'Hola Luis, me interesa un sistema de stock como GeriStock. ¿Lo charlamos?',
    },
    {
      name: 'Consultorios',
      lead: 'La agenda llena y menos gente que falta',
      features: ['Turnos en línea, a cualquier hora', 'Recordatorios por WhatsApp', 'El hueco que se libera se vuelve a ofrecer', 'Cada profesional ve su agenda'],
      message: 'Hola Luis, tengo un consultorio y me interesa un sistema de turnos. ¿Lo charlamos?',
    },
  ],
}

const ui = {
  tags: ['Servicios', 'Ya funcionando', 'Por rubro', 'Prototipo', 'Antes de empezar', 'La cuenta', 'El proceso'],
  sections: 'Secciones',
  byBusiness: 'Por negocio',
  projects: 'Proyectos',
  top: 'Volver arriba',
  htmlLang: 'es-AR',
  title: 'Software a medida | Luis Carvajal Salazar',
  description: 'Software a medida para clubes, comercios y empresas: WhatsApp con IA, Mercado Libre conectado a tu sistema, webs y apps.',
  nav: 'Principal',
  language: 'Idioma',
  links: { servicios: 'Servicios', ejemplos: 'Ejemplos', 'como-trabajo': 'Cómo trabajo', contacto: 'Contacto' },
  meetingAlt: 'Luis en una mesa de trabajo, conversando',
  portraitAlt: 'Luis Carvajal Salazar en un estadio de tenis',
  have: 'Tengo',
  want: 'y necesito',
  startWith: 'Empezaría por esto:',
  writeShort: 'Escribime',
  write: 'Escribime por WhatsApp',
  servicesTitle: 'Qué puedo hacer por vos',
  visit: 'Visitar usematchpoint.com',
  panelAlt: 'Panel web de Matchpoint',
  shopAlt: 'Taconería: pantalla para cargar la foto de un producto',
  stockAlt: 'GeriStock: inventario con cantidades, precios y vencimientos',
  phoneAlt: 'App móvil de Matchpoint',
  playerTitle: 'Y el jugador, desde su teléfono',
  tryIt: 'Quiero probarlo',
  contactTitle: 'Hablemos',
  place: 'Buenos Aires',
}

const message = (business: string, need: string) => `Hola Luis, tengo ${business} y necesito ${need}. ¿Lo charlamos?`

export const es = { hero, businesses, needs, services, matchpoint, vision, industries, demo, fit, cost, work, ui, message }
export type Content = typeof es
