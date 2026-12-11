import { useState } from 'react'
import { countClose, groupByDay, inPeriod, meanError, streak } from './activity.js'
import { formatDate, formatPercent, formatPoints, formatShortDate, formatStreak } from './format.js'
import { dayIndex } from './game.js'
import { categoryLabels, questionById } from './questions.js'
import { ResultRow } from './session.jsx'
import { Heading, Metrics, PrimaryButton } from './ui.jsx'

export function History({ attempts, day, category, setCategory, period, setPeriod, onOpen, onToday }) {
  const [limit, setLimit] = useState(6)
  const rows = attempts.filter(attempt => (
    (category === 'all' || questionById(attempt.questionId)?.category === category) &&
    (period === 'all' || inPeriod(attempt.day, day, Number(period)))
  ))
  const groups = [...groupByDay(rows)].sort(([a], [b]) => b.localeCompare(a))

  return (
    <section className="screen">
      <Heading>Historial</Heading>
      {attempts.length ? (
        <>
          <div className="filters">
            <label>Categoría
              <select value={category} onChange={event => { setCategory(event.target.value); setLimit(6) }}>
                <option value="all">Todas las categorías</option>
                {Object.entries(categoryLabels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
              </select>
            </label>
            <label>Fecha
              <select value={period} onChange={event => { setPeriod(event.target.value); setLimit(6) }}>
                <option value="all">Todas las fechas</option>
                <option value="1">Hoy</option>
                <option value="7">Últimos 7 días</option>
                <option value="30">Últimos 30 días</option>
              </select>
            </label>
          </div>
          {groups.length ? groups.slice(0, limit).map(([date, entries]) => (
            <section className="heading" key={date}>
              <h2>{formatDate(date)}</h2>
              <ul className="result-list">{[...entries].sort((a, b) => a.index - b.index).map((entry, i) => (
                <ResultRow key={entry.questionId ?? `anterior-${entry.index}-${i}`}
                  question={questionById(entry.questionId)} attempt={entry} onClick={() => onOpen(entry)} />
              ))}</ul>
            </section>
          )) : <p className="secondary" role="status">No hay respuestas para estos filtros.</p>}
          {groups.length > limit && <button type="button" className="back-button older-button" onClick={() => setLimit(limit + 6)}>Ver días anteriores</button>}
        </>
      ) : (
        <div className="heading empty-state">
          <p>Tu historial aparecerá con la primera respuesta revelada.</p>
          <PrimaryButton onClick={onToday}>Ir a la sesión diaria</PrimaryButton>
        </div>
      )}
    </section>
  )
}

function ErrorChart({ series }) {
  if (series.length < 2) return <p className="secondary">La evolución aparecerá cuando tengas resultados en al menos dos días distintos.</p>

  const width = 600
  const height = 128
  const max = Math.max(0.1, ...series.map(({ error }) => error))
  const first = dayIndex(series[0].day)
  const last = dayIndex(series[series.length - 1].day)
  const path = series.map(({ day, error }) => [
    2 + (dayIndex(day) - first) / (last - first) * (width - 4),
    2 + (1 - error / max) * (height - 4),
  ].join(',')).join(' ')

  return (
    <div className="chart">
      <div className="y-labels numeric" aria-hidden="true"><span>{formatPercent(max)}</span><span>{formatPercent(max / 2)}</span><span>0%</span></div>
      <svg className="plot" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" role="img"
        aria-label={`Error medio por día. ${series.map(({ day, error }) => `${formatShortDate(day)}, ${formatPercent(error)}`).join('. ')}`}>
        {[2, height / 2, height - 2].map(y => <line key={y} x1={0} x2={width} y1={y} y2={y} />)}
        <polyline points={path} />
      </svg>
      <div className="x-labels numeric" aria-hidden="true">
        <span>{formatShortDate(series[0].day)}</span><span>{formatShortDate(series[series.length - 1].day)}</span>
      </div>
    </div>
  )
}

export function Progress({ attempts, day, days, setDays, onToday }) {
  const rows = days ? attempts.filter(item => inPeriod(item.day, day, days)) : attempts
  const previous = days ? attempts.filter(item => inPeriod(item.day, day, days, days)) : []
  const currentMean = meanError(rows)
  const previousMean = meanError(previous)
  const delta = currentMean !== null && previousMean !== null ? currentMean - previousMean : null
  const series = [...groupByDay(rows)].map(([date, entries]) => ({ day: date, error: meanError(entries) }))
    .filter(({ error }) => error !== null).sort((a, b) => a.day.localeCompare(b.day))
  const over = rows.filter(item => item.estimate > item.answer).length
  const under = rows.filter(item => item.estimate < item.answer).length

  return (
    <section className="screen">
      <Heading>Progreso</Heading>
      {!attempts.length ? (
        <div className="heading empty-state">
          <p>Revela tu primera respuesta para empezar a medir tu progreso.</p>
          <PrimaryButton onClick={onToday}>Ir a la sesión diaria</PrimaryButton>
        </div>
      ) : (
        <>
          <Metrics entries={[
            ['Error medio', formatPercent(currentMean)],
            ['Respondidas', rows.length],
            ['Racha actual', formatStreak(streak(attempts, day))],
            ['Dentro del 10 %', countClose(rows)],
          ]} />
          <section className="chart-panel">
            <div className="split">
              <h2>Error medio diario</h2>
              <div className="periods" role="group" aria-label="Período de progreso">
                {[7, 30, 0].map(period => <button key={period} type="button" aria-pressed={days === period} onClick={() => setDays(period)}>{period ? `${period} d` : 'Todo'}</button>)}
              </div>
            </div>
            <ErrorChart series={series} />
            {days > 0 && <p className="muted">
              {delta === null ? 'Aún faltan resultados para comparar con el período anterior.'
                : Math.abs(delta) < 0.0005 ? `Error medio similar al de los ${days} días anteriores.`
                  : `${formatPoints(Math.abs(delta))} pp ${delta < 0 ? 'menos' : 'más'} de error frente a los ${days} días anteriores.`}
            </p>}
          </section>
          <section className="heading">
            <h2>Error por categoría</h2>
            <dl className="category-results">
              {Object.entries(categoryLabels).map(([key, label]) => (
                <div key={key}><dt>{label}</dt><dd className="numeric">{formatPercent(meanError(rows.filter(item => questionById(item.questionId)?.category === key)))}</dd></div>
              ))}
            </dl>
          </section>
          {rows.length > 0 && <p className="secondary"><strong>Sesgo de estimación.</strong> {over} por encima · {under} por debajo · {rows.length - over - under} exactas</p>}
          <details className="methodology">
            <summary>Cómo se mide el error</summary>
            <p>El error mide la diferencia absoluta como porcentaje de la magnitud de la referencia. Para las estimaciones se usa el escenario central. Si la referencia es cero, se muestra la diferencia en la unidad original y se excluye del promedio.</p>
            <p>La racha cuenta días consecutivos con todas las preguntas de ese día respondidas. Los registros anteriores sin categoría cuentan en el total general.</p>
          </details>
        </>
      )}
    </section>
  )
}
