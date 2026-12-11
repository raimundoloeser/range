import { dayIndex, relativeError } from './game.js'
import { exerciseStart, questionById, questionsForDay } from './questions.js'

export const storageKey = 'range-attempts-v1'
const renamedUnits = {
  'billones de BRL': 'BRL trillions',
  'billones de COP': 'COP trillions',
  'billones de USD': 'USD trillions',
  'miles de millones de USD': 'USD billions',
}

function normalizeAttempt(attempt) {
  const question = questionById(attempt.questionId)
  if (!question) return attempt
  if (attempt.day >= exerciseStart) {
    const index = questionsForDay(attempt.day).findIndex(entry => entry.id === question.id)
    if (index !== -1 && index !== attempt.index) attempt = { ...attempt, index }
  }
  if (question.previousUnit && attempt.unit === question.previousUnit) {
    return {
      ...attempt, unit: question.unit, prompt: question.prompt,
      answer: attempt.answer / question.previousDivisor,
      estimate: attempt.estimate / question.previousDivisor,
    }
  }
  if (renamedUnits[attempt.unit] === question.unit) {
    return { ...attempt, unit: question.unit, prompt: question.prompt }
  }
  return attempt
}

export function readAttempts() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey))
    return Array.isArray(data) ? data.map(normalizeAttempt) : []
  } catch {
    return []
  }
}

export function groupByDay(attempts) {
  const days = new Map()
  for (const attempt of attempts) {
    if (!days.has(attempt.day)) days.set(attempt.day, [])
    days.get(attempt.day).push(attempt)
  }
  return days
}

export function meanError(attempts) {
  const errors = attempts.map(({ estimate, answer }) => relativeError(estimate, answer))
    .filter(Number.isFinite)
  return errors.length ? errors.reduce((sum, error) => sum + error / errors.length, 0) : null
}

export function countClose(attempts) {
  return attempts.filter(({ estimate, answer }) => {
    const error = relativeError(estimate, answer)
    return error !== null && error <= 0.1 + Number.EPSILON
  }).length
}

export function streak(attempts, today) {
  const completed = new Set()
  for (const [day, rows] of groupByDay(attempts)) {
    const current = new Set(rows.map(({ questionId }) => questionId).filter(Boolean))
    if (day >= exerciseStart) {
      if (questionsForDay(day).every(question => current.has(question.id))) completed.add(dayIndex(day))
    } else {
      const legacy = new Set(rows.filter(row => !row.questionId).map(({ index }) => index))
      if (current.size >= 3 || [0, 1, 2].every(index => legacy.has(index))) completed.add(dayIndex(day))
    }
  }

  let date = dayIndex(today)
  if (!completed.has(date)) date -= 1
  let length = 0
  while (completed.has(date)) {
    length += 1
    date -= 1
  }
  return length
}

export function inPeriod(day, today, length, offset = 0) {
  const age = dayIndex(today) - dayIndex(day)
  return age >= offset && age < offset + length
}
