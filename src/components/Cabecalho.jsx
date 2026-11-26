import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { usePortfolio } from '../lib/contexto.jsx'
import { ROTULO_CURTO, iniciais } from '../lib/util.js'

export default function Cabecalho() {
  const { secoes, perfil } = usePortfolio()
  const [aberto, setAberto] = useState(false)
  const [topo, setTopo] = useState(null)
  const ref = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => setAberto(false), [pathname])

  useEffect(() => {
    document.body.classList.toggle('travado', aberto)
    if (aberto && ref.current) setTopo(Math.round(ref.current.getBoundingClientRect().bottom))
  }, [aberto])

  return (
    <header className="cabecalho" ref={ref}>
      <div className="cabecalho__barra container">
        <Link to="/" className="marca" aria-label="Página inicial">
          <span className="marca__selo">{iniciais(perfil?.nome)}</span>
          <span className="marca__texto">
            <strong>Meu Portfólio</strong>
            <small>SESI · SENAI</small>
          </span>
        </Link>

        <button
          className="menu-botao"
          aria-expanded={aberto}
          aria-controls="menu-principal"
          onClick={() => setAberto((v) => !v)}
        >
          <span className="menu-botao__linhas" aria-hidden="true" />
          <span className="sr">{aberto ? 'Fechar menu' : 'Abrir menu'}</span>
        </button>

        <nav id="menu-principal" className={`menu ${aberto ? 'menu--aberto' : ''}`}
          style={aberto && topo ? { top: topo } : undefined}
          aria-label="Seções"
        >
          <NavLink to="/" end className="menu__link">
            Início
          </NavLink>
          {secoes.map((s) => (
            <NavLink key={s.id} to={`/secao/${s.id}`} className="menu__link">
              <span className="menu__num">{s.ordem}</span>
              <span className="menu__curto">{ROTULO_CURTO[s.id] ?? s.titulo}</span>
              <span className="menu__longo">{s.titulo}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
