import { useEffect, useRef } from 'react'
import { useLang } from './Lang.jsx'

// items: [{src, alt}]  index: number | null
export default function Lightbox({ items, index, onChange, onClose }) {
  const { t } = useLang()
  const ref = useRef(null)
  const open = index !== null
  useEffect(() => {
    if (!open) return
    const prevFocus = document.activeElement
    document.body.style.overflow = 'hidden'
    ref.current?.focus()
    const go = (d) => onChange((index + d + items.length) % items.length)
    const key = (e) => {
      const rtl = document.documentElement.dir === 'rtl'
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(rtl ? -1 : 1)
      if (e.key === 'ArrowLeft') go(rtl ? 1 : -1)
    }
    window.addEventListener('keydown', key)
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = ''; prevFocus?.focus?.() }
  }, [open, index, items.length])
  if (!open) return null
  const go = (d) => onChange((index + d + items.length) % items.length)
  const it = items[index]
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={it.alt} onClick={onClose}>
      <button className="lb-btn lb-close" ref={ref} onClick={onClose} aria-label={t.gallery.close}>×</button>
      <button className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); go(-1) }} aria-label={t.gallery.prev}><span>‹</span></button>
      <img key={it.src} className="lb-img" src={it.src} alt={it.alt} onClick={(e) => e.stopPropagation()} />
      <button className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); go(1) }} aria-label={t.gallery.next}><span>›</span></button>
      <div className="lb-count" dir="ltr">{index + 1} / {items.length}</div>
    </div>
  )
}
