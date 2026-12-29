const hero = {
  name: 'Luis Carvajal Salazar',
  title: 'Software a medida para tu club, tu local o tu empresa',
  text: 'Te ayudo a responder WhatsApp, vender por internet y dejar de cargar todo dos veces. Vos me contás el problema y yo construyo la solución.',
}

const businesses = ['un club', 'un local', 'un consultorio', 'una empresa']

const needs = [
  { label: 'responder WhatsApp', start: 'Un asistente que contesta las preguntas de siempre y toma turnos. Cuando hace falta una persona, te pasa la charla.' },
  { label: 'conectar Mercado Libre', start: 'Stock, precios y ventas al día entre Mercado Libre y tu sistema, empezando por los productos que más vendés.' },
  { label: 'ordenar los turnos', start: 'Un calendario único, donde tus clientes reservan solos y vos ves todo el día en una pantalla.' },
  { label: 'dejar las planillas', start: 'Pasar tu planilla más usada a un sistema simple, donde cada persona del equipo ve lo suyo.' },
  { label: 'vender por internet', start: 'Un catálogo con pedidos en línea, y después lo que haga falta para cobrar y entregar.' },
  { label: 'tener una app', start: 'Una primera versión con la función que más se va a usar, para probarla con gente real.' },
]

const services = [
  { name: 'WhatsApp con IA', text: 'Un asistente que responde consultas, da turnos y reserva a cualquier hora. En Matchpoint ya consulta horarios y reserva canchas.' },
  { name: 'Mercado Libre y tu sistema', text: 'Publicaciones, stock, precios y ventas sincronizados con el sistema que ya usás.' },
  { name: 'Aplicaciones web', text: 'Paneles de gestión, reservas, cobros y portales para tus clientes, hechos a la medida de cómo trabajás.' },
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

const ui = {
  htmlLang: 'es-AR',
  title: 'Software a medida | Luis Carvajal Salazar',
  description: 'Software a medida para clubes, comercios y empresas: WhatsApp con IA, Mercado Libre conectado a tu sistema, webs y apps.',
  nav: 'Principal',
  language: 'Idioma',
  links: { servicios: 'Servicios', ejemplos: 'Ejemplos', 'como-trabajo': 'Cómo trabajo', contacto: 'Contacto' },
  portraitAlt: 'Luis Carvajal Salazar en un estadio de tenis',
  start: 'Contame qué necesitás',
  seeServices: 'Ver servicios',
  have: 'Tengo',
  want: 'y necesito',
  startWith: 'Empezaría por esto:',
  writeShort: 'Escribime',
  write: 'Escribime por WhatsApp',
  servicesTitle: 'Qué puedo hacer por vos',
  visit: 'Visitar usematchpoint.com',
  panelAlt: 'Panel web de Matchpoint',
  phoneAlt: 'App móvil de Matchpoint',
  playerTitle: 'Y el jugador, desde su teléfono',
  tryIt: 'Quiero probarlo',
  contactTitle: 'Hablemos',
  place: 'Buenos Aires',
}

const message = (business: string, need: string) => `Hola Luis, tengo ${business} y necesito ${need}. ¿Lo charlamos?`

export const es = { hero, businesses, needs, services, matchpoint, vision, demo, fit, cost, work, ui, message }
export type Content = typeof es
