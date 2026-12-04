import { Link } from 'react-router-dom'
import { useLang, useMeta } from '../components/Lang.jsx'
import CtaBand from '../components/CtaBand.jsx'
import hero from '../assets/renders/exterior-01.jpg'
import featured from '../assets/renders/interior-01.jpg'

export default function Home() {
  const { t } = useLang()
  useMeta('home')
  const f = t.featured, i = t.intro
  return (
    <>
      <section className="hero">
        <img src={hero} alt={t.gallery.alt.exterior} fetchPriority="high" />
        <div className="container hero-wrap">
          <div className="hero-card">
            <p className="badge">{t.hero.badge}</p>
            <h1>{t.slogan}</h1>
            <p>{t.hero.text}</p>
            <div className="btn-row">
              <Link className="btn btn-dark" to="/start-mall">{t.hero.cta1}</Link>
              <Link className="btn btn-line" to="/contact">{t.hero.cta2}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section container intro">
        <div>
          <h2>{i.title}</h2>
          <p>{i.p1}</p>
          <p>{i.p2}</p>
          <Link className="text-link" to="/about">{i.link}</Link>
        </div>
        <dl className="facts">
          <div><dt>{i.f1[0]}</dt><dd>{i.f1[1]}</dd></div>
          <div><dt>{i.f2[0]}</dt><dd>{i.f2[1]}</dd></div>
        </dl>
      </section>

      <section className="section tint">
        <div className="container split">
          <img className="rounded" src={featured} alt={t.gallery.alt.interior} loading="lazy" />
          <div>
            <p className="kicker">{f.sub}</p>
            <h2>{f.title}</h2>
            <p>{f.p}</p>
            <dl className="rows">
              <div><dt>{f.loc}</dt><dd>{f.locV}</dd></div>
              <div><dt>{f.type}</dt><dd>{f.typeV}</dd></div>
              <div><dt>{f.status}</dt><dd>{f.statusV}</dd></div>
            </dl>
            <Link className="btn btn-dark" to="/start-mall">{f.cta}</Link>
          </div>
        </div>
      </section>

      <section className="section container">
        <h2>{t.strengths.title}</h2>
        <ul className="ruled cols-2">
          {t.strengths.items.map(([h, p]) => (
            <li key={h}><h3>{h}</h3><p>{p}</p></li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  )
}
