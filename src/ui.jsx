import { ArrowLeft, ArrowRight, Building2, Calculator, Globe2 } from 'lucide-react'
import { categoryLabels } from './questions.js'

export const categoryIcons = { macro: Globe2, business: Building2, reasoning: Calculator }
export const sessionLabels = { macro: 'Macroeconomía', business: categoryLabels.business, reasoning: categoryLabels.reasoning }

export function Heading({ date, children, detail }) {
  return (
    <header className="heading">
      {date && <p className="eyebrow">{date}</p>}
      <h1 tabIndex={-1}>{children}</h1>
      {detail && <p className="secondary">{detail}</p>}
    </header>
  )
}

export function BackButton({ children, onClick }) {
  return <button className="back-button" type="button" onClick={onClick}><ArrowLeft aria-hidden="true" />{children}</button>
}

export function PrimaryButton({ children, onClick, type = 'button' }) {
  return <button className="primary-button" type={type} onClick={onClick}>{children}<ArrowRight aria-hidden="true" /></button>
}

export function Segments({ questions, attempts, active }) {
  const count = questions.filter(question => attempts.has(question.id)).length
  return (
    <div className="segments" role="progressbar" aria-label="Preguntas respondidas" aria-valuenow={count} aria-valuemin={0} aria-valuemax={questions.length}>
      {questions.map((question, i) => (
        <span key={question.id} data-status={attempts.has(question.id) ? 'done' : i === active ? 'active' : undefined} />
      ))}
    </div>
  )
}

export function Metrics({ entries }) {
  return (
    <dl className="metrics">
      {entries.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
  )
}
