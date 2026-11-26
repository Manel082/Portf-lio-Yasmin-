import { useState } from 'react'
import Modal from './Modal.jsx'

// Formulário de dois campos (título + texto), usado para seções e subtítulos.
export default function FormSimples({ titulo, rotulo1, rotulo2, valor1 = '', valor2 = '', obrigatorio1 = true, aoFechar, aoSalvar }) {
  const [a, setA] = useState(valor1)
  const [b, setB] = useState(valor2)
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState('')

  async function salvar(e) {
    e.preventDefault()
    if (obrigatorio1 && !a.trim()) return setErro(`Preencha “${rotulo1}”.`)
    setSalvando(true)
    setErro('')
    try {
      await aoSalvar(a.trim(), b.trim())
    } catch (err) {
      setErro(err.message)
      setSalvando(false)
    }
  }

  return (
    <Modal
      titulo={titulo}
      aoFechar={aoFechar}
      rodape={
        <>
          {erro && <p className="erro-campo">{erro}</p>}
          <button type="button" className="botao botao--fantasma" onClick={aoFechar}>Cancelar</button>
          <button type="submit" form="form-simples" className="botao" disabled={salvando}>
            {salvando ? 'Salvando…' : 'Salvar'}
          </button>
        </>
      }
    >
      <form id="form-simples" className="form" onSubmit={salvar}>
        <label className="campo">
          <span>{rotulo1}</span>
          <input value={a} onChange={(e) => setA(e.target.value)} />
        </label>
        <label className="campo">
          <span>{rotulo2}</span>
          <textarea rows={4} value={b} onChange={(e) => setB(e.target.value)} />
        </label>
      </form>
    </Modal>
  )
}
