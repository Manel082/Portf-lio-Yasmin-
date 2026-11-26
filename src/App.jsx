import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Route, Routes, useLocation } from 'react-router-dom'
import Cabecalho from './components/Cabecalho.jsx'
import Rodape from './components/Rodape.jsx'
import BarraEdicao from './components/BarraEdicao.jsx'
import Inicio from './pages/Inicio.jsx'
import Secao from './pages/Secao.jsx'
import Entrar from './pages/Entrar.jsx'
import NaoEncontrada from './pages/NaoEncontrada.jsx'
import { usePortfolio } from './lib/contexto.jsx'
import { nomeCurto } from './lib/util.js'

export default function App() {
  const { pathname, hash } = useLocation()
  const { perfil, sessao } = usePortfolio()

  // troca de página: volta ao topo, ou vai até a âncora (/#partes)
  useEffect(() => {
    if (hash) {
      const alvo = document.getElementById(hash.slice(1))
      if (alvo) {
        alvo.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  useEffect(() => {
    if (perfil?.nome) {
      document.title = `${nomeCurto(perfil)}: portfólio do técnico em Informática, SESI/SENAI`
    }
  }, [perfil])

  useEffect(() => {
    document.body.classList.toggle('editando', !!sessao)
  }, [sessao])

  return createPortal(
    <>
      <Cabecalho />
      <main id="top">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/secao/:id" element={<Secao />} />
          <Route path="/entrar" element={<Entrar />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Rodape />
      <BarraEdicao />
    </>,
    document.body,
  )
}
