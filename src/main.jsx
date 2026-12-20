import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { MDXProvider } from '@mdx-js/react'
import { FileText, Files, Search, Sun, Moon, PanelRightClose, PanelRightOpen, ArrowUpLeft, ChevronLeft, BookOpen, Check, Layers, Command, X } from 'lucide-react'
import { mdxComponents } from '../components'
import '../themes/tokens.css'
import './styles.css'

const modules = import.meta.glob('../documents/*.{md,mdx}', { eager: true })
const sources = import.meta.glob('../documents/*.md', { eager: true, query: '?source-text', import: 'default' })
const wrappedSources = new Set(Object.values(modules).map(module => module.meta?.sourceFile).filter(Boolean))
const documents = Object.entries(modules).filter(([path]) => !wrappedSources.has(path.split('/').pop())).map(([path, module]) => {
  const slug = path.split('/').pop().replace(/\.mdx?$/, '')
  const source = sources[path]
  if (source !== undefined) {
    const heading = source.match(/^#\s+(.+)$/m)
    const intro = source.split(/\r?\n\s*\r?\n/).find(block => block.trim() && !/^(?:#|>|[-*+]|```|\d+\.)/.test(block.trim()))
    return { slug, Component: module.default, title: heading?.[1] || slug, description: intro?.replace(/\r?\n/g, ' ') || '', plain: true }
  }
  const linkedSource = module.meta?.sourceFile ? sources[`../documents/${module.meta.sourceFile}`] : undefined
  const linkedTitle = linkedSource?.match(/^#\s+(.+)$/m)?.[1]
  const linkedIntro = linkedSource?.split(/\r?\n\s*\r?\n/).find(block => block.trim() && !block.trim().startsWith('#'))
  return { slug, Component: module.default, ...module.meta, ...(linkedSource ? { title: linkedTitle || module.meta.title, description: linkedIntro || '', readingTime: `${Math.ceil(linkedSource.split(/\s+/).length / 180)} دقائق للقراءة` } : {}) }
}).sort((a, b) => (a.order ?? 100) - (b.order ?? 100) || a.slug.localeCompare(b.slug))
function documentSlug() {
  const value = decodeURIComponent(location.hash.slice(1)).replace(/\.mdx?$/, '').replaceAll('_', '-')
  return value || documents[0]?.slug
}
function App() {
  const [slug, setSlug] = useState(() => documentSlug())
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(() => window.matchMedia('(min-width: 721px)').matches)
  useEffect(() => {
    const viewport = window.matchMedia('(min-width: 721px)')
    const handleResize = () => setOpen(viewport.matches)
    viewport.addEventListener('change', handleResize)
    return () => viewport.removeEventListener('change', handleResize)
  }, [])
  useEffect(() => {
    if (!open) return
    const handleKey = event => {
      if (event.key === 'Escape') {
        setOpen(false)
        document.getElementById('sidebar-toggle')?.focus()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open])
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem('waraq-theme') || 'light' } catch { return 'light' } })
  useEffect(() => { document.documentElement.dataset.theme = theme; try { localStorage.setItem('waraq-theme', theme) } catch {} }, [theme])
  useEffect(() => { const handle = () => { setSlug(documentSlug()); if (window.matchMedia('(max-width: 720px)').matches) setOpen(false); window.scrollTo(0, 0) }; window.addEventListener('hashchange', handle); return () => window.removeEventListener('hashchange', handle) }, [])
  const current = documents.find(d => d.slug === slug)
  const [toc, setToc] = useState([])
  useEffect(() => { setToc([...document.querySelectorAll('.prose h2')].map((el, i) => { el.id = `section-${i}`; return { id: el.id, title: el.textContent } })) }, [current])
  useEffect(() => { document.title = `${current?.title || 'الوثائق'} — ورق` }, [current])
  const shown = documents.filter(d => `${d.title || d.slug} ${d.description || ''}`.includes(query))
  const Content = current?.Component
  return <div className={`app ${current?.slug === 'marketing-paper' ? 'marketing-view' : ''} ${open ? '' : 'sidebar-collapsed'}`}>
    {open && <button className="sidebar-scrim" aria-label="إغلاق القائمة" onClick={() => setOpen(false)}/>}
    <aside id="document-sidebar" className={`sidebar ${open ? 'is-open' : ''}`} inert={!open}>
      <button className="sidebar-close" aria-label="إخفاء القائمة الجانبية" onClick={() => { setOpen(false); document.getElementById('sidebar-toggle')?.focus() }}><X size={18}/></button>
      <a className="brand" href="#"><span className="brand-mark"><Files size={24}/></span><div><strong>ورق<span>.</span></strong><small>مساحة لأفكار تستحق التوثيق</small></div></a>
      <div className="workspace"><span className="workspace-icon">و</span><div><strong>مساحتي الشخصية</strong><small>مكتبة الوثائق</small></div><BadgeIcon/></div>
      <label className="search"><Search size={17}/><input aria-label="البحث في الوثائق" placeholder="ابحث عن وثيقة..." value={query} onChange={e => setQuery(e.target.value)}/>{query && <button onClick={() => setQuery('')} aria-label="مسح البحث"><X size={14}/></button>}</label>
      <div className="nav-label"><span>الوثائق</span><span>{String(documents.length).padStart(2, '0')}</span></div>
      <nav aria-label="قائمة الوثائق">{shown.map(d => <a key={d.slug} className={`nav-item ${current?.slug === d.slug ? 'active' : ''}`} href={`#${d.slug}`}><FileText size={18}/><span>{d.title || d.slug}</span>{current?.slug === d.slug && <span className="active-dot"/>}</a>)}{!shown.length && <p className="empty-search">لا توجد وثائق مطابقة</p>}</nav>
      <div className="sidebar-note"><span className="note-icon"><Layers size={19}/></span><strong>المحتوى يتغيّر، التصميم يبقى.</strong><p>أفكارك في ملفات Markdown.<br/>ومساحة واحدة تجمعها بأناقة.</p><span className="code-label">صُنع بمنهجية Docs as Code <ArrowUpLeft size={14}/></span></div>
      <div className="sidebar-bottom"><span><i/> مساحة محلية</span><span>v1.0</span></div>
    </aside>
    <div className="main-shell">
      <header className="topbar"><div className="breadcrumb"><button id="sidebar-toggle" className="sidebar-toggle" aria-controls="document-sidebar" aria-expanded={open} aria-label={open ? 'إخفاء القائمة الجانبية' : 'إظهار القائمة الجانبية'} title={open ? 'إخفاء القائمة الجانبية' : 'إظهار القائمة الجانبية'} onClick={() => setOpen(value => !value)}>{open ? <PanelRightClose size={20}/> : <PanelRightOpen size={20}/>}</button><BookOpen size={17}/><span>مكتبة الوثائق</span><ChevronLeft size={14}/><strong>{current?.title || 'الوثيقة غير موجودة'}</strong></div><div className="top-actions"><span className="local-status"><i/> متصل بمساحتك</span><span className="top-separator"/><button className="theme-toggle" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={theme === 'light' ? 'تفعيل الوضع الداكن' : 'تفعيل الوضع الفاتح'}>{theme === 'light' ? <Moon size={18}/> : <Sun size={18}/>}</button></div></header>
      <main>
        {current ? <><div className="document-heading"><div className="eyebrow"><span className="document-icon"><FileText size={21}/></span><span>{current.category || 'وثيقة'}</span><span className="eyebrow-line"/><span>مساحة العمل / الوثائق</span></div><h1>{current.title || current.slug}</h1><p>{current.description}</p><div className="document-meta"><span className="avatar">ي</span><span>{current.author || 'فريق العمل'}</span><b>·</b><span>{current.date || 'وثيقة قابلة للتطوير'}</span><b>·</b><span>{current.readingTime || '٥ دقائق للقراءة'}</span><span className="document-status"><Check size={13}/>{current.status || 'مسودة'}</span></div></div>
        <div className="document-layout"><article className="prose"><MDXProvider components={current.plain ? { ...mdxComponents, h1: () => null } : mdxComponents}><Content/></MDXProvider><footer className="document-footer"><span><FileText size={15}/> نهاية الوثيقة، بداية التنفيذ.</span><span>كُتبت بعناية · ورق</span></footer></article><aside className="toc"><span className="toc-heading">في هذه الوثيقة</span>{toc.map(t => <button key={t.id} onClick={() => document.getElementById(t.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>{t.title}</button>)}<div className="toc-tip"><Command size={17}/><p>من الفكرة إلى الوثيقة.<br/>عدّل وثيقتك وشاهد التغيير مباشرة.</p></div></aside></div></> : <div className="not-found"><FileText size={36}/><h1>لم نعثر على هذه الوثيقة</h1><a href={`#${documents[0]?.slug || ''}`}>العودة إلى المكتبة</a></div>}
      </main>
    </div>
  </div>
}
function BadgeIcon() { return <span className="personal-badge">شخصي</span> }
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
