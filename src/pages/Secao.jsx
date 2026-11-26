import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api } from '../lib/api.js'
import { usePortfolio } from '../lib/contexto.jsx'
import { numero, plural } from '../lib/util.js'
import CartaoRegistro from '../components/CartaoRegistro.jsx'
import FormRegistro from '../components/FormRegistro.jsx'
import FormSimples from '../components/FormSimples.jsx'
import FormPerfil from '../components/FormPerfil.jsx'
import FichaPerfil from '../components/FichaPerfil.jsx'
import Carregando from '../components/Carregando.jsx'
import NaoEncontrada from './NaoEncontrada.jsx'

export default function Secao() {
  const { id } = useParams()
  const { secoes, editando, carregando, recarregar, notificar } = usePortfolio()
  const [registros, setRegistros] = useState([])
  const [carregandoRegs, setCarregandoRegs] = useState(true)
  const [bimestre, setBimestre] = useState(0)
  const [formReg, setFormReg] = useState(null) // { subtitulo, registro? }
  const [formSub, setFormSub] = useState(null) // { subtitulo? }
  const [formSecao, setFormSecao] = useState(false)
  const [formPerfil, setFormPerfil] = useState(false)
  const [apagarSub, setApagarSub] = useState(null)

  const indice = secoes.findIndex((s) => s.id === id)
  const secao = secoes[indice]
  const bimestral = secao?.periodicidade === 'Bimestral'

  const carregar = useCallback(async () => {
    setCarregandoRegs(true)
    try {
      setRegistros(await api.listRegistros(id))
    } catch (e) {
      notificar(e.message, 'erro')
    } finally {
      setCarregandoRegs(false)
    }
  }, [id, notificar])

  useEffect(() => {
    setBimestre(0)
    carregar()
  }, [carregar])

  const visiveis = useMemo(() => {
    const lista = bimestre ? registros.filter((r) => r.bimestre === bimestre) : registros
    return [...lista].sort((a, b) => (a.bimestre ?? 9) - (b.bimestre ?? 9))
  }, [registros, bimestre])

  const contagemBim = useMemo(() => {
    const c = { 0: registros.length, 1: 0, 2: 0, 3: 0, 4: 0 }
    registros.forEach((r) => r.bimestre && c[r.bimestre]++)
    return c
  }, [registros])

  if (carregando) return <Carregando />
  if (!secao) return <NaoEncontrada />

  const anterior = secoes[indice - 1]
  const proxima = secoes[indice + 1]

  async function depoisDeSalvar() {
    setFormReg(null)
    await Promise.all([carregar(), recarregar()])
  }

  async function excluirRegistro(r) {
    try {
      await api.deleteRegistro(r.id)
      notificar('Registro apagado.')
      await Promise.all([carregar(), recarregar()])
    } catch (e) {
      notificar(e.message, 'erro')
    }
  }

  async function salvarSubtitulo(titulo, dica) {
    await api.saveSubtitulo({ id: formSub?.subtitulo?.id, secao_id: secao.id, titulo, dica })
    setFormSub(null)
    notificar('Subtítulo salvo.')
    await recarregar()
  }

  async function excluirSubtitulo(sub) {
    try {
      await api.deleteSubtitulo(sub.id)
      setApagarSub(null)
      notificar('Subtítulo apagado.')
      await Promise.all([carregar(), recarregar()])
    } catch (e) {
      notificar(e.message, 'erro')
    }
  }

  async function mover(sub, d) {
    try {
      await api.moverSubtitulo(sub.id, d)
      await recarregar()
    } catch (e) {
      notificar(e.message, 'erro')
    }
  }

  async function salvarSecao(titulo, descricao) {
    await api.saveSecao({ id: secao.id, titulo, descricao })
    setFormSecao(false)
    notificar('Seção atualizada.')
    await recarregar()
  }

  return (
    <>
      <section className="faixa-secao">
        <div className="container faixa-secao__grade">
          <span className="faixa-secao__num" aria-hidden="true">{numero(secao.ordem)}</span>
          <div>
            <p className="sobretitulo sobretitulo--claro">
              Seção {secao.ordem} de {secoes.length} · {secao.periodicidade}
            </p>
            <h1>{secao.titulo}</h1>
            {secao.descricao && <p className="faixa-secao__desc">{secao.descricao}</p>}
            {editando && (
              <button className="botao botao--claro botao--pequeno" onClick={() => setFormSecao(true)}>
                Editar título e descrição
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="container secao-layout">
        <aside className="indice">
          <p className="indice__titulo">Nesta seção</p>
          <ol>
            {secao.id === 'quem-sou-eu' && (
              <li><a href="#identificacao">Identificação</a></li>
            )}
            {secao.subtitulos.map((t) => (
              <li key={t.id}><a href={`#sub-${t.id}`}>{t.titulo}</a></li>
            ))}
          </ol>
        </aside>

        <div className="secao-conteudo">
          {bimestral && (
            <div className="abas" role="tablist" aria-label="Filtrar por bimestre">
              {[0, 1, 2, 3, 4].map((b) => (
                <button
                  key={b}
                  role="tab"
                  aria-selected={bimestre === b}
                  className={`aba ${bimestre === b ? 'aba--ativa' : ''}`}
                  onClick={() => setBimestre(b)}
                >
                  {b === 0 ? 'Todos' : `${b}º bimestre`}
                  <span className="aba__cont">{contagemBim[b]}</span>
                </button>
              ))}
            </div>
          )}

          {secao.id === 'quem-sou-eu' && (
            <FichaPerfil editando={editando} aoEditar={() => setFormPerfil(true)} />
          )}

          {carregandoRegs ? (
            <Carregando />
          ) : (
            secao.subtitulos.map((sub, i) => {
              const regs = visiveis.filter((r) => r.subtitulo_id === sub.id)
              return (
                <section key={sub.id} id={`sub-${sub.id}`} className="subtitulo">
                  <header className="subtitulo__cabeca">
                    <span className="subtitulo__num">{secao.ordem}.{i + 1}</span>
                    <h2>{sub.titulo}</h2>
                    {regs.length > 0 && (
                      <span className="subtitulo__cont">{plural(regs.length, 'registro', 'registros')}</span>
                    )}
                  </header>

                  {editando && (
                    <div className="subtitulo__ferramentas">
                      {sub.dica && <p className="subtitulo__dica"><strong>Para escrever aqui:</strong> {sub.dica}</p>}
                      <div className="subtitulo__botoes">
                        <button onClick={() => setFormSub({ subtitulo: sub })}>Renomear</button>
                        <button onClick={() => mover(sub, -1)} disabled={i === 0} aria-label="Subir subtítulo">↑</button>
                        <button onClick={() => mover(sub, 1)} disabled={i === secao.subtitulos.length - 1} aria-label="Descer subtítulo">↓</button>
                        {apagarSub === sub.id ? (
                          <>
                            <span className="aviso-inline">
                              Apaga também {plural(registros.filter((r) => r.subtitulo_id === sub.id).length, 'registro', 'registros')}.
                            </span>
                            <button className="perigo" onClick={() => excluirSubtitulo(sub)}>Confirmar</button>
                            <button onClick={() => setApagarSub(null)}>Cancelar</button>
                          </>
                        ) : (
                          <button className="perigo" onClick={() => setApagarSub(sub.id)}>Apagar</button>
                        )}
                      </div>
                    </div>
                  )}

                  {regs.length > 0 ? (
                    <div className="lista-registros">
                      {regs.map((r) => (
                        <CartaoRegistro
                          key={r.id}
                          registro={r}
                          editando={editando}
                          aoEditar={() => setFormReg({ subtitulo: sub, registro: r })}
                          aoExcluir={() => excluirRegistro(r)}
                        />
                      ))}
                    </div>
                  ) : (
                    !editando && (
                      <p className="vazio">
                        {bimestre ? `Nada registrado no ${bimestre}º bimestre.` : 'Esta parte ainda vai ser preenchida.'}
                      </p>
                    )
                  )}

                  {editando && (
                    <button className="adicionar" onClick={() => setFormReg({ subtitulo: sub })}>
                      + Adicionar registro em “{sub.titulo}”
                    </button>
                  )}
                </section>
              )
            })
          )}

          {editando && (
            <button className="adicionar adicionar--forte" onClick={() => setFormSub({})}>
              + Novo subtítulo nesta seção
            </button>
          )}

          <nav className="paginacao" aria-label="Outras seções">
            {anterior ? (
              <Link to={`/secao/${anterior.id}`} className="paginacao__link">
                <small>← Anterior</small>
                <span>{anterior.titulo}</span>
              </Link>
            ) : (
              <Link to="/" className="paginacao__link">
                <small>← Voltar</small>
                <span>Início</span>
              </Link>
            )}
            {proxima && (
              <Link to={`/secao/${proxima.id}`} className="paginacao__link paginacao__link--dir">
                <small>Próxima →</small>
                <span>{proxima.titulo}</span>
              </Link>
            )}
          </nav>
        </div>
      </div>

      {formReg && (
        <FormRegistro
          subtitulo={formReg.subtitulo}
          registro={formReg.registro}
          bimestral={bimestral}
          bimestrePadrao={bimestre || null}
          extrasAbertos={secao.id === 'projetos-e-trabalhos'}
          aoFechar={() => setFormReg(null)}
          aoSalvar={depoisDeSalvar}
        />
      )}

      {formSub && (
        <FormSimples
          titulo={formSub.subtitulo ? 'Renomear subtítulo' : 'Novo subtítulo'}
          rotulo1="Nome do subtítulo"
          rotulo2="Orientação para você mesma (só aparece no modo edição)"
          valor1={formSub.subtitulo?.titulo}
          valor2={formSub.subtitulo?.dica}
          aoFechar={() => setFormSub(null)}
          aoSalvar={salvarSubtitulo}
        />
      )}

      {formSecao && (
        <FormSimples
          titulo="Editar seção"
          rotulo1="Título da seção"
          rotulo2="Descrição curta"
          valor1={secao.titulo}
          valor2={secao.descricao}
          aoFechar={() => setFormSecao(false)}
          aoSalvar={salvarSecao}
        />
      )}

      {formPerfil && <FormPerfil aoFechar={() => setFormPerfil(false)} />}
    </>
  )
}
