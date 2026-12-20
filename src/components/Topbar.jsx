import { ReadingSettings } from './ReadingSettings'
import { Sun, Moon, PanelRightClose, PanelRightOpen, ChevronLeft, BookOpen } from 'lucide-react'

export function Topbar({ open, setOpen, current, theme, setTheme }) {
  return (
    <header className="topbar">
      <div className="breadcrumb">
        <button
          id="sidebar-toggle"
          className="sidebar-toggle"
          aria-controls="document-sidebar"
          aria-expanded={open}
          aria-label={
            open ? 'إخفاء القائمة الجانبية' : 'إظهار القائمة الجانبية'
          }
          title={open ? 'إخفاء القائمة الجانبية' : 'إظهار القائمة الجانبية'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <PanelRightClose size={20} /> : <PanelRightOpen size={20} />}
        </button>
        <BookOpen size={17} />
        <span>مكتبة الوثائق</span>
        <ChevronLeft size={14} />
        <strong>{current?.title || 'الوثيقة غير موجودة'}</strong>
      </div>
      <div className="top-actions">
        <span className="local-status">
          <i /> متصل بمساحتك
        </span>
        <span className="top-separator" />
        <ReadingSettings theme={theme} setTheme={setTheme} />
        <button
          className="theme-toggle"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          aria-label={
            theme === 'light' ? 'تفعيل الوضع الداكن' : 'تفعيل الوضع الفاتح'
          }
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>
      </div>
    </header>
  )
}
