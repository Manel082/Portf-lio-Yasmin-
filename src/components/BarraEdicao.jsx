import { Link, useNavigate } from 'react-router-dom'
import { api, MODO_DEMO } from '../lib/api.js'
import { usePortfolio } from '../lib/contexto.jsx'

export default function BarraEdicao() {
  const { sessao } = usePortfolio()
  const navegar = useNavigate()
  if (!sessao) return null

  async function sair() {
    await api.sair()
    navegar('/')
  }

  return (
    <div className={`barra-edicao ${sessao.admin ? '' : 'barra-edicao--alerta'}`}>
      <div className="container barra-edicao__conteudo">
        <span>
          {sessao.admin
            ? MODO_DEMO
              ? 'Modo edição (demonstração: salva só neste navegador)'
              : 'Modo edição ativo. As mudanças aparecem para todo mundo.'
            : 'Sua conta entrou, mas ainda não tem permissão para editar.'}
        </span>
        <span className="barra-edicao__acoes">
          {!MODO_DEMO && <Link to="/entrar" className="barra-edicao__sair">Trocar senha</Link>}
          <button className="barra-edicao__sair" onClick={sair}>Sair</button>
        </span>
      </div>
    </div>
  )
}
