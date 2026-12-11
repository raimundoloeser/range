import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ChartNoAxesCombined, History as HistoryIcon, LayoutList } from 'lucide-react'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import { readAttempts, storageKey, streak } from './activity.js'
import { localDay } from './game.js'
import { dailySlots, questionById, questionsForDay, twoQuestionStart } from './questions.js'
import { History, Progress } from './review.jsx'
import { Answer, Complete, Question, Today } from './session.jsx'
import './style.css'

const navigation = [
  ['today', 'Hoy', LayoutList],
  ['history', 'Historial', HistoryIcon],
  ['progress', 'Progreso', ChartNoAxesCombined],
]
const sameAttempt = (a, b) => a.day === b.day && a.questionId === b.questionId
const localClock = (now = new Date()) => ({ day: localDay(now), hour: now.getHours() })

function App() {
  const [view, setView] = useState({ name: 'today' })
  const [{ day, hour }, setClock] = useState(localClock)
  const [attempts, setAttempts] = useState(readAttempts)
  const [storageError, setStorageError] = useState(false)
  const [work, setWork] = useState(null)
  const [category, setCategory] = useState('all')
  const [period, setPeriod] = useState('all')
  const [progressDays, setProgressDays] = useState(7)
  const main = useRef(null)
  const pending = useRef([])
  const moveFocus = useRef(false)

  useEffect(() => {
    const refreshDay = () => {
      const next = localClock()
      setClock(previous => previous.day === next.day && previous.hour === next.hour ? previous : next)
    }
    const sync = (event) => {
      if (event.key !== storageKey && event.key !== null) return
      const saved = readAttempts()
      pending.current = pending.current.filter(row => !saved.some(item => sameAttempt(row, item)))
      setStorageError(pending.current.length > 0)
      setAttempts([...saved, ...pending.current])
    }
    const timer = setInterval(refreshDay, 15000)
    window.addEventListener('focus', refreshDay)
    window.addEventListener('storage', sync)
    document.addEventListener('visibilitychange', refreshDay)
    return () => {
      clearInterval(timer)
      window.removeEventListener('focus', refreshDay)
      window.removeEventListener('storage', sync)
      document.removeEventListener('visibilitychange', refreshDay)
    }
  }, [])

  useEffect(() => {
    if (!moveFocus.current) return
    window.scrollTo(0, 0)
    main.current.querySelector('h1')?.focus({ preventScroll: true })
    moveFocus.current = false
  }, [view, day])

  function go(name, options) {
    moveFocus.current = true
    setView({ name, ...options })
  }

  const questions = questionsForDay(day)
  const slots = day >= twoQuestionStart ? dailySlots : null
  const dayRows = attempts.filter(item => item.day === day)
  const todayAttempts = new Map(questions.flatMap(question => {
    const attempt = dayRows.find(item => item.questionId === question.id)
    return attempt ? [[question.id, attempt]] : []
  }))
  const dailyWork = work?.day === day ? work : null
  const isLocked = (index) => Boolean(slots && hour < slots[index].hour && !todayAttempts.has(questions[index].id))
  const isPending = (question, index) => !todayAttempts.has(question.id) && !isLocked(index)
  const pendingIndex = questions.findIndex(isPending)
  const chosenIndex = questions.findIndex((question, index) => question.id === dailyWork?.activeId && isPending(question, index))
  const active = chosenIndex === -1 ? pendingIndex : chosenIndex
  const complete = todayAttempts.size === questions.length
  const staleView = view.day && view.day !== day
  const lockedView = view.name === 'exercise' && !staleView && isLocked(view.index)
  const displayed = staleView || lockedView ? { name: 'today' } : view
  const section = displayed.name === 'history-answer' ? 'history'
    : ['history', 'progress'].includes(displayed.name) ? displayed.name : 'today'

  function openQuestion(index, fromSummary = false) {
    if (isLocked(index)) return
    const question = questions[index]
    if (!todayAttempts.has(question.id)) {
      setWork(previous => ({ day, activeId: question.id, drafts: previous?.day === day ? previous.drafts : {} }))
    }
    go('exercise', { index, day, fromSummary })
  }

  function resume() {
    if (complete) go('complete', { day })
    else if (active !== -1) openQuestion(active)
    else go('today')
  }

  function storeDraft(questionId, draft) {
    setWork(previous => ({
      day, activeId: questionId, drafts: { ...(previous?.day === day ? previous.drafts : {}), [questionId]: draft },
    }))
  }

  async function reveal(question, index, estimate) {
    function save() {
      const clockNow = localClock()
      if (clockNow.day !== day || (slots && clockNow.hour < slots[index].hour)) {
        setClock(clockNow)
        return
      }
      const saved = readAttempts()
      const current = [...saved, ...pending.current.filter(row => !saved.some(item => sameAttempt(row, item)))]
      const attempt = { day, index, questionId: question.id, prompt: question.prompt, unit: question.unit, answer: question.answer, estimate }
      if (current.some(item => sameAttempt(item, attempt))) {
        setAttempts(current)
        return
      }
      const next = [...current, attempt]
      try {
        localStorage.setItem(storageKey, JSON.stringify(next))
        pending.current = []
        setStorageError(false)
      } catch {
        pending.current.push(attempt)
        setStorageError(true)
      }
      setAttempts(next)
    }

    if (navigator.locks?.request) {
      try {
        await navigator.locks.request(storageKey, save)
      } catch {
        save()
      }
    } else save()
    moveFocus.current = true
    setView(current => current.name === 'exercise' && current.day === day && current.index === index
      ? { ...current } : current)
  }

  const toToday = () => go('today')
  let content
  if (displayed.name === 'exercise') {
    const index = displayed.index
    const question = questions[index]
    const attempt = todayAttempts.get(question.id)
    const session = { index, questions, attempts: todayAttempts }
    const toSummary = () => go('complete', { day })
    content = attempt ? (
      <Answer key={question.id} question={question} attempt={attempt} session={displayed.fromSummary ? null : session}
        onBack={displayed.fromSummary ? toSummary : toToday} backLabel="Resumen"
        onContinue={displayed.fromSummary ? toSummary : resume}
        continueLabel={displayed.fromSummary ? 'Volver al resumen' : complete ? 'Ver resumen' : active === -1 ? 'Volver a hoy' : 'Siguiente pregunta'} />
    ) : (
      <Question key={question.id} question={question} {...session} onBack={toToday}
        draft={dailyWork?.drafts[question.id] ?? ''} onDraft={value => storeDraft(question.id, value)}
        onReveal={estimate => reveal(question, index, estimate)} />
    )
  } else if (displayed.name === 'complete' && complete) {
    content = <Complete day={day} questions={questions} attempts={todayAttempts} streakDays={streak(attempts, day)}
      onReview={index => openQuestion(index, true)} onProgress={() => go('progress')} />
  } else if (displayed.name === 'history') {
    content = <History attempts={attempts} day={day} category={category} setCategory={setCategory} period={period} setPeriod={setPeriod}
      onOpen={attempt => go('history-answer', { attempt })} onToday={toToday} />
  } else if (displayed.name === 'history-answer') {
    const attempt = displayed.attempt
    const toHistory = () => go('history')
    content = <Answer question={questionById(attempt.questionId)} attempt={attempt} backLabel="Historial" onBack={toHistory}
      onContinue={toHistory} continueLabel="Volver al historial" />
  } else if (displayed.name === 'progress') {
    content = <Progress attempts={attempts} day={day} days={progressDays} setDays={setProgressDays} onToday={toToday} />
  } else {
    content = <Today day={day} questions={questions} attempts={todayAttempts} active={active}
      slots={slots} isLocked={isLocked} complete={complete}
      started={Boolean(dailyWork) || todayAttempts.size > 0} onOpen={openQuestion} onResume={resume} />
  }

  return (
    <div className="app">
      <div className="app-sidebar">
        <header className="brand"><span className="wordmark" aria-label="RANGE">range.</span></header>
        <nav className="app-nav" aria-label="Navegación principal">
          {navigation.map(([id, label, Icon]) => (
            <button key={id} type="button" aria-current={section === id ? 'page' : undefined} onClick={() => go(id)}>
              <Icon aria-hidden="true" /><span>{label}</span>
            </button>
          ))}
        </nav>
      </div>
      <main ref={main} className="app-main">
        {storageError && <p className="storage-notice" role="status">El navegador no pudo guardar los últimos cambios. El progreso se conservará mientras esta pestaña siga abierta.</p>}
        {content}
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(console.error)
}
