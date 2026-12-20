import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Sidebar } from './components/Sidebar'
import { Topbar } from './components/Topbar'
import { DocumentPage } from './components/DocumentPage'
import '../themes/tokens.css'
import './styles.css'

const modules = import.meta.glob('../documents/*.{md,mdx}', { eager: true })
const sources = import.meta.glob('../documents/*.md', {
  eager: true,
  query: '?source-text',
  import: 'default',
})
const wrappedSources = new Set(
  Object.values(modules)
    .map((module) => module.meta?.sourceFile)
    .filter(Boolean),
)
const documents = Object.entries(modules)
  .filter(([path]) => !wrappedSources.has(path.split('/').pop()))
  .map(([path, module]) => {
    const slug = path
      .split('/')
      .pop()
      .replace(/\.mdx?$/, '')
    const source = sources[path]
    if (source !== undefined) {
      const heading = source.match(/^#\s+(.+)$/m)
      const intro = source
        .split(/\r?\n\s*\r?\n/)
        .find(
          (block) =>
            block.trim() && !/^(?:#|>|[-*+]|```|\d+\.)/.test(block.trim()),
        )
      return {
        slug,
        Component: module.default,
        title: heading?.[1] || slug,
        description: intro?.replace(/\r?\n/g, ' ') || '',
        plain: true,
      }
    }
    const linkedSource = module.meta?.sourceFile
      ? sources[`../documents/${module.meta.sourceFile}`]
      : undefined
    const linkedTitle = linkedSource?.match(/^#\s+(.+)$/m)?.[1]
    const linkedIntro = linkedSource
      ?.split(/\r?\n\s*\r?\n/)
      .find((block) => block.trim() && !block.trim().startsWith('#'))
    return {
      slug,
      Component: module.default,
      ...module.meta,
      ...(linkedSource
        ? {
            title: linkedTitle || module.meta.title,
            description: linkedIntro || '',
            readingTime: `${Math.ceil(linkedSource.split(/\s+/).length / 180)} دقائق للقراءة`,
          }
        : {}),
    }
  })
  .sort(
    (a, b) =>
      (a.order ?? 100) - (b.order ?? 100) || a.slug.localeCompare(b.slug),
  )
function documentSlug() {
  const value = decodeURIComponent(location.hash.slice(1))
    .replace(/\.mdx?$/, '')
    .replaceAll('_', '-')
  return value || documents[0]?.slug
}
function App() {
  const [slug, setSlug] = useState(() => documentSlug())
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(
    () => window.matchMedia('(min-width: 721px)').matches,
  )
  useEffect(() => {
    const viewport = window.matchMedia('(min-width: 721px)')
    const handleResize = () => setOpen(viewport.matches)
    viewport.addEventListener('change', handleResize)
    return () => viewport.removeEventListener('change', handleResize)
  }, [])
  useEffect(() => {
    if (!open) return
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        document.getElementById('sidebar-toggle')?.focus()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open])
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('waraq-theme') || 'light'
    } catch {
      return 'light'
    }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('waraq-theme', theme)
    } catch {}
  }, [theme])
  useEffect(() => {
    const handle = () => {
      setSlug(documentSlug())
      if (window.matchMedia('(max-width: 720px)').matches) setOpen(false)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', handle)
    return () => window.removeEventListener('hashchange', handle)
  }, [])
  const current = documents.find((d) => d.slug === slug)
  const [toc, setToc] = useState([])
  useEffect(() => {
    setToc(
      [...document.querySelectorAll('.prose h2')].map((el, i) => {
        el.id = `section-${i}`
        return { id: el.id, title: el.textContent }
      }),
    )
  }, [current])
  useEffect(() => {
    document.title = `${current?.title || 'الوثائق'} — ورق`
  }, [current])
  const shown = documents.filter((d) =>
    `${d.title || d.slug} ${d.description || ''}`.includes(query),
  )
  return (
    <div className={`app ${open ? '' : 'sidebar-collapsed'}`}>
      {open && (
        <button
          className="sidebar-scrim"
          aria-label="إغلاق القائمة"
          onClick={() => setOpen(false)}
        />
      )}
      <Sidebar
        open={open}
        setOpen={setOpen}
        query={query}
        setQuery={setQuery}
        documents={documents}
        shown={shown}
        current={current}
      />
      <div className="main-shell">
        <Topbar
          open={open}
          setOpen={setOpen}
          current={current}
          theme={theme}
          setTheme={setTheme}
        />
        <main>
          <DocumentPage current={current} toc={toc} firstSlug={documents[0]?.slug} />
        </main>
      </div>
    </div>
  )
}
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
