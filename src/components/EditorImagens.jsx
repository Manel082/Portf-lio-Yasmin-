import { useRef, useState } from 'react'
import { api } from '../lib/api.js'

// Lista de imagens. valor = [{ url, legenda }]; a "legenda" é a descrição para leitores de tela (alt).
export default function EditorImagens({ valor, aoMudar }) {
  const entrada = useRef(null)
  const [enviando, setEnviando] = useState(0)
  const [erro, setErro] = useState('')

  async function escolher(e) {
    const arquivos = [...e.target.files]
    e.target.value = ''
    if (!arquivos.length) return
    setErro('')
    setEnviando(arquivos.length)
    const novas = []
    for (const f of arquivos) {
      try {
        novas.push({ url: await api.uploadImagem(f), legenda: '' })
      } catch (err) {
        setErro(err.message)
      }
      setEnviando((n) => n - 1)
    }
    aoMudar([...valor, ...novas])
  }

  const atualizar = (i, campos) => aoMudar(valor.map((img, j) => (j === i ? { ...img, ...campos } : img)))
  const remover = (i) => aoMudar(valor.filter((_, j) => j !== i))
  const mover = (i, d) => {
    const j = i + d
    if (j < 0 || j >= valor.length) return
    const copia = [...valor]
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
    aoMudar(copia)
  }

  return (
    <div className="editor-imagens stack-4">
      {valor.length > 0 && (
        <ul className="editor-imagens__lista">
          {valor.map((img, i) => (
            <li key={img.url + i} className="editor-imagens__item">
              <img src={img.url} alt="" />
              <div className="field">
                <label htmlFor={`img-${i}`}>O que a imagem mostra</label>
                <input id={`img-${i}`} value={img.legenda ?? ''} onChange={(e) => atualizar(i, { legenda: e.target.value })} />
                <div className="btn-row">
                  <button type="button" className="btn btn--secondary" onClick={() => mover(i, -1)} disabled={i === 0} aria-label="Mover a imagem para cima">↑</button>
                  <button type="button" className="btn btn--secondary" onClick={() => mover(i, 1)} disabled={i === valor.length - 1} aria-label="Mover a imagem para baixo">↓</button>
                  <button type="button" className="btn btn--secondary perigo" onClick={() => remover(i)}>Remover a imagem</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="btn-row">
        <button type="button" className="btn btn--secondary" onClick={() => entrada.current?.click()} disabled={enviando > 0}>
          {enviando > 0 ? `Enviando ${enviando}` : 'Adicionar imagens'}
        </button>
      </div>
      <input ref={entrada} type="file" accept="image/*" multiple hidden onChange={escolher} />
      {erro && <p className="field__error">{erro}</p>}
    </div>
  )
}
