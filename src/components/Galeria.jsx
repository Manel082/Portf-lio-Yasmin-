import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

export default function Galeria({ imagens }) {
  const [aberta, setAberta] = useState(null)
  const fechar = useCallback(() => setAberta(null), [])
  const passo = useCallback(
    (d) => setAberta((i) => (i === null ? i : (i + d + imagens.length) % imagens.length)),
    [imagens.length],
  )

  useEffect(() => {
    if (aberta === null) return
    const tecla = (e) => {
      if (e.key === 'Escape') fechar()
      if (e.key === 'ArrowRight') passo(1)
      if (e.key === 'ArrowLeft') passo(-1)
    }
    document.addEventListener('keydown', tecla)
    document.body.classList.add('travado')
    return () => {
      document.removeEventListener('keydown', tecla)
      document.body.classList.remove('travado')
    }
  }, [aberta, fechar, passo])

  const classe = imagens.length === 1 ? 'galeria galeria--uma' : imagens.length === 2 ? 'galeria galeria--duas' : 'galeria'

  return (
    <>
      <div className={classe}>
        {imagens.map((img, i) => (
          <figure key={img.url + i}>
            <button className="galeria__item" onClick={() => setAberta(i)} aria-label={`Ampliar imagem ${i + 1}`}>
              <img src={img.url} alt={img.legenda || ''} loading="lazy" />
            </button>
            {img.legenda && <figcaption>{img.legenda}</figcaption>}
          </figure>
        ))}
      </div>

      {aberta !== null &&
        createPortal(
          <div className="lightbox" role="dialog" aria-modal="true" onClick={fechar}>
            <figure onClick={(e) => e.stopPropagation()}>
              <img src={imagens[aberta].url} alt={imagens[aberta].legenda || ''} />
              {imagens[aberta].legenda && <figcaption>{imagens[aberta].legenda}</figcaption>}
            </figure>
            <button className="lightbox__fechar" onClick={fechar} aria-label="Fechar">✕</button>
            {imagens.length > 1 && (
              <>
                <button className="lightbox__seta lightbox__seta--esq" onClick={(e) => { e.stopPropagation(); passo(-1) }} aria-label="Anterior">‹</button>
                <button className="lightbox__seta lightbox__seta--dir" onClick={(e) => { e.stopPropagation(); passo(1) }} aria-label="Próxima">›</button>
                <span className="lightbox__contador">{aberta + 1} / {imagens.length}</span>
              </>
            )}
          </div>,
          document.body,
        )}
    </>
  )
}
