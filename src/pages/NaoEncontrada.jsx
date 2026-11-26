import { Link } from 'react-router-dom'

export default function NaoEncontrada() {
  return (
    <div className="container vazio-grande">
      <p className="sobretitulo">Erro 404</p>
      <h1 className="titulo-secao">Página não encontrada</h1>
      <p>O endereço pode ter mudado.</p>
      <Link to="/" className="botao">Voltar para o início</Link>
    </div>
  )
}
