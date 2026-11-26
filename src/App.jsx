import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Cabecalho from './components/Cabecalho.jsx'
import Rodape from './components/Rodape.jsx'
import BarraEdicao from './components/BarraEdicao.jsx'
import Inicio from './pages/Inicio.jsx'
import Secao from './pages/Secao.jsx'
import Entrar from './pages/Entrar.jsx'
import NaoEncontrada from './pages/NaoEncontrada.jsx'
import { usePortfolio } from './lib/contexto.jsx'

export default function App() {
  const { pathname } = useLocation()
  const { perfil } = usePortfolio()

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])

  useEffect(() => {
    if (perfil?.nome) document.title = `Portfólio · ${perfil.nome}`
  }, [perfil?.nome])

  return (
    <div className="app">
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <BarraEdicao />
      <Cabecalho />
      <main id="conteudo">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/secao/:id" element={<Secao />} />
          <Route path="/entrar" element={<Entrar />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Rodape />
    </div>
  )
}
