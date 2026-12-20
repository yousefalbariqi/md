import { Children } from 'react'
import { Info, Lightbulb, TriangleAlert, CheckCircle2, ArrowUpLeft } from 'lucide-react'
export function Card({ title, icon: Icon, children, className = '' }) { return <section className={`card ${className}`}>{Icon && <span className="card-icon"><Icon size={21}/></span>}{title && <h3>{title}</h3>}{children}</section> }
export function Grid({ columns = 3, children }) { return <div className="grid" style={{ '--columns': Math.min(4, Math.max(1, Number(columns) || 3)) }}>{children}</div> }
export function Stack({ children, gap = 'md' }) { return <div className={`stack gap-${['sm', 'md', 'lg'].includes(gap) ? gap : 'md'}`}>{children}</div> }
export function Callout({ title, type = 'info', children }) { const Icon = ({ info: Info, tip: Lightbulb, warning: TriangleAlert, success: CheckCircle2 })[type] || Info; return <aside className={`callout callout-${type}`}><Icon size={21}/><div>{title && <strong>{title}</strong>}<div>{children}</div></div></aside> }
export function Features({ children }) { return <div className="features">{children}</div> }
export function Steps({ children }) { return <ol className="steps">{Children.toArray(children).map((child, i) => <li key={i}><span className="step-number">{String(i + 1).padStart(2, '0')}</span><div>{child}</div></li>)}</ol> }
export function Badge({ children, tone = 'green' }) { return <span className={`badge badge-${tone}`}>{children}</span> }
export function Table({ children, ...props }) { return <div className="table-scroll"><table {...props}>{children}</table></div> }
export function Quote({ children, author }) { return <figure className="quote"><span aria-hidden="true">“</span><blockquote>{children}</blockquote>{author && <figcaption>— {author}</figcaption>}</figure> }
export function Divider() { return <hr/> }
export function Metric({ label, value, change, note }) { return <div className="metric"><span>{label}</span><strong dir="auto">{value}</strong>{change && <small><ArrowUpLeft size={14}/>{change}</small>}{note && <p>{note}</p>}</div> }
export const mdxComponents = { Card, Grid, Stack, Callout, Features, Steps, Badge, Table, Quote, Divider, Metric, table: Table }
