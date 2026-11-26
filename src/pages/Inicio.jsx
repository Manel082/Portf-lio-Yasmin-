import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../lib/api.js'
import { usePortfolio } from '../lib/contexto.jsx'
import { iniciarMovimento, montarMomentos } from '../lib/kit.js'
import { ACAO_PRINCIPAL, ROTA_PROJETOS, fontes, formatarData, nomeCurto, plural, resumo } from '../lib/util.js'
import Carregando from '../components/Carregando.jsx'

const SETA = (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
)

export default function Inicio() {
  const { perfil, secoes, carregando, erro } = usePortfolio()
  const [projetos, setProjetos] = useState(null)

  useEffect(() => {
    api.listRegistros('projetos-e-trabalhos')
      .then((r) => setProjetos([...r].sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))))
      .catch(() => setProjetos([]))
  }, [])

  const pronto = !carregando && !!perfil && projetos !== null

  useEffect(() => {
    if (!pronto) return
    iniciarMovimento()
    montarMomentos(document)
  }, [pronto])

  const destaque = useMemo(() => projetos?.find((p) => p.imagens.length) ?? projetos?.[0], [projetos])
  const outros = useMemo(() => (projetos ?? []).filter((p) => p !== destaque).slice(0, 4), [projetos, destaque])
  // uma foto nunca aparece duas vezes: a da lista de partes é outra que não a do destaque
  const fotoPartes = useMemo(() => {
    const todas = (projetos ?? []).flatMap((p) => p.imagens)
    return todas.find((img) => img.url !== destaque?.imagens[0]?.url) ?? null
  }, [projetos, destaque])

  if (erro && !perfil) return <div className="pagina wrap"><p>{erro}</p></div>
  if (!pronto) return <Carregando />

  const nome = nomeCurto(perfil)
  const turma = [perfil.serie, perfil.turma].filter(Boolean).join(' ')
  const lead =
    perfil.apresentacao?.trim() ||
    `Projetos, códigos e reflexões do ${turma || 'ensino médio'} do curso ${perfil.curso || 'técnico em Informática'}, no ${perfil.itinerario || 'Itinerário Integrado SESI/SENAI'}. Ano letivo de ${perfil.ano_letivo || new Date().getFullYear()}.`
  const bimestrais = secoes.filter((s) => s.periodicidade === 'Bimestral').length

  const botoes = (
    <div className="btn-row">
      <Link className="btn btn--primary" to={ROTA_PROJETOS}>{ACAO_PRINCIPAL}{SETA}</Link>
      <Link className="btn btn--secondary" to="/secao/reflexao-critica">Ler a reflexão crítica</Link>
    </div>
  )

  return (
    <>
      {perfil.foto_url ? (
        <section className="hero hero--split" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-5">
                <h1 id="hero-h">Portfólio de Informática de {nome}</h1>
                <p className="hero__lead">{lead}</p>
                {botoes}
              </div>
              <div className="hero__media span-6 start-7">
                <img {...fontes(perfil.foto_url, '(max-width: 639px) 100vw, (max-width: 1023px) 1100px, 1100px')} alt={`Foto de ${nome}`} fetchpriority="high" />
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="hero hero--statement" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text hero__in">
              <div>
                <h1 id="hero-h">Portfólio de Informática de {nome}</h1>
                <p className="hero__lead">{lead}</p>
                {botoes}
              </div>
              <dl className="hero__facts">
                <div><dt>Turma</dt><dd>{turma || 'Ensino médio'}</dd></div>
                <div><dt>Curso</dt><dd>{perfil.curso}</dd></div>
                <div><dt>Escola</dt><dd>{perfil.escola}</dd></div>
                <div><dt>Ano letivo</dt><dd>{perfil.ano_letivo}</dd></div>
              </dl>
            </div>
          </div>
        </section>
      )}

      {destaque && (
        <section className="section ground-inverse" id="projetos" aria-labelledby="projetos-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="projetos-h">
                Projetos do ano. <span className="muted">{plural(projetos.length, 'projeto publicado', 'projetos publicados')}.</span>
              </h2>
            </div>
            <div className="grid grid--top">
              <div className="span-5 stack-5">
                <p className="t-label muted">
                  {[destaque.bimestre && `${destaque.bimestre}º bimestre`, destaque.disciplina, formatarData(destaque.data_registro)]
                    .filter(Boolean)
                    .join(' · ') || 'Projeto mais recente'}
                </p>
                <h3 className="destaque__titulo">{destaque.titulo || 'Projeto sem título'}</h3>
                {destaque.texto && <p>{resumo(destaque.texto, 160)}</p>}
                <p><Link className="link" to={ROTA_PROJETOS}>Ler o projeto completo</Link></p>
              </div>
              {destaque.imagens.length > 0 ? (
                <figure className="develop span-6 start-7" data-moment="picture-develops">
                  <img
                    {...fontes(destaque.imagens[0].url, '(max-width: 639px) 100vw, 900px')}
                    alt={destaque.imagens[0].legenda || destaque.titulo || 'Imagem do projeto'}
                    loading="lazy"
                  />
                </figure>
              ) : (
                outros.length > 0 && (
                  <ul className="rows span-6 start-7">
                    {outros.map((p) => (
                      <li key={p.id}>
                        <Link className="rows__name link" to={ROTA_PROJETOS}>{p.titulo || 'Projeto sem título'}</Link>
                        <span className="rows__value">{p.bimestre ? `${p.bimestre}º bimestre` : p.disciplina}</span>
                      </li>
                    ))}
                  </ul>
                )
              )}
            </div>
          </div>
        </section>
      )}

      <section className={`section${fotoPartes ? ' partes--foto' : ''}`} id="partes" aria-labelledby="partes-h" style={{ "--hm": fotoPartes ? 1 : 2 }}>
        <div className="wrap">
          <div className="section-head">
            <h2 id="partes-h">
              As {secoes.length} partes do portfólio.{' '}
              <span className="muted">{plural(bimestrais, 'é preenchida', 'são preenchidas')} a cada bimestre.</span>
            </h2>
          </div>
          {fotoPartes ? (
            <div className="grid grid--top">
              <ul className="rows span-6">
                {secoes.map((s) => (
                  <li key={s.id}>
                    <Link className="rows__name link" to={`/secao/${s.id}`}>{s.ordem}. {s.titulo}</Link>
                    <span className="rows__value">{s.total ? plural(s.total, 'registro', 'registros') : s.periodicidade}</span>
                  </li>
                ))}
              </ul>
              <Link className="frame frame--photo partes__foto span-6 start-7 m-zoom" to={ROTA_PROJETOS} aria-label={ACAO_PRINCIPAL}>
                <img className="frame__img" {...fontes(fotoPartes.url, '(max-width: 639px) 100vw, 800px')} alt={fotoPartes.legenda || 'Imagem de um projeto'} />
              </Link>
            </div>
          ) : (
            <div className="grid grid--top">
              {[secoes.slice(0, 4), secoes.slice(4)].map((grupo, i) => (
                <ul key={i} className={`rows span-6${i ? ' start-7' : ''}`}>
                  {grupo.map((s) => (
                    <li key={s.id}>
                      <Link className="rows__name link" to={`/secao/${s.id}`}>{s.ordem}. {s.titulo}</Link>
                      <p>{s.descricao}</p>
                      <span className="rows__value">{s.total ? plural(s.total, 'registro', 'registros') : s.periodicidade}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
