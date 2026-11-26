import { useState } from 'react'

export default function BlocoCodigo({ codigo, linguagem }) {
  const [copiado, setCopiado] = useState(false)

  async function copiar() {
    try {
      await navigator.clipboard.writeText(codigo)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 1800)
    } catch { /* navegador sem permissão */ }
  }

  return (
    <div className="codigo">
      <div className="codigo__topo">
        <span>{linguagem || 'Código'}</span>
        <button onClick={copiar}>{copiado ? 'Copiado' : 'Copiar'}</button>
      </div>
      <pre><code>{codigo}</code></pre>
    </div>
  )
}
