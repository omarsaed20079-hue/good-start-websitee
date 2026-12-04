import { Link } from 'react-router-dom'
import { useLang } from './Lang.jsx'
import Logo from './Logo.jsx'
import { site, waLink } from '../config/site.js'

export default function Footer() {
  const { t } = useLang()
  const k = [['/', 'home'], ['/about', 'about'], ['/projects', 'projects'], ['/start-mall', 'mall'], ['/gallery', 'gallery'], ['/contact', 'contact']]
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo light />
          <p className="footer-slogan">{t.slogan}</p>
          <p className="muted-l">{t.footer.text}</p>
        </div>
        <div>
          <h3>{t.footer.links}</h3>
          <ul className="plain">{k.map(([to, n]) => <li key={n}><Link to={to}>{t.nav[n]}</Link></li>)}</ul>
        </div>
        <div>
          <h3>{t.footer.contact}</h3>
          <ul className="plain">
            {site.phones.map((p) => <li key={p}><a href={`tel:${p}`} dir="ltr">{p}</a></li>)}
            <li><a href={waLink(site.whatsappNumber)} target="_blank" rel="noopener noreferrer">{t.contact.wa}</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer-base">
        <span>© {new Date().getFullYear()} {site.name}. {t.footer.rights}</span>
        <span>{t.footer.note}</span>
      </div>
    </footer>
  )
}
