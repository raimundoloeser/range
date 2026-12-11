import { useState } from 'react'
import { Bookmark, ChevronRight, Circle, CircleCheck, CircleDot, ExternalLink, LockKeyhole } from 'lucide-react'
import { meanError } from './activity.js'
import { errorResult, formatDate, formatNumber, formatPercent, formatStreak } from './format.js'
import { parseEstimate } from './game.js'
import { categoryLabels } from './questions.js'
import { BackButton, Heading, Metrics, PrimaryButton, Segments, categoryIcons, sessionLabels } from './ui.jsx'

const types = { observado: 'Dato observado', calculo: 'Cálculo', estimacion: 'Estimación de escenario' }

export function Today({ day, questions, attempts, active, slots, isLocked, complete, started, onOpen, onResume }) {
  return (
    <section className="screen">
      <Heading date={formatDate(day)}>Sesión diaria</Heading>
      <div className="session-panel">
        <div className="split"><h2>Avance de hoy</h2><span className="numeric amber">{attempts.size} / {questions.length}</span></div>
        <Segments questions={questions} attempts={attempts} active={active} />
      </div>
      <ul className="session-list">
        {questions.map((question, index) => {
          const slot = slots?.[index]
          const locked = isLocked(index)
          const completed = attempts.has(question.id)
          const isActive = index === active
          const inProgress = started && isActive
          const CategoryIcon = locked ? LockKeyhole : categoryIcons[question.category]
          const StatusIcon = completed ? CircleCheck : inProgress ? CircleDot : Circle
          return (
            <li key={question.id}>
              <button type="button" className={isActive ? 'exercise-row active' : 'exercise-row'} disabled={locked} onClick={() => onOpen(index)}>
                <span className="category-icon"><CategoryIcon aria-hidden="true" /></span>
                {locked ? (
                  <span><strong>{slot.label}</strong><span className="muted">Disponible a las {String(slot.hour).padStart(2, '0')}:00</span></span>
                ) : (
                  <>
                    <span><strong>{sessionLabels[question.category]}</strong><span className="muted">{slot && `${slot.label} · `}{question.subcategory}</span></span>
                    <span className="status"><StatusIcon aria-hidden="true" />{completed ? 'Completada' : inProgress ? 'En curso' : 'Pendiente'}</span>
                  </>
                )}
              </button>
            </li>
          )
        })}
      </ul>
      {(complete || active !== -1) &&
        <PrimaryButton onClick={onResume}>{complete ? 'Ver resumen' : started ? 'Continuar sesión' : 'Comenzar sesión'}</PrimaryButton>}
    </section>
  )
}

function SessionHeader({ index, questions, attempts, onBack }) {
  return (
    <div className="heading">
      <div className="split">
        <BackButton onClick={onBack}>Sesión diaria</BackButton>
        <span className="numeric" aria-label={`Pregunta ${index + 1} de ${questions.length}`}>
          {String(index + 1).padStart(2, '0')}/{String(questions.length).padStart(2, '0')}
        </span>
      </div>
      <Segments questions={questions} attempts={attempts} active={index} />
    </div>
  )
}

