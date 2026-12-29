/** Lo que no cambia con el idioma. */
const file = (name: string) => import.meta.env.BASE_URL + name

export const chat = (message: string) =>
  `https://wa.me/${import.meta.env.VITE_WHATSAPP}?text=${encodeURIComponent(message)}`

export const matchpointUrl = 'https://usematchpoint.com/inicio'

export const images = {
  portrait: file('luis-carvajal-cancha.webp'),
  face: file('luis-cara.webp'),
  panels: ['matchpoint-club.webp', 'matchpoint-profesor.webp'].map(file),
  phones: ['matchpoint-app-inicio.jpg', 'matchpoint-app-red.jpg', 'matchpoint-app-club.jpg'].map(file),
  vision: ['swift-vision-1.jpg', 'swift-vision-2.jpg'].map(file),
}
