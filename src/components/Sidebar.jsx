import { FileText, Files, Search, ArrowUpLeft, Layers, X } from 'lucide-react'

export function Sidebar({
  open,
  setOpen,
  query,
  setQuery,
  documents,
  shown,
  current,
}) {
  return (
    <aside
      id="document-sidebar"
      className={`sidebar ${open ? 'is-open' : ''}`}
      inert={!open}
    >
      <button
        className="sidebar-close"
        aria-label="إخفاء القائمة الجانبية"
        onClick={() => {
          setOpen(false)
          document.getElementById('sidebar-toggle')?.focus()
        }}
      >
        <X size={18} />
      </button>
      <a className="brand" href="#">
        <span className="brand-mark">
          <Files size={24} />
        </span>
        <div>
          <strong>
            ورق<span>.</span>
          </strong>
          <small>مساحة لأفكار تستحق التوثيق</small>
        </div>
      </a>
      <div className="workspace">
        <span className="workspace-icon">و</span>
        <div>
          <strong>مساحتي الشخصية</strong>
          <small>مكتبة الوثائق</small>
        </div>
        <span className="personal-badge">شخصي</span>
      </div>
      <label className="search">
        <Search size={17} />
        <input
          aria-label="البحث في الوثائق"
          placeholder="ابحث عن وثيقة..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button onClick={() => setQuery('')} aria-label="مسح البحث">
            <X size={14} />
          </button>
        )}
      </label>
      <div className="nav-label">
        <span>الوثائق</span>
        <span>{String(documents.length).padStart(2, '0')}</span>
      </div>
      <nav aria-label="قائمة الوثائق">
        {shown.map((d) => (
          <a
            key={d.slug}
            className={`nav-item ${current?.slug === d.slug ? 'active' : ''}`}
            href={`#${d.slug}`}
          >
            <FileText size={18} />
            <span>{d.title || d.slug}</span>
            {current?.slug === d.slug && <span className="active-dot" />}
          </a>
        ))}
        {!shown.length && <p className="empty-search">لا توجد وثائق مطابقة</p>}
      </nav>
      <div className="sidebar-note">
        <span className="note-icon">
          <Layers size={19} />
        </span>
        <strong>المحتوى يتغيّر، التصميم يبقى.</strong>
        <p>
          أفكارك في ملفات Markdown.
          <br />
          ومساحة واحدة تجمعها بأناقة.
        </p>
        <span className="code-label">
          صُنع بمنهجية Docs as Code <ArrowUpLeft size={14} />
        </span>
      </div>
      <div className="sidebar-bottom">
        <span>
          <i /> مساحة محلية
        </span>
        <span>v1.0</span>
      </div>
    </aside>
  )
}
