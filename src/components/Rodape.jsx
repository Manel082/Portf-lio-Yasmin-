import { Link } from 'react-router-dom'
import { usePortfolio } from '../lib/contexto.jsx'
import { urlSegura } from '../lib/util.js'

export default function Rodape() {
  const { perfil, secoes, sessao } = usePortfolio()
  const ano = perfil?.ano_letivo || new Date().getFullYear()

  return (
    <footer className="rodape">
      <div className="container rodape__grade">
        <div>
          <p className="rodape__nome">{perfil?.nome}</p>
          <p className="rodape__sub">
            {[perfil?.curso, perfil?.escola].filter(Boolean).join(' · ')}
          </p>
          <div className="rodape__links">
            {perfil?.email && <a href={`mailto:${perfil.email}`}>E-mail</a>}
            {urlSegura(perfil?.github_url) && (
              <a href={urlSegura(perfil.github_url)} target="_blank" rel="noreferrer">GitHub</a>
            )}
            {urlSegura(perfil?.linkedin_url) && (
              <a href={urlSegura(perfil.linkedin_url)} target="_blank" rel="noreferrer">LinkedIn</a>
            )}
          </div>
        </div>
        <nav aria-label="Seções no rodapé" className="rodape__nav">
          {secoes.map((s) => (
            <Link key={s.id} to={`/secao/${s.id}`}>
              {s.ordem}. {s.titulo}
            </Link>
          ))}
        </nav>
      </div>
      <div className="container rodape__base">
        <span>Portfólio Integrado Digital · {ano}</span>
        {!sessao && (
          <Link to="/entrar" className="rodape__entrar">Área de edição</Link>
        )}
      </div>
    </footer>
  )
}
