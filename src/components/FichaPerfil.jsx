import { usePortfolio } from '../lib/contexto.jsx'
import { iniciais } from '../lib/util.js'

export default function FichaPerfil({ editando, aoEditar }) {
  const { perfil: p } = usePortfolio()
  if (!p) return null

  const itens = [
    ['Nome', p.nome],
    ['Série', p.serie],
    ['Turma', p.turma],
    ['Curso', p.curso],
    ['Itinerário formativo', p.itinerario],
    ['Ano letivo', p.ano_letivo],
    ['Escola', p.escola],
  ].filter(([, v]) => v)

  return (
    <section id="identificacao" className="subtitulo">
      <header className="subtitulo__cabeca">
        <span className="subtitulo__num">1.0</span>
        <h2>Identificação</h2>
      </header>
      <div className="ficha">
        <div className="ficha__foto">
          {p.foto_url ? <img src={p.foto_url} alt="" /> : <span>{iniciais(p.nome)}</span>}
        </div>
        <dl className="ficha__dados">
          {itens.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      {editando && (
        <button className="adicionar" onClick={aoEditar}>Editar identificação e foto</button>
      )}
    </section>
  )
}
