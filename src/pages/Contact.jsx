import { useState } from 'react'
import { useLang, useMeta } from '../components/Lang.jsx'
import { site, toIntl, waLink, mapEmbed, mapLink } from '../config/site.js'

const ACTIVITIES = {
  en: ['Commercial shop', 'Administrative office', 'Medical clinic', 'Restaurant', 'Café', 'Gym'],
  ar: ['محل تجاري', 'مكتب إداري', 'عيادة طبية', 'مطعم', 'كافيه', 'جيم'],
}

function Field({ id, label, err, children }) {
  return (
    <div className={'field' + (err ? ' has-err' : '')}>
      <label htmlFor={id}>{label}</label>
      {children}
      {err && <p className="err" role="alert">{err}</p>}
    </div>
  )
}

export default function Contact() {
  const { lang, t } = useLang()
  useMeta('contact')
  const c = t.contact
  const [v, setV] = useState({ name: '', phone: '', activity: '', area: '', message: '' })
  const [errs, setErrs] = useState({})
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })

  function submit(e) {
    e.preventDefault()
    const er = {}
    if (v.name.trim().length < 3) er.name = c.err.name
    if (v.phone.replace(/\D/g, '').length < 8) er.phone = c.err.phone
    if (!v.activity) er.activity = c.err.activity
    if (!/\d/.test(v.area)) er.area = c.err.area
    setErrs(er)
    if (Object.keys(er).length) { document.getElementById(Object.keys(er)[0])?.focus(); return }
    const m = c.msg
    const text = [m.hello, '', `${m.name}: ${v.name.trim()}`, `${m.phone}: ${v.phone.trim()}`, `${m.activity}: ${v.activity}`, `${m.area}: ${v.area.trim()} m²`, v.message.trim() ? `${m.message}: ${v.message.trim()}` : null].filter((x) => x !== null).join('\n')
    window.open(waLink(site.whatsappNumber, text), '_blank', 'noopener')
  }
  return (
    <>
      <header className="page-head container">
        <h1>{c.title}</h1>
        <p className="lead">{c.text}</p>
      </header>
      <section className="container split split-top">
        <div>
          <h2 className="h3">{c.phonesT}</h2>
          <ul className="phones">
            {site.phones.map((p) => (
              <li key={p}>
                <a className="phone" href={`tel:${p}`} dir="ltr">{p}</a>
                <span className="btn-row">
                  <a className="btn btn-line btn-s" href={`tel:${p}`}>{c.call}</a>
                  <a className="btn btn-wa btn-s" href={waLink(toIntl(p))} target="_blank" rel="noopener noreferrer">{c.wa}</a>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <form className="form" onSubmit={submit} noValidate>
          <h2 className="h3">{c.formT}</h2>
          <Field id="name" err={errs.name} label={c.f.name}><input id="name" value={v.name} onChange={set('name')} autoComplete="name" /></Field>
          <Field id="phone" err={errs.phone} label={c.f.phone}><input id="phone" type="tel" dir="ltr" value={v.phone} onChange={set('phone')} autoComplete="tel" inputMode="tel" /></Field>
          <Field id="activity" err={errs.activity} label={c.f.activity}>
            <select id="activity" value={v.activity} onChange={set('activity')}>
              <option value="">{c.f.choose}</option>
              {ACTIVITIES[lang].map((a) => <option key={a}>{a}</option>)}
            </select>
          </Field>
          <Field id="area" err={errs.area} label={c.f.area}><input id="area" inputMode="decimal" value={v.area} onChange={set('area')} placeholder={c.f.areaPh} /></Field>
          <Field id="message" err={errs.message} label={c.f.message}><textarea id="message" rows="4" value={v.message} onChange={set('message')} /></Field>
          <button className="btn btn-dark btn-block" type="submit">{c.f.send}</button>
          <p className="small">{c.hint}</p>
        </form>
      </section>
      <section className="section container">
        <h2>{c.mapT}</h2>
        <div className="map"><iframe title={c.mapT} src={mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
        <a className="text-link" href={mapLink} target="_blank" rel="noopener noreferrer">{t.mall.openMap}</a>
      </section>
    </>
  )
}
