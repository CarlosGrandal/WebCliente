export const navigation = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'El equipo', href: '#equipo' },
  { label: 'Partidos', href: '#partidos' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Contacto', href: '#contacto' },
]

export const nextMatch = {
  competition: 'PRÓXIMO ENCUENTRO · PARTIDO DE DEMOSTRACIÓN',
  home: 'Los Chavales FC',
  away: 'Atlético del Barrio',
  date: 'Sábado, 12 de diciembre de 2026',
  time: '18:30',
  venue: 'Campo Municipal · Madrid',
  note: 'Datos ficticios de demostración. Sustitúyelos antes de publicar.',
}

export const players = [
  { number: '01', first: 'Dani', last: 'Serrano', position: 'PORTERO', photo: 'photo-1508098682722-e99c43a406b2' },
  { number: '04', first: 'Marcos', last: 'López', position: 'DEFENSA', photo: 'photo-1517466787929-bc90951d0974' },
  { number: '08', first: 'Álvaro', last: 'Martín', position: 'CENTROCAMPISTA', photo: 'photo-1526232761682-d26e03ac148e' },
  { number: '10', first: 'Javi', last: 'Navarro', position: 'DELANTERO', photo: 'photo-1574629810360-7efbbe195018' },
]

export const gallery = [
  { title: 'Día de partido', category: 'PARTIDO', photo: 'photo-1522778119026-d647f0596c20', span: 'md:col-span-2 md:row-span-2' },
  { title: 'Juntos, siempre', category: 'EQUIPO', photo: 'photo-1517466787929-bc90951d0974', span: '' },
  { title: 'En cada entrenamiento', category: 'ENTRENAMIENTO', photo: 'photo-1526232761682-d26e03ac148e', span: '' },
  { title: 'La alegría de marcar', category: 'CELEBRACIÓN', photo: 'photo-1574629810360-7efbbe195018', span: 'md:col-span-2' },
]

export const stats = [
  { value: '24', label: 'PARTIDOS JUGADOS' },
  { value: '16', label: 'VICTORIAS' },
  { value: '58', label: 'GOLES' },
  { value: '26/27', label: 'TEMPORADA' },
]

export const imageUrl = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`
