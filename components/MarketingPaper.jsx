import { ArrowDownLeft, ArrowUp, FileDown, MapPin, MoveHorizontal } from 'lucide-react'
import source from '../documents/الورقة التسويقية لعنوان.md?source-text'

export function MarketingPaper({ children }) {
  const title = source.match(/^#\s+(.+)$/m)?.[1] || 'الورقة التسويقية لعنوان'
  const subtitle = source.split(/\n\s*\n/).find(block => block.trim() && !block.startsWith('#'))
  const postCount = (source.match(/^###\s+المنشور /gm) || []).length
  const goToPosts = () => [...document.querySelectorAll('.marketing-paper h2')].find(el => el.textContent.includes('بنك المنشورات'))?.scrollIntoView({ behavior: 'smooth' })
  return <div className="marketing-paper" dir="rtl">
    <header className="paper-cover">
      <div className="paper-cover-top"><span className="paper-brand"><MapPin size={24}/> عنوان</span><span className="paper-edition">مرجع التسويق</span></div>
      <div className="paper-cover-copy"><span className="paper-kicker">من الفكرة إلى الأثر</span><h1>{title}</h1><p>{subtitle}</p></div>
      <div className="paper-cover-bottom"><button onClick={goToPosts}>تصفّح المنشورات <ArrowDownLeft size={18}/></button><span>{postCount} منشورًا · مساحة للتجربة والتعلّم</span></div>
      <div className="paper-cover-art" aria-hidden="true"><div className="paper-orbit"/><MapPin/><span>ع</span></div>
    </header>
    <div className="paper-tools"><span><MoveHorizontal size={16}/> محتوى واضح. حضور مرتب.</span><button onClick={() => window.print()}><FileDown size={16}/> حفظ PDF</button></div>
    <div className="paper-content">{children}</div>
    <button className="paper-back-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>العودة إلى البداية <ArrowUp size={16}/></button>
  </div>
}
