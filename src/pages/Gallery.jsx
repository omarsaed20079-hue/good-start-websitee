import { useState } from 'react'
import { useLang, useMeta } from '../components/Lang.jsx'
import Lightbox from '../components/Lightbox.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { renders } from '../data/gallery.js'

export default function Gallery() {
  const { t } = useLang()
  useMeta('gallery')
  const [cat, setCat] = useState('all')
  const [idx, setIdx] = useState(null)
  const g = t.gallery
  const list = renders.filter((r) => cat === 'all' || r.cat === cat)
  const items = list.map((r, i) => ({ src: r.src, alt: `${g.alt[r.cat]} ${i + 1}` }))
  const cats = ['all', ...Array.from(new Set(renders.map((r) => r.cat)))]
  return (
    <>
      <header className="page-head container">
        <h1>{g.title}</h1>
        <p className="lead">{g.text}</p>
        <p className="notice">{g.note}</p>
      </header>
      <section className="container">
        <div className="filters" role="tablist">
          {cats.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} className={'chip' + (cat === c ? ' is-on' : '')} onClick={() => setCat(c)}>{g.cats[c]}</button>
          ))}
        </div>
        <div className="grid">
          {list.map((r, i) => (
            <button key={r.src} className="tile" onClick={() => setIdx(i)} aria-label={`${g.view}: ${items[i].alt}`}>
              <img src={r.src} alt={items[i].alt} loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      </section>
      <div className="section" />
      <CtaBand />
      <Lightbox items={items} index={idx} onChange={setIdx} onClose={() => setIdx(null)} />
    </>
  )
}
