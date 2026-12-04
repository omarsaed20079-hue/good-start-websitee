import { Link } from 'react-router-dom'
import { useLang, useMeta } from '../components/Lang.jsx'
import { projects } from '../data/projects.js'
import CtaBand from '../components/CtaBand.jsx'

export default function Projects() {
  const { lang, t } = useLang()
  useMeta('projects')
  const p = t.projects
  return (
    <>
      <header className="page-head container">
        <h1>{p.title}</h1>
        <p className="lead">{p.text}</p>
      </header>
      <section className="container project-list">
        {projects.map((pr) => (
          <article key={pr.slug} className="project">
            <Link to={pr.path} className="project-img"><img src={pr.cover} alt={t.gallery.alt.exterior} loading="lazy" /></Link>
            <div>
              <h2>{lang === 'ar' ? 'ستارت مول' : pr.name}</h2>
              <p className="badge">{pr.status[lang]}</p>
              <dl className="rows">
                <div><dt>{p.loc}</dt><dd>{pr.location[lang]}</dd></div>
                <div><dt>{t.featured.type}</dt><dd>{pr.type[lang]}</dd></div>
              </dl>
              <Link className="btn btn-dark" to={pr.path}>{p.open}</Link>
            </div>
          </article>
        ))}
      </section>
      <div className="section" />
      <CtaBand />
    </>
  )
}
