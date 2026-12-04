import { useLang, useMeta } from '../components/Lang.jsx'
import CtaBand from '../components/CtaBand.jsx'
import img from '../assets/renders/architectural-03.jpg'

export default function About() {
  const { t } = useLang()
  useMeta('about')
  const a = t.about
  return (
    <>
      <header className="page-head container">
        <p className="kicker">{a.kicker}</p>
        <h1>{a.title}</h1>
      </header>
      <section className="container split split-top">
        <div className="prose">{a.body.map((p, i) => <p key={i}>{p}</p>)}</div>
        <aside>
          <dl className="facts facts-col">
            <div><dt>{t.intro.f1[0]}</dt><dd>{t.intro.f1[1]}</dd></div>
            <div><dt>{t.intro.f2[0]}</dt><dd>{t.intro.f2[1]}</dd></div>
          </dl>
          <p className="small">{a.note}</p>
        </aside>
      </section>
      <section className="section container two-col">
        <div><h2>{a.visionT}</h2><p>{a.vision}</p></div>
        <div><h2>{a.missionT}</h2><p>{a.mission}</p></div>
      </section>
      <section className="section tint">
        <div className="container split">
          <img className="rounded" src={img} alt={t.gallery.alt.architectural} loading="lazy" />
          <div>
            <h2>{a.approachT}</h2>
            <ul className="ticks">{a.approach.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
