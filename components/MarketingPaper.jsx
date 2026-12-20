import { ArrowDownLeft, ArrowUp, FileDown, MapPin, MoveHorizontal } from 'lucide-react'
import source from '../documents/الورقة التسويقية لعنوان.md?source-text'

export function MarketingPaper({ children }) {
  const title = source.match(/^#\s+(.+)$/m)?.[1] || 'الورقة التسويقية لعنوان'
  const subtitle = source.split(/\n\s*\n/).find(block => block.trim() && !block.startsWith('#'))
  const postCount = (source.match(/^###\s+المنشور /gm) || []).length
  const goToPosts = () => [...document.querySelectorAll('.marketing-paper h2')].find(el => el.textContent.includes('بنك المنشورات'))?.scrollIntoView({ behavior: 'smooth' })
  return 
}
