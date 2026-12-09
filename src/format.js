import { relativeError } from './game.js'

const locale = 'es-CL'
const numbers = new Intl.NumberFormat(locale, { maximumSignificantDigits: 8 })
const percentages = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 })
const dates = new Intl.DateTimeFormat(locale, { dateStyle: 'full', timeZone: 'UTC' })
const shortDates = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', timeZone: 'UTC' })
const points = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 })

export const formatNumber = value => numbers.format(value)
export const formatPercent = value => value === null ? '—' : percentages.format(value)
export const formatDate = day => dates.format(new Date(day))
export const formatShortDate = day => shortDates.format(new Date(day))
export const formatStreak = days => days + (days === 1 ? ' día' : ' días')
export const formatPoints = value => points.format(value * 100)

export function errorResult({ estimate, answer, unit }) {
  const error = relativeError(estimate, answer)
  return error === null
    ? { label: 'Diferencia', value: `${formatNumber(Math.abs(estimate - answer))} ${unit}` }
    : { label: 'Error', value: formatPercent(error) }
}
