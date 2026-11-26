import { useState } from 'react'
import { Link } from 'react-router-dom'
import { usePortfolio } from '../lib/contexto.jsx'
import Ilustracao from '../components/Ilustracao.jsx'
import FormPerfil from '../components/FormPerfil.jsx'
import Carregando from '../components/Carregando.jsx'
import { numero, plural } from '../lib/util.js'

export default function Inicio() {
  const { perfil, secoes, editando, carregando, erro } = usePortfolio()
  const [editarPerfil, setEditarPerfil] = useState(false)

  if (carregando) return <Carregando />
  if (erro && !perfil) return <div className="container vazio-grande"><p>{erro}</p></div>

  const p = perfil ?? {}
  const turma = [p.serie, p.turma && `Turma ${p.turma}`].filter(Boolean).join(' · ')
  const apresentacao =
    p.apresentacao?.trim() ||
    `Estudante do ${p.serie || 'ensino médio'}${p.turma ? ` ${p.turma}` : ''} de ${p.curso || 'Informática'} no ${p.itinerario || 'Itinerário Integrado SESI/SENAI'}. Aqui estão os projetos, códigos, registros e reflexões do meu ano letivo de ${p.ano_letivo || new Date().getFullYear()}.`

  const total = secoes.reduce((s, x) => s + (x.total ?? 0), 0)

  return (
    <>
      <section className="hero">
        <div className="container hero__grade">
          <div className="hero__texto">
            <p className="sobretitulo">Portfólio anual · Ensino Médio</p>
            <h1 className="hero__titulo">
              Olá! Eu sou <span>{p.apelido?.trim() || p.nome}</span>
            </h1>
            <p className="hero__apresentacao">{apresentacao}</p>

            <ul className="chips">
              {turma && <li>{turma}</li>}
              {p.curso && <li>{p.curso}</li>}
              {p.itinerario && <li>{p.itinerario}</li>}
              {p.ano_letivo && <li>Ano letivo {p.ano_letivo}</li>}
            </ul>

            <div className="hero__acoes">
              <Link to="/secao/projetos-e-trabalhos" className="botao">Ver meus projetos</Link>
              <Link to="/secao/reflexao-critica" className="botao botao--suave">Minha reflexão crítica</Link>
              {editando && (
                <button className="botao botao--fantasma" onClick={() => setEditarPerfil(true)}>
                  Editar perfil
                </button>
              )}
            </div>
          </div>

          <div className="hero__imagem">
            {p.foto_url ? <img src={p.foto_url} alt={`Foto de ${p.nome}`} /> : <Ilustracao />}
          </div>
        </div>
      </section>

      <section className="container bloco">
        <div className="bloco__cabeca">
          <div>
            <p className="sobretitulo">Como este portfólio está organizado</p>
            <h2 className="titulo-secao">Sete partes, do começo ao fim do ano</h2>
          </div>
          <p className="bloco__resumo">
            {total > 0
              ? `${plural(total, 'registro publicado', 'registros publicados')} até agora.`
              : 'As seções estão sendo preenchidas ao longo do ano.'}
          </p>
        </div>

        <ol className="grade-secoes">
          {secoes.map((s) => (
            <li key={s.id}>
              <Link to={`/secao/${s.id}`} className="cartao-secao">
                <span className="cartao-secao__num">{numero(s.ordem)}</span>
                <span className="cartao-secao__selo">{s.periodicidade}</span>
                <h3>{s.titulo}</h3>
                <p>{s.descricao}</p>
                <span className="cartao-secao__pe">
                  {s.total > 0 ? plural(s.total, 'registro', 'registros') : 'Em construção'}
                  <span aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {editarPerfil && <FormPerfil aoFechar={() => setEditarPerfil(false)} />}
    </>
  )
}
