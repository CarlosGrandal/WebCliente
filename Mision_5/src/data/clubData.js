const officialBlueLockAssets = 'https://tv.bluelock-pr.com/tv2nd/wp-content'
export const blueLockSeasonTwoKeyVisual = `${officialBlueLockAssets}/uploads/2024/05/key540530-566x800.jpg`
export const blueLockTeamStill = 'https://butwhytho.net/wp-content/uploads/2024/11/Blue-Lock-Season-2-Episode-6-But-Why-Tho-2.jpg'
export const blueLockOfficialPage = 'https://tv.bluelock-pr.com/tv2nd/'
export const barcaCrest = 'https://upload.wikimedia.org/wikinews/en/4/47/FC_Barcelona_%28crest%29.svg'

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
  { number: '10', first: 'Rin', last: 'Itoshi', position: 'DELANTERO', photo: 'https://fwmedia.fandomwire.com/wp-content/uploads/2024/11/30144226/Screenshot-2024-12-01-010524.png', row: 1, column: 2 },
  { number: '08', first: 'Meguru', last: 'Bachira', position: 'MEDIO', photo: 'https://pbs.twimg.com/media/G1oVVkTXIAAV2YF.jpg', row: 2, column: 1 },
  { number: '09', first: 'Yoichi', last: 'Isagi', position: 'MEDIO', photo: 'https://times-abema.ismcdn.jp/mwimgs/c/5/1200w/img_c585592145f49524745aa68f211ef0661644757.jpg', row: 2, column: 2 },
  { number: '11', first: 'Seishiro', last: 'Nagi', position: 'MEDIO', photo: 'https://image.idntimes.com/post/20241216/untitled-7dd6c29b5a9f07692fef811067634292.png', row: 2, column: 3 },
  { number: '07', first: 'Hyoma', last: 'Chigiri', position: 'DEFENSA', photo: 'https://times-abema.ismcdn.jp/mwimgs/5/f/-/img_5fdaf38540d88000a7fda47a71fc84e6110020.jpg', row: 3, column: 1 },
  { number: '05', first: 'Reo', last: 'Mikage', position: 'DEFENSA', photo: 'https://ogre.natalie.mu/media/pp/bluelock-pr/bluelock-pr_scene11.jpg?imdensity=1&imwidth=1200', row: 3, column: 3 },
  { number: '01', first: 'Gin', last: 'Gagamaru', position: 'PORTERO', photo: 'https://statico.soapcentral.com/editor/2025/11/381a5-17629912895699.jpg?w=1460', row: 4, column: 2 },
]

export const gallery = [
  { title: 'Blue Lock vs. U-20', category: 'TEMPORADA 2', photo: blueLockSeasonTwoKeyVisual, span: 'md:col-span-2 md:row-span-2', poster: true },
  { title: 'La alineación', category: 'DÍA DE PARTIDO', photo: blueLockTeamStill, span: '', poster: true },
  { title: 'Jugar al límite', category: 'EN EL CAMPO', photo: players[0].photo, span: '', poster: true },
  { title: 'Todos a una', category: 'EL EQUIPO', photo: players[3].photo, span: 'md:col-span-2', poster: true },
]

export const stats = [
  { value: '07', label: 'PARTIDOS JUGADOS' },
  { value: '01', label: 'VICTORIA' },
  { value: '06', label: 'DERROTAS' },
  { value: '05', label: 'GOLES' },
]
