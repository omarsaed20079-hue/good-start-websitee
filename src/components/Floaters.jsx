import { useEffect, useState } from 'react'
import { useLang } from './Lang.jsx'
import { site, waLink } from '../config/site.js'

export default function Floaters() {
  const { t } = useLang()
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <div className="floaters">
      <button className={'to-top' + (show ? ' is-on' : '')} aria-label={t.ui.top} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} tabIndex={show ? 0 : -1}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 15l6-6 6 6" /></svg>
      </button>
      <a className="wa-float" href={waLink(site.whatsappNumber)} target="_blank" rel="noopener noreferrer" aria-label={t.ui.whatsapp}>
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.1 14.9l-.3-.2-2.800.7.8-2.700-.2-.3A8 8 0 0 1 12 4zM9 7.500c-.3.5-.5 1.200-.2 2 .6 1.800 2.200 3.500 4.200 4.300.9.4 1.600.2 2.100-.2l.5-.9-1.800-.9-.6.600c-.9-.3-2-1.300-2.400-2.200l.6-.6-.9-1.800-.9.100z" /></svg>
      </a>
    </div>
  )
}
