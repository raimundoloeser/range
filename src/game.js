export function localDay(date = new Date()) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
  return local.toISOString().slice(0, 10)
}

export function dayIndex(day) {
  return Math.floor(Date.parse(day) / 86400000)
}

export function parseEstimate(input) {
  const value = input.trim().replace(/[\s\u00a0\u202f]/g, '')
  if (!/^[+-]?(?:\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:[.,]\d+)?)(?:e[+-]?\d+)?$/i.test(value)) return null
  const sign = value.startsWith('-') ? -1 : 1
  const [mantissa, exponent = '0'] = value.replace(/^[+-]/, '').toLowerCase().split('e')
  const normalized = /^\d{1,3}(?:\.\d{3})+(?:,\d+)?$/.test(mantissa)
    ? mantissa.replaceAll('.', '').replace(',', '.')
    : mantissa.replace(',', '.')
  const number = sign * Number(normalized + 'e' + exponent)
  return Number.isFinite(number) ? number : null
}

export function relativeError(estimate, answer) {
  return answer === 0 ? null : Math.abs(estimate / answer - 1)
}
