import { useState } from 'react'
import Modal from './Modal.jsx'
import EditorImagens from './EditorImagens.jsx'
import { api } from '../lib/api.js'
import { usePortfolio } from '../lib/contexto.jsx'
import { DISCIPLINAS_SUGERIDAS } from '../data/seed.js'

const VAZIO = {
  titulo: '',
  bimestre: null,
  disciplina: '',
  data_registro: '',
  texto: '',
  imagens: [],
  video_url: '',
  link_url: '',
  link_rotulo: '',
  codigo: '',
  linguagem: '',
  tecnologias: [],
}

export default function FormRegistro({ registro, subtitulo, bimestral, bimestrePadrao, extrasAbertos, aoFechar, aoSalvar }) {
  const { notificar } = usePortfolio()
  const [d, setD] = useState(() => ({
    ...VAZIO,
    bimestre: bimestral ? bimestrePadrao ?? null : null,
    ...registro,
    subtitulo_id: registro?.subtitulo_id ?? subtitulo.id,
  }))
  const [tecTexto, setTecTexto] = useState((registro?.tecnologias ?? []).join(', '))
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState('')

  const temExtras = !!(d.video_url || d.link_url || d.codigo || (d.tecnologias ?? []).length)
  const muda = (campo) => (e) => setD((v) => ({ ...v, [campo]: e.target.value }))

  async function salvar(e) {
    e?.preventDefault()
    if (!d.titulo.trim() && !d.texto.trim() && !d.imagens.length) {
      setErro('Escreva um título, um texto ou adicione pelo menos uma foto.')
      return
    }
    setSalvando(true)
    setErro('')
    try {
      await api.saveRegistro({
        ...d,
        titulo: d.titulo.trim(),
        bimestre: d.bimestre ? Number(d.bimestre) : null,
        data_registro: d.data_registro || null,
        tecnologias: tecTexto.split(',').map((t) => t.trim()).filter(Boolean),
      })
      notificar(registro?.id ? 'Registro atualizado.' : 'Registro adicionado.')
      aoSalvar()
    } catch (err) {
      setErro(err.message)
    } finally {
      setSalvando(false)
    }
  }

  return (
    <Modal
      largo
      titulo={registro?.id ? 'Editar registro' : `Novo registro em “${subtitulo.titulo}”`}
      aoFechar={aoFechar}
      rodape={
        <>
          {erro && <p className="erro-campo">{erro}</p>}
          <button type="button" className="botao botao--fantasma" onClick={aoFechar}>Cancelar</button>
          <button type="submit" form="form-registro" className="botao" disabled={salvando}>
            {salvando ? 'Salvando…' : 'Salvar'}
          </button>
        </>
      }
    >
      <form id="form-registro" className="form" onSubmit={salvar}>
        {subtitulo.dica && <p className="form__dica">{subtitulo.dica}</p>}

        <label className="campo">
          <span>Título</span>
          <input value={d.titulo} onChange={muda('titulo')} placeholder="Ex.: Protótipo de robô seguidor de linha" />
        </label>

        <div className="form__linha">
          {bimestral && (
            <label className="campo">
              <span>Bimestre</span>
              <select value={d.bimestre ?? ''} onChange={muda('bimestre')}>
                <option value="">Sem bimestre</option>
                <option value="1">1º bimestre</option>
                <option value="2">2º bimestre</option>
                <option value="3">3º bimestre</option>
                <option value="4">4º bimestre</option>
              </select>
            </label>
          )}
          <label className="campo">
            <span>Disciplina / UC</span>
            <input list="lista-disciplinas" value={d.disciplina ?? ''} onChange={muda('disciplina')} placeholder="Ex.: Banco de Dados" />
            <datalist id="lista-disciplinas">
              {DISCIPLINAS_SUGERIDAS.map((x) => <option key={x} value={x} />)}
            </datalist>
          </label>
          <label className="campo">
            <span>Data</span>
            <input type="date" value={d.data_registro ?? ''} onChange={muda('data_registro')} />
          </label>
        </div>

        <label className="campo">
          <span>Texto</span>
          <textarea
            rows={9}
            value={d.texto ?? ''}
            onChange={muda('texto')}
            placeholder="Escreva com suas palavras. Deixe uma linha em branco para começar outro parágrafo."
          />
        </label>

        <div className="campo">
          <span>Fotos e prints</span>
          <EditorImagens valor={d.imagens ?? []} aoMudar={(imagens) => setD((v) => ({ ...v, imagens }))} />
        </div>

        <details className="form__extras" open={extrasAbertos || temExtras}>
          <summary>Vídeo, link, código e tecnologias</summary>
          <div className="form__extras-corpo">

          <label className="campo">
            <span>Link de vídeo (YouTube, Google Drive ou Vimeo)</span>
            <input value={d.video_url ?? ''} onChange={muda('video_url')} placeholder="https://youtu.be/…" />
          </label>

          <div className="form__linha">
            <label className="campo campo--largo">
              <span>Link (GitHub, relatório, apresentação…)</span>
              <input value={d.link_url ?? ''} onChange={muda('link_url')} placeholder="https://github.com/…" />
            </label>
            <label className="campo">
              <span>Texto do botão</span>
              <input value={d.link_rotulo ?? ''} onChange={muda('link_rotulo')} placeholder="Ver repositório" />
            </label>
          </div>

          <label className="campo">
            <span>Tecnologias (separe por vírgula)</span>
            <input value={tecTexto} onChange={(e) => setTecTexto(e.target.value)} placeholder="React, Node.js, PostgreSQL" />
          </label>

          <div className="form__linha">
            <label className="campo">
              <span>Linguagem do código</span>
              <input value={d.linguagem ?? ''} onChange={muda('linguagem')} placeholder="JavaScript, SQL, Python…" />
            </label>
          </div>
          <label className="campo">
            <span>Trecho de código</span>
            <textarea
              className="codigo-entrada"
              rows={8}
              spellCheck={false}
              value={d.codigo ?? ''}
              onChange={muda('codigo')}
              placeholder="Cole aqui o código"
            />
          </label>
          </div>
        </details>
      </form>
    </Modal>
  )
}
