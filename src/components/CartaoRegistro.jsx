import { useState } from 'react'
import Galeria from './Galeria.jsx'
import Video from './Video.jsx'
import BlocoCodigo from './BlocoCodigo.jsx'
import TextoRico from './TextoRico.jsx'
import { formatarData, urlSegura } from '../lib/util.js'

export default function CartaoRegistro({ registro: r, editando, aoEditar, aoExcluir }) {
  const [confirmar, setConfirmar] = useState(false)
  const link = urlSegura(r.link_url)
  const meta = [
    r.bimestre ? `${r.bimestre}º bimestre` : null,
    r.disciplina || null,
    r.data_registro ? formatarData(r.data_registro) : null,
  ].filter(Boolean)

  return (
    <article className="registro">
      {(r.titulo || meta.length > 0) && (
        <header className="registro__topo">
          {meta.length > 0 && (
            <ul className="registro__meta">
              {meta.map((m) => <li key={m}>{m}</li>)}
            </ul>
          )}
          {r.titulo && <h3 className="registro__titulo">{r.titulo}</h3>}
        </header>
      )}

      {r.texto && <TextoRico texto={r.texto} />}

      {r.imagens.length > 0 && <Galeria imagens={r.imagens} />}

      {r.video_url && <Video url={r.video_url} />}

      {r.codigo && <BlocoCodigo codigo={r.codigo} linguagem={r.linguagem} />}

      {(r.tecnologias.length > 0 || link) && (
        <footer className="registro__rodape">
          {r.tecnologias.length > 0 && (
            <ul className="tags">
              {r.tecnologias.map((t) => <li key={t}>{t}</li>)}
            </ul>
          )}
          {link && (
            <a className="botao botao--pequeno" href={link} target="_blank" rel="noreferrer">
              {r.link_rotulo || 'Abrir link'} ↗
            </a>
          )}
        </footer>
      )}

      {editando && (
        <div className="registro__edicao">
          {confirmar ? (
            <>
              <span>Apagar este registro?</span>
              <button className="perigo" onClick={aoExcluir}>Sim, apagar</button>
              <button onClick={() => setConfirmar(false)}>Não</button>
            </>
          ) : (
            <>
              <button onClick={aoEditar}>Editar</button>
              <button className="perigo" onClick={() => setConfirmar(true)}>Apagar</button>
            </>
          )}
        </div>
      )}
    </article>
  )
}
