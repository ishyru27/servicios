const file = (name: string) => import.meta.env.BASE_URL + name

export const chat = (message: string) =>
  `https://wa.me/${import.meta.env.VITE_WHATSAPP}?text=${encodeURIComponent(message)}`

export const hero = {
  name: 'Luis Carvajal Salazar',
  title: 'Software a medida para tu club, tu local o tu empresa',
  text: 'Te ayudo a responder WhatsApp, vender por internet y dejar de cargar todo dos veces. Vos me contás el problema y yo construyo la solución.',
  photo: file('luis-carvajal-cancha.webp'),
}

export const businesses = ['un club', 'un local', 'un consultorio', 'una empresa']

export const needs = [
  { label: 'responder WhatsApp', start: 'Un asistente que contesta las preguntas de siempre y toma turnos. Cuando hace falta una persona, te pasa la charla.' },
  { label: 'conectar Mercado Libre', start: 'Stock, precios y ventas al día entre Mercado Libre y tu sistema, empezando por los productos que más vendés.' },
  { label: 'ordenar los turnos', start: 'Un calendario único, donde tus clientes reservan solos y vos ves todo el día en una pantalla.' },
  { label: 'dejar las planillas', start: 'Pasar tu planilla más usada a un sistema simple, donde cada persona del equipo ve lo suyo.' },
  { label: 'vender por internet', start: 'Un catálogo con pedidos en línea, y después lo que haga falta para cobrar y entregar.' },
  { label: 'tener una app', start: 'Una primera versión con la función que más se va a usar, para probarla con gente real.' },
]

export const services = [
  { name: 'WhatsApp con IA', text: 'Un asistente que responde consultas, da turnos y reserva a cualquier hora. En Matchpoint ya consulta horarios y reserva canchas.' },
  { name: 'Mercado Libre y tu sistema', text: 'Publicaciones, stock, precios y ventas sincronizados con el sistema que ya usás.' },
  { name: 'Aplicaciones web', text: 'Paneles de gestión, reservas, cobros y portales para tus clientes, hechos a la medida de cómo trabajás.' },
  { name: 'Apps móviles', text: 'Para Android y iPhone, conectadas con tu sistema.' },
  { name: 'Cámaras que miden', text: 'Video analizado en el propio teléfono para seguir una pelota, contar o medir.' },
]

export const matchpoint = {
  lead: 'Así se ve un club que trabaja con un solo sistema',
  text: 'Matchpoint es la plataforma que creé para clubes de tenis y pádel. Junta reservas, torneos, clases y pagos, y cada persona entra con su cuenta.',
  url: 'https://usematchpoint.com/inicio',
  panels: [
    { src: file('matchpoint-club.webp'), name: 'El club', text: 'Ve todas las canchas del día en una pantalla y sabe qué falta confirmar.' },
    { src: file('matchpoint-profesor.webp'), name: 'El profesor', text: 'Organiza sus clases, toma asistencia y las suspende si llueve.' },
  ],
  phones: [
    { src: file('matchpoint-app-inicio.jpg'), name: 'Elige cómo jugar', text: 'Con cancha reservada o buscando rival.' },
    { src: file('matchpoint-app-red.jpg'), name: 'Desafía a su gente', text: 'Amigos y rivales con su nivel, a un toque.' },
    { src: file('matchpoint-app-club.jpg'), name: 'Reserva la cancha', text: 'Compara superficies y precios sin llamar al club.' },
  ],
}

export const vision = {
  lead: 'Medir un entrenamiento solo con un teléfono',
  text: 'Es mi propuesta para clubes y profesores. La app reconoce la cancha, sigue la pelota y busca contar golpes y piques y estimar la velocidad, sin instalar cámaras.',
  note: 'Hoy es un prototipo para Android. Si querés probarlo en tu club, escribime.',
  message: 'Hola Luis, me interesa probar Tennis Vision. ¿Lo charlamos?',
  shots: [
    { src: file('swift-vision-1.jpg'), text: 'Se marcan las esquinas' },
    { src: file('swift-vision-2.jpg'), text: 'La cancha queda calibrada' },
  ],
}

export const me = {
  title: 'Hablás directo conmigo',
  lead: 'Soy Luis: venezolano, vivo en Argentina desde 2017 y juego al tenis cada vez que puedo.',
  text: 'Me gusta sentarme a entender cómo trabajás antes de escribir una línea de código. El que te escucha es el mismo que lo construye.',
  photo: file('luis-tenis.webp'),
}
