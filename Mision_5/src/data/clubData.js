const officialBlueLockAssets = 'https://tv.bluelock-pr.com/tv2nd/wp-content'
const characterPortrait = (filename, version = '?202406=') => `${officialBlueLockAssets}/themes/bluelock-tv2nd-theme/_assets/images/char/detail/${filename}${version}`

export const blueLockSeasonTwoKeyVisual = `${officialBlueLockAssets}/uploads/2024/05/key540530-566x800.jpg`
export const blueLockOfficialPage = 'https://tv.bluelock-pr.com/tv2nd/'

export const navigation = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'El equipo', href: '#equipo' },
  { label: 'Partidos', href: '#partidos' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Contacto', href: '#contacto' },
]

export const nextMatch = {
  competition: 'PRÓXIMO PARTIDO',
  home: 'Los Chavales FC',
  away: 'Barça',
  date: 'Domingo, 6 de diciembre de 2026',
  time: '21:00',
  venue: 'Lugar por confirmar',
  note: 'Partido indicado por el equipo.',
}

export const players = [
  { number: '15', first: 'Yoichi', last: 'Isagi', position: 'DELANTERO', photo: characterPortrait('isagi_.png', '') },
  { number: '01', first: 'Rin', last: 'Itoshi', position: 'DELANTERO', photo: characterPortrait('itoshi-r.png') },
  { number: '07', first: 'Seishiro', last: 'Nagi', position: 'DELANTERO', photo: characterPortrait('nagi.png') },
  { number: '16', first: 'Meguru', last: 'Bachira', position: 'EXTREMO', photo: characterPortrait('bachira.png') },
  { number: '44', first: 'Hyoma', last: 'Chigiri', position: 'EXTREMO', photo: characterPortrait('chigiri.png') },
  { number: '88', first: 'Gin', last: 'Gagamaru', position: 'PORTERO', photo: characterPortrait('gagamaru.png') },
]

export const gallery = [
  { title: 'El equipo Blue Lock', category: 'TEMPORADA 2', photo: blueLockSeasonTwoKeyVisual, span: 'md:col-span-2 md:row-span-2', poster: true },
  { title: 'Yoichi Isagi', category: 'DELANTERO', photo: players[0].photo, span: '', poster: false },
  { title: 'Rin Itoshi', category: 'DELANTERO', photo: players[1].photo, span: '', poster: false },
  { title: 'Meguru Bachira', category: 'EXTREMO', photo: players[3].photo, span: 'md:col-span-2', poster: false },
]

export const stats = [
  { value: '07', label: 'PARTIDOS JUGADOS' },
  { value: '01', label: 'VICTORIA' },
  { value: '06', label: 'DERROTAS' },
  { value: '05', label: 'GOLES' },
]
