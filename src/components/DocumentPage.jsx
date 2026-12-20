import { MDXProvider } from '@mdx-js/react'
import { mdxComponents } from '../../components'
import { FileText, Check, Command } from 'lucide-react'

function DocumentHeading({ current }) {
  return (
    <div className="document-heading">
      <div className="eyebrow">
        
      </div>
      <h1>{current.title || current.slug}</h1>
      <div className="document-meta">
      </div>
    </div>
  )
}

function DocumentLayout({ current, toc }) {
  const Content = current.Component
  return (
    <div className="document-layout">
      <article className="prose">
        <MDXProvider
          components={
            current.plain ? { ...mdxComponents, h1: () => null } : mdxComponents
          }
        >
          <Content />
        </MDXProvider>
        <footer className="document-footer">
          <span>
            <FileText size={15} /> نهاية الوثيقة، بداية التنفيذ.
          </span>
          <span>كُتبت بعناية · ورق</span>
        </footer>
      </article>
      <aside className="toc">
        <span className="toc-heading">في هذه الوثيقة</span>
        {toc.map((t) => (
          <button
            key={t.id}
            onClick={() =>
              document
                .getElementById(t.id)
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
          >
            {t.title}
          </button>
        ))}
        <div className="toc-tip">
          <Command size={17} />
          <p>
            من الفكرة إلى الوثيقة.
            <br />
            عدّل وثيقتك وشاهد التغيير مباشرة.
          </p>
        </div>
      </aside>
    </div>
  )
}

export function DocumentPage({ current, toc, firstSlug }) {
  if (!current)
    return (
      <div className="not-found">
        <FileText size={36} />
        <h1>لم نعثر على هذه الوثيقة</h1>
        <a href={`#${firstSlug || ''}`}>العودة إلى المكتبة</a>
      </div>
    )
  return (
    <>
      <DocumentHeading current={current} />
      <DocumentLayout current={current} toc={toc} />
    </>
  )
}
