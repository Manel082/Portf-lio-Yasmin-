import { useRef, useState } from 'react'
import Modal from './Modal.jsx'
import { api } from '../lib/api.js'
import { usePortfolio } from '../lib/contexto.jsx'

const CAMPOS = [
  ['nome', 'Nome completo'],
  ['apelido', 'Como prefere ser chamada (opcional)'],
  ['serie', 'Série'],
  ['turma', 'Turma'],
  ['curso', 'Curso técnico'],
  ['itinerario', 'Itinerário formativo'],
  ['ano_letivo', 'Ano letivo'],
  ['escola', 'Escola / unidade'],
]

export default function FormPerfil({ aoFechar }) {
  const { perfil, recarregar, notificar } = usePortfolio()
  const [d, setD] = useState({ ...perfil })
  const [salvando, setSalvando] = useState(false)
  const [enviandoFoto, setEnviandoFoto] = useState(false)
  const [erro, setErro] = useState('')
  const entrada = useRef(null)

  const muda = (campo) => (e) => setD((v) => ({ ...v, [campo]: e.target.value }))

  async function trocarFoto(e) {
    const f = e.target.files?.[0]
    e.target.value = ''
    if (!f) return
    setEnviandoFoto(true)
    try {
      const url = await api.uploadImagem(f)
      setD((v) => ({ ...v, foto_url: url }))
    } catch (err) {
      setErro(err.message)
    } finally {
      setEnviandoFoto(false)
    }
  }

  async function salvar(e) {
    e?.preventDefault()
    if (!d.nome?.trim()) return setErro('O nome não pode ficar vazio.')
    setSalvando(true)
    setErro('')
    try {
      await api.savePerfil(d)
      await recarregar()
      notificar('Perfil atualizado.')
      aoFechar()
    } catch (err) {
      setErro(err.message)
    } finally {
      setSalvando(false)
    }
  }

  return (
    <Modal
      largo
      titulo="Editar perfil e apresentação"
      aoFechar={aoFechar}
      rodape={
        <>
          {erro && <p className="erro-campo">{erro}</p>}
          <button type="button" className="botao botao--fantasma" onClick={aoFechar}>Cancelar</button>
          <button type="submit" form="form-perfil" className="botao" disabled={salvando || enviandoFoto}>
            {salvando ? 'Salvando…' : 'Salvar'}
          </button>
        </>
      }
    >
      <form id="form-perfil" className="form" onSubmit={salvar}>
        <div className="form__foto">
          <div className="form__foto-previa">
            {d.foto_url ? <img src={d.foto_url} alt="" /> : <span>Sem foto</span>}
          </div>
          <div>
            <p className="form__dica">
              Use uma foto sua ou uma imagem que represente você. Sem foto, o site mostra uma ilustração.
            </p>
            <div className="form__botoes">
              <button type="button" className="botao botao--suave" onClick={() => entrada.current?.click()} disabled={enviandoFoto}>
                {enviandoFoto ? 'Enviando…' : d.foto_url ? 'Trocar foto' : 'Enviar foto'}
              </button>
              {d.foto_url && (
                <button type="button" className="botao botao--fantasma" onClick={() => setD((v) => ({ ...v, foto_url: '' }))}>
                  Remover
                </button>
              )}
            </div>
            <input ref={entrada} type="file" accept="image/*" hidden onChange={trocarFoto} />
          </div>
        </div>

        <div className="form__grade">
          {CAMPOS.map(([campo, rotulo]) => (
            <label className="campo" key={campo}>
              <span>{rotulo}</span>
              <input value={d[campo] ?? ''} onChange={muda(campo)} />
            </label>
          ))}
        </div>

        <label className="campo">
          <span>Apresentação (aparece no topo da página inicial)</span>
          <textarea
            rows={5}
            value={d.apresentacao ?? ''}
            onChange={muda('apresentacao')}
            placeholder="Conte em poucas linhas quem você é, do que gosta e o que este portfólio mostra."
          />
        </label>

        <div className="form__grade">
          <label className="campo">
            <span>E-mail de contato</span>
            <input type="email" value={d.email ?? ''} onChange={muda('email')} />
          </label>
          <label className="campo">
            <span>GitHub</span>
            <input value={d.github_url ?? ''} onChange={muda('github_url')} placeholder="https://github.com/usuario" />
          </label>
          <label className="campo">
            <span>LinkedIn</span>
            <input value={d.linkedin_url ?? ''} onChange={muda('linkedin_url')} placeholder="https://linkedin.com/in/usuario" />
          </label>
        </div>
      </form>
    </Modal>
  )
}
