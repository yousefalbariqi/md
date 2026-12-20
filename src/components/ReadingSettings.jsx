import { useEffect, useRef, useState } from 'react'
import { Settings2, X, Minus, Plus, RotateCcw } from 'lucide-react'

const defaults = { size: 16, font: 'modern', palette: 'original', spacing: 2 }
const fonts = {
  modern: { label: 'عصري', family: "'IBM Plex Sans Arabic', Tahoma, sans-serif" },
  classic: { label: 'تقليدي', family: "'Geeza Pro', 'Noto Naskh Arabic', 'Traditional Arabic', serif" },
  simple: { label: 'بسيط', family: 'Tahoma, Arial, sans-serif' },
}
const palettes = [
  { value: 'original', label: 'الأصلية', background: '#ffffff', color: '#26332e' },
  { value: 'paper', label: 'الورقة', background: '#f2f3f0', color: '#303831' },
  { value: 'warm', label: 'الدافئة', background: '#f3ead7', color: '#493e2e' },
  { value: 'dark', label: 'الليلية', background: '#161d1b', color: '#e2eae5' },
]

function readPreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem('waraq-reading')) || {}
    return {
      size: Number.isFinite(saved.size) ? Math.min(26, Math.max(12, saved.size)) : defaults.size,
      font: Object.hasOwn(fonts, saved.font) ? saved.font : defaults.font,
      palette: palettes.some(p => p.value === saved.palette) ? saved.palette : defaults.palette,
      spacing: Number.isFinite(saved.spacing) ? Math.min(2.6, Math.max(1.5, saved.spacing)) : defaults.spacing,
    }
  } catch {
    return defaults
  }
}

export function ReadingSettings({ theme, setTheme }) {
  const dialog = useRef(null)
  const trigger = useRef(null)
  const [open, setOpen] = useState(false)
  const [preferences, setPreferences] = useState(readPreferences)
  const update = patch => setPreferences(value => ({ ...value, ...patch }))
  const close = () => {
    dialog.current.close()
    setOpen(false)
    trigger.current?.focus()
  }

  useEffect(() => {
    const root = document.documentElement
    root.dataset.readingPalette = preferences.palette
    root.style.setProperty('--reader-size', `${preferences.size}px`)
    root.style.setProperty('--reader-font', fonts[preferences.font].family)
    root.style.setProperty('--reader-spacing', preferences.spacing)
    try { localStorage.setItem('waraq-reading', JSON.stringify(preferences)) } catch {}
  }, [preferences])

  const palette = theme === 'dark' ? 'dark' : (preferences.palette === 'dark' ? 'original' : preferences.palette)

  return <>
    <button
      ref={trigger}
      className="theme-toggle reading-settings-toggle"
      aria-label="إعدادات القراءة"
      title="إعدادات القراءة"
      aria-haspopup="dialog"
      aria-controls="reading-settings"
      aria-expanded={open}
      onClick={() => { dialog.current.showModal(); setOpen(true) }}
    ><Settings2 size={19} /></button>

    <dialog
      ref={dialog}
      id="reading-settings"
      className="reading-settings"
      aria-labelledby="reading-settings-title"
      onCancel={event => { event.preventDefault(); close() }}
      onClick={event => { if (event.target === dialog.current) close() }}
    >
      <div className="reading-settings-panel" dir="rtl">
        <header className="reading-settings-header">
          <div><span>على ذوقك</span><h2 id="reading-settings-title">إعدادات القراءة</h2></div>
          <button className="reader-icon-button" onClick={close} aria-label="إغلاق إعدادات القراءة"><X size={21} /></button>
        </header>

        <section className="reading-control" aria-labelledby="reader-size-label">
          <div className="reader-label"><h3 id="reader-size-label">حجم الخط</h3><output aria-live="polite">{preferences.size}</output></div>
          <div className="reader-size-controls">
            <button onClick={() => update({ size: Math.max(12, preferences.size - 1) })} disabled={preferences.size <= 12} aria-label="تصغير الخط"><Minus size={18} /></button>
            <span className="reader-size-sample" aria-hidden="true">ع</span>
            <button onClick={() => update({ size: Math.min(26, preferences.size + 1) })} disabled={preferences.size >= 26} aria-label="تكبير الخط"><Plus size={18} /></button>
          </div>
          <input aria-labelledby="reader-size-label" type="range" min="12" max="26" value={preferences.size} onChange={event => update({ size: Number(event.target.value) })} />
        </section>

        <section className="reading-control" aria-labelledby="reader-theme-label">
          <h3 id="reader-theme-label">خلفية القراءة</h3>
          <div className="reader-palettes">{palettes.map(option => <button
            key={option.value}
            className="reader-palette"
            style={{ '--swatch-background': option.background, '--swatch-color': option.color }}
            aria-pressed={palette === option.value}
            onClick={() => { update({ palette: option.value }); setTheme(option.value === 'dark' ? 'dark' : 'light') }}
          ><span aria-hidden="true">عع</span>{option.label}</button>)}</div>
        </section>

        <section className="reading-control" aria-labelledby="reader-font-label">
          <h3 id="reader-font-label">نوع الخط</h3>
          <div className="reader-fonts">{Object.entries(fonts).map(([value, option]) => <button key={value} style={{ fontFamily: option.family }} aria-pressed={preferences.font === value} onClick={() => update({ font: value })}>{option.label}</button>)}</div>
        </section>

        <section className="reading-control" aria-labelledby="reader-spacing-label">
          <div className="reader-label"><h3 id="reader-spacing-label">تباعد السطور</h3><output>{preferences.spacing.toFixed(1)}</output></div>
          <input aria-labelledby="reader-spacing-label" type="range" min="1.5" max="2.6" step="0.1" value={preferences.spacing} onChange={event => update({ spacing: Number(event.target.value) })} />
        </section>

        <div className="reader-preview" style={{ fontFamily: fonts[preferences.font].family, fontSize: `${preferences.size}px`, lineHeight: preferences.spacing }}>مساحة مريحة لأفكار تستحق القراءة.</div>
        <button className="reader-reset" onClick={() => { setPreferences(defaults); setTheme('light') }}><RotateCcw size={15} /> استعادة الإعدادات الافتراضية</button>
        <p className="reader-save-note">تُحفظ اختياراتك تلقائيًا على هذا المتصفح.</p>
      </div>
    </dialog>
  </>
}
