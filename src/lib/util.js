export const ROTULO_CURTO = {
  'quem-sou-eu': 'Quem Sou Eu',
  'fundamentos-teoricos': 'Fundamentos',
  'participacao-nas-aulas': 'Participação',
  'projetos-e-trabalhos': 'Projetos',
  'reflexao-critica': 'Reflexão',
  'conexoes-interdisciplinares': 'Conexões',
  'aprendizados-para-a-vida': 'Aprendizados',
}

export const numero = (n) => String(n).padStart(2, '0')

export function primeiroNome(nome = '') {
  return nome.trim().split(/\s+/)[0] || ''
}

export function iniciais(nome = '') {
  const partes = nome.trim().split(/\s+/).filter(Boolean)
  if (!partes.length) return 'P'
  return (partes[0][0] + (partes.length > 1 ? partes[partes.length - 1][0] : '')).toUpperCase()
}

export function formatarData(iso) {
  if (!iso) return ''
  const [a, m, d] = String(iso).slice(0, 10).split('-')
  if (!a || !m || !d) return ''
  const meses = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
  return `${Number(d)} ${meses[Number(m) - 1]} ${a}`
}

export function plural(n, um, varios) {
  return `${n} ${n === 1 ? um : varios}`
}

// Converte links de YouTube, Google Drive e Vimeo em endereço de incorporação.
export function embedDeVideo(url = '') {
  const u = url.trim()
  if (!u) return null
  let m = u.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/)
  if (m) return { tipo: 'iframe', src: `https://www.youtube.com/embed/${m[1]}` }
  m = u.match(/drive\.google\.com\/file\/d\/([\w-]+)/)
  if (m) return { tipo: 'iframe', src: `https://drive.google.com/file/d/${m[1]}/preview` }
  m = u.match(/vimeo\.com\/(\d+)/)
  if (m) return { tipo: 'iframe', src: `https://player.vimeo.com/video/${m[1]}` }
  if (/\.(mp4|webm|ogg)(\?|$)/i.test(u)) return { tipo: 'video', src: u }
  return { tipo: 'link', src: u }
}

export function urlSegura(url = '') {
  const u = url.trim()
  if (!u) return ''
  if (/^https?:\/\//i.test(u)) return u
  if (/^[\w.-]+\.[a-z]{2,}/i.test(u)) return `https://${u}`
  return ''
}
