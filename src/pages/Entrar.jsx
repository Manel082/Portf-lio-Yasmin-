import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, MODO_DEMO } from '../lib/api.js'
import { usePortfolio } from '../lib/contexto.jsx'

export default function Entrar() {
  const { sessao } = usePortfolio()
  const navegar = useNavigate()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState('')

  async function entrar(e) {
    e.preventDefault()
    setEnviando(true)
    setErro('')
    try {
      await api.entrar(email.trim(), senha)
      navegar('/')
    } catch (err) {
      setErro(err.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="container entrar">
      <div className="entrar__caixa">
        <p className="sobretitulo">Área de edição</p>
        <h1 className="titulo-secao">Entrar para editar o portfólio</h1>

        {sessao ? (
          <p>Você já entrou. Volte para qualquer página e use os botões de edição.</p>
        ) : MODO_DEMO ? (
          <>
            <p>
              O site está rodando sem banco de dados. No modo demonstração, o que você escrever fica salvo só neste
              navegador. Para publicar de verdade, siga o README e conecte o Supabase.
            </p>
            <button className="botao" onClick={async () => { await api.entrar(); navegar('/') }}>
              Entrar no modo demonstração
            </button>
          </>
        ) : (
          <form className="form" onSubmit={entrar}>
            <label className="campo">
              <span>E-mail</span>
              <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </label>
            <label className="campo">
              <span>Senha</span>
              <input type="password" autoComplete="current-password" value={senha} onChange={(e) => setSenha(e.target.value)} required />
            </label>
            {erro && <p className="erro-campo">{erro}</p>}
            <button className="botao" disabled={enviando}>{enviando ? 'Entrando…' : 'Entrar'}</button>
          </form>
        )}
      </div>
    </div>
  )
}
