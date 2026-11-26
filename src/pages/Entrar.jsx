import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, MODO_DEMO } from '../lib/api.js'
import { usePortfolio } from '../lib/contexto.jsx'

export default function Entrar() {
  const { sessao } = usePortfolio()

  return (
    <div className="container entrar">
      <div className="entrar__caixa">
        <p className="sobretitulo">Área de edição</p>
        {sessao && !MODO_DEMO ? <TrocarSenha /> : <Login />}
      </div>
    </div>
  )
}

function Login() {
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

  if (MODO_DEMO) {
    return (
      <>
        <h1 className="titulo-secao">Entrar para editar o portfólio</h1>
        <p>
          O site está rodando sem banco de dados. No modo demonstração, o que você escrever fica salvo só neste
          navegador. Para publicar de verdade, siga o README e conecte o Supabase.
        </p>
        <button className="botao" onClick={async () => { await api.entrar(); navegar('/') }}>
          Entrar no modo demonstração
        </button>
      </>
    )
  }

  return (
    <>
      <h1 className="titulo-secao">Entrar para editar o portfólio</h1>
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
    </>
  )
}

function TrocarSenha() {
  const { notificar } = usePortfolio()
  const navegar = useNavigate()
  const [nova, setNova] = useState('')
  const [repetir, setRepetir] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState('')

  async function salvar(e) {
    e.preventDefault()
    if (nova.length < 8) return setErro('Use pelo menos 8 caracteres.')
    if (nova !== repetir) return setErro('As duas senhas não são iguais.')
    setEnviando(true)
    setErro('')
    try {
      await api.trocarSenha(nova)
      notificar('Senha alterada.')
      navegar('/')
    } catch (err) {
      setErro(err.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <>
      <h1 className="titulo-secao">Trocar senha</h1>
      <p>Você já entrou. Se quiser, troque aqui a senha provisória por uma sua.</p>
      <form className="form" onSubmit={salvar}>
        <label className="campo">
          <span>Nova senha</span>
          <input type="password" autoComplete="new-password" value={nova} onChange={(e) => setNova(e.target.value)} required />
        </label>
        <label className="campo">
          <span>Repita a nova senha</span>
          <input type="password" autoComplete="new-password" value={repetir} onChange={(e) => setRepetir(e.target.value)} required />
        </label>
        {erro && <p className="erro-campo">{erro}</p>}
        <button className="botao" disabled={enviando}>{enviando ? 'Salvando…' : 'Salvar nova senha'}</button>
      </form>
    </>
  )
}