export function Question({ question, index, questions, attempts, draft, onDraft, onReveal, onBack }) {
  const [invalid, setInvalid] = useState(false)
  const [saving, setSaving] = useState(false)
  const estimateId = 'daily-estimate'
  const scaleNote = question.unit.endsWith(' billions') ? '1 billion = 1.000 millones'
    : question.unit.endsWith(' trillions') ? '1 trillion = 1.000.000 millones' : null
  const describedBy = ['estimate-unit', scaleNote && 'estimate-scale', invalid && 'estimate-error'].filter(Boolean).join(' ')

  async function submit(event) {
    event.preventDefault()
    if (saving) return
    const estimate = parseEstimate(draft)
    setInvalid(estimate === null)
    if (estimate === null) {
      event.currentTarget.elements.estimate.focus()
      return
    }
    setSaving(true)
    try {
      await onReveal(estimate)
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="screen">
      <SessionHeader index={index} questions={questions} attempts={attempts} onBack={onBack} />
      <header className="heading">
        <p className="eyebrow">{categoryLabels[question.category]} · {question.subcategory}</p>
        <h1 tabIndex={-1} className="question-title">{question.prompt}</h1>
        <p className="secondary">{question.period}</p>
      </header>
      <form className="estimate-form" onSubmit={submit} noValidate aria-busy={saving}>
        <div className="estimate-panel">
          <label htmlFor={estimateId}>Tu estimación</label>
          <div className="estimate-line">
            <input id={estimateId} className="estimate-input" name="estimate" type="text"
              inputMode={question.allowSignedInput ? 'text' : 'decimal'} autoComplete="off" spellCheck={false}
              autoCapitalize="off" enterKeyHint="go" placeholder="—" value={draft}
              aria-invalid={invalid || undefined}
              aria-describedby={describedBy}
              onChange={event => { onDraft(event.target.value); setInvalid(false) }} />
            <span id="estimate-unit" className="secondary">{question.unit}</span>
          </div>
          {scaleNote && <p id="estimate-scale" className="muted">{scaleNote}</p>}
        </div>
        {invalid && <p id="estimate-error" className="form-error" role="alert">Ingresa una estimación numérica. Puedes usar coma decimal y signo negativo.</p>}
        <PrimaryButton type="submit">Revelar respuesta</PrimaryButton>
      </form>
    </section>
  )
}

function Comparison({ attempt }) {
  const { estimate, answer } = attempt
  if (answer === 0 && estimate === 0) return null
  const low = Math.min(0, estimate, answer)
  const high = Math.max(0, estimate, answer)
  const scale = Math.max(Math.abs(low), Math.abs(high))
  const scaledLow = low / scale
  const span = high / scale - scaledLow
  const position = value => ((value / scale - scaledLow) / span) * 100
  const zero = position(0)

  return (
    <div className="comparison" aria-hidden="true">
      {[['Tu cifra', estimate], ['Referencia', answer]].map(([label, value]) => {
        const end = position(value)
        return (
          <div className="measure-row" key={label}>
            <span className="muted">{label}</span>
            <span className="track"><span className={label === 'Referencia' ? 'reference-bar' : ''}
              style={{ left: `${Math.min(zero, end)}%`, width: `${Math.abs(end - zero)}%` }} />
              {low < 0 && high > 0 && <i className="zero-marker" style={{ left: `${zero}%` }} />}
            </span>
          </div>
        )
      })}
    </div>
  )
}

export function Answer({ question, attempt, session, onBack, backLabel, onContinue, continueLabel }) {
  const { label, value } = errorResult(attempt)
  const context = question && [question.country, question.company, question.industry, question.period].filter(Boolean).join(' · ')
  const inRange = question?.range && attempt.estimate >= question.range[0] && attempt.estimate <= question.range[1]

  return (
    <section className="screen" aria-label="Respuesta revelada">
      <div className="heading">
        {session ? <SessionHeader {...session} onBack={onBack} /> : <BackButton onClick={onBack}>{backLabel}</BackButton>}
        {question && <p className="eyebrow">{categoryLabels[question.category]}</p>}
        <h1 tabIndex={-1}>{question?.subcategory ?? attempt.prompt}</h1>
        {context && <p className="secondary">{context}</p>}
      </div>
      <div className="answer-panel">
        <div className="heading">
          <p className="eyebrow">{question ? types[question.type] : 'Referencia guardada'}</p>
          <p className="answer-number">{formatNumber(attempt.answer)}</p>
          <p className="secondary">{attempt.unit}</p>
        </div>
        <dl className="answer-stats">
          <div><dt>Tu estimación</dt><dd>{formatNumber(attempt.estimate)}</dd></div>
          <div><dt>{label === 'Error' ? 'Error absoluto' : label}</dt><dd>{value}</dd></div>
        </dl>
        {question?.range && (
          <p className="secondary">Rango razonable <span className="numeric">{formatNumber(question.range[0])}–{formatNumber(question.range[1])}</span> {attempt.unit}. {inRange ? 'Dentro del rango.' : 'Fuera del rango.'}</p>
        )}
        <Comparison attempt={attempt} />
      </div>
      {question ? (
        <>
          <div className="heading"><h2>Explicación</h2><p className="secondary">{question.explanation}</p></div>
          <div className="heading"><h2>Por qué importa</h2><p className="secondary">{question.relevance}</p></div>
          <section className="mental-anchor">
            <Bookmark aria-hidden="true" />
            <div><h2>Referencia mental</h2><p>{question.anchor}</p></div>
          </section>
          <details className="methodology">
            <summary>Metodología y supuestos</summary>
            <p><strong>Enunciado.</strong> {attempt.prompt}</p>
            <p>{question.methodology}</p>
            <p className="muted">Dificultad {question.difficulty}</p>
          </details>
          {question.sources?.length > 0 && (
            <div className="heading sources">
              <h2>{question.sources.length === 1 ? 'Fuente' : 'Fuentes'}</h2>
              <ul>{question.sources.map(({ label, url }) => <li key={url}><a href={url} target="_blank" rel="noreferrer">{label}<ExternalLink aria-hidden="true" /></a></li>)}</ul>
            </div>
          )}
        </>
      ) : <p className="secondary">Este registro anterior conserva el enunciado, tu estimación y la respuesta de referencia.</p>}
      <PrimaryButton onClick={onContinue}>{continueLabel}</PrimaryButton>
    </section>
  )
}

export function ResultRow({ attempt, question, onClick }) {
  const { label, value } = errorResult(attempt)
  return (
    <li>
      <button type="button" className="result-row" onClick={onClick}>
        <span className="row-detail">
          <strong>{question?.subcategory ?? attempt.prompt}</strong>
          <span className="muted">{question ? categoryLabels[question.category] : 'Registro anterior'}</span>
          <span className="muted">Tu cifra <span className="numeric">{formatNumber(attempt.estimate)}</span> · Ref. <span className="numeric">{formatNumber(attempt.answer)}</span> {attempt.unit}</span>
        </span>
        <span className="row-error"><span className="muted">{label}</span><span className="numeric">{value}</span></span>
        <ChevronRight className="row-chevron" aria-hidden="true" />
      </button>
    </li>
  )
}

export function Complete({ day, questions, attempts, streakDays, onReview, onProgress }) {
  return (
    <section className="screen">
      <Heading date={formatDate(day)}>Sesión completada</Heading>
      <Segments questions={questions} attempts={attempts} />
      <Metrics entries={[
        ['Respondidas', `${attempts.size}/${questions.length}`],
        ['Error medio', formatPercent(meanError([...attempts.values()]))],
        ['Racha', formatStreak(streakDays)],
      ]} />
      <section className="heading">
        <h2>Resultados por pregunta</h2>
        <ul className="result-list">{questions.map((question, i) => (
          <ResultRow key={question.id} question={question} attempt={attempts.get(question.id)} onClick={() => onReview(i)} />
        ))}</ul>
      </section>
      <PrimaryButton onClick={onProgress}>Ver mi progreso</PrimaryButton>
    </section>
  )
}
