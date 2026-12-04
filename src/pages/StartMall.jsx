import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang, useMeta } from '../components/Lang.jsx'
import Lightbox from '../components/Lightbox.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { plans, renders } from '../data/gallery.js'
import { mapEmbed, mapLink } from '../config/site.js'
import hero from '../assets/renders/exterior-02.jpg'

export default function StartMall() {
  const { t } = useLang()
  useMeta('mall')
  const m = t.mall
  const [plan, setPlan] = useState(0)
  const [lb, setLb] = useState(null)
  const planItems = plans.map((p) => ({ src: p.src, alt: m.plans[p.key] || p.key }))
  const preview = [renders.find((r) => r.cat === 'interior'), renders.find((r) => r.cat === 'architectural'), renders.find((r) => r.src.includes('exterior-03'))].filter(Boolean)
  return (
    <>
      <section className="mall-hero">
        <img src={hero} alt={t.gallery.alt.exterior} fetchPriority="high" />
        <div className="container mall-hero-in">
          <div className="hero-card">
            <h1>{m.title}</h1>
            <p>{m.lead}</p>
            <Link className="btn btn-dark" to="/contact">{t.cta.btn}</Link>
          </div>
        </div>
      </section>

      <section className="container section-s">
        <div className="notice notice-strong">
          <h2 className="h3">{m.statusT}</h2>
          <p>{m.status}</p>
        </div>
      </section>

      <section className="container section-s split split-top">
        <div>
          <h2>{m.infoT}</h2>
          <dl className="rows">{m.info.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
        <div>
          <h2>{m.structT}</h2>
          <ol className="floors" aria-label={m.structT}>
            {m.floors.map((f, i) => <li key={f} className={i === m.floors.length - 1 ? 'is-base' : ''}>{f}</li>)}
          </ol>
        </div>
      </section>

      <section className="section tint">
        <div className="container">
          <h2>{m.actT}</h2>
          <p className="small">{m.actNote}</p>
          <ul className="tags">{m.acts.map((a) => <li key={a}>{a}</li>)}</ul>
        </div>
      </section>

      <section className="section container">
        <h2>{m.payT}</h2>
        <div className="pay">
          {m.pay.map(([big, small]) => <div key={big}><strong>{big}</strong><span>{small}</span></div>)}
        </div>
        <div className="bar" role="img" aria-label={`${m.barDown}. ${m.barRest}`}>
          <span className="bar-down">{m.barDown}</span>
          <span className="bar-rest">{m.barRest}</span>
        </div>
        <p className="small">{m.payNote}</p>
        <Link className="btn btn-dark" to="/contact">{t.cta.btn}</Link>
      </section>

      <section className="section tint">
        <div className="container">
          <h2>{m.featT}</h2>
          <ul className="ticks cols-3">{m.feats.map((f) => <li key={f}>{f}</li>)}</ul>
          <p className="small">{m.featNote}</p>
        </div>
      </section>

      {plans.length > 0 && (
        <section className="section container">
          <h2>{m.planT}</h2>
          <p className="small">{m.planNote}</p>
          <div className="filters" role="tablist">
            {plans.map((p, i) => (
              <button key={p.key} role="tab" aria-selected={plan === i} className={'chip' + (plan === i ? ' is-on' : '')} onClick={() => setPlan(i)}>{m.plans[p.key] || p.key}</button>
            ))}
          </div>
          <button className="plan" onClick={() => setLb(plan)} aria-label={planItems[plan].alt}>
            <img key={plan} src={plans[plan].src} alt={planItems[plan].alt} loading="lazy" />
          </button>
        </section>
      )}

      <section className="section tint">
        <div className="container">
          <h2>{m.mapT}</h2>
          <p className="prose">{m.locNote}</p>
          <div className="map"><iframe title={m.mapT} src={mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
          <a className="text-link" href={mapLink} target="_blank" rel="noopener noreferrer">{m.openMap}</a>
        </div>
      </section>

      <section className="section container">
        <h2>{m.galT}</h2>
        <div className="grid grid-3">
          {preview.map((r) => <img key={r.src} className="rounded" src={r.src} alt={t.gallery.alt[r.cat]} loading="lazy" />)}
        </div>
        <Link className="text-link" to="/gallery">{m.galLink}</Link>
      </section>
      <CtaBand />
      <Lightbox items={planItems} index={lb} onChange={setLb} onClose={() => setLb(null)} />
    </>
  )
}
