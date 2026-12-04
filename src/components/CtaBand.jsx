import { Link } from 'react-router-dom'
import { useLang } from './Lang.jsx'
import { site } from '../config/site.js'

export default function CtaBand() {
  const { t } = useLang()
  return (
    <section className="cta">
      <div className="container cta-in">
        <div>
          <h2>{t.cta.title}</h2>
          <p>{t.cta.text}</p>
        </div>
        <div className="cta-act">
          <Link className="btn btn-light" to="/contact">{t.cta.btn}</Link>
          <p className="cta-or">{t.cta.or}: <a href={`tel:${site.phones[0]}`} dir="ltr">{site.phones[0]}</a></p>
        </div>
      </div>
    </section>
  )
}
