import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

export default function Modal({ titulo, aoFechar, children, rodape, largo = false }) {
  const caixa = useRef(null)

  useEffect(() => {
    const tecla = (e) => e.key === 'Escape' && aoFechar()
    document.addEventListener('keydown', tecla)
    document.body.classList.add('travado')
    caixa.current?.querySelector('input, textarea, select')?.focus()
    return () => {
      document.removeEventListener('keydown', tecla)
      document.body.classList.remove('travado')
    }
  }, [aoFechar])

  return createPortal(
    <div className="modal" role="dialog" aria-modal="true" aria-label={titulo}>
      <div className="modal__fundo" onClick={aoFechar} />
      <div className={`modal__caixa ${largo ? 'modal__caixa--largo' : ''}`} ref={caixa}>
        <div className="modal__topo">
          <h2>{titulo}</h2>
          <button className="icone-botao" onClick={aoFechar} aria-label="Fechar">✕</button>
        </div>
        <div className="modal__corpo">{children}</div>
        {rodape && <div className="modal__rodape">{rodape}</div>}
      </div>
    </div>,
    document.body,
  )
}
