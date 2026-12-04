import { createContext, useContext, useEffect, useState } from 'react'
import { content } from '../data/content.js'

const Ctx = createContext(null)
export const useLang = () => useContext(Ctx)

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('lang') === 'ar' ? 'ar' : 'en' } catch { return 'en' }
  })
  const t = content[lang]
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = t.dir
    try { localStorage.setItem('lang', lang) } catch {}
  }, [lang, t.dir])
  const toggle = () => setLang((l) => (l === 'en' ? 'ar' : 'en'))
  return <Ctx.Provider value={{ lang, t, toggle }}>{children}</Ctx.Provider>
}

// Sets <title> and meta description for the current page and language.
export function useMeta(key) {
  const { t } = useLang()
  const [title, desc] = t.meta[key]
  useEffect(() => {
    document.title = title
    const set = (sel, attr, val) => document.querySelector(sel)?.setAttribute(attr, val)
    set('meta[name="description"]', 'content', desc)
    set('meta[property="og:title"]', 'content', title)
    set('meta[property="og:description"]', 'content', desc)
  }, [title, desc])
}
