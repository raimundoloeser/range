import { businessArchive } from './questions/business-archive.js'
import { business } from './questions/business.js'
import { macro } from './questions/macro.js'
import { reasoning } from './questions/reasoning.js'
import { dayIndex } from './game.js'

export const categoryLabels = {
  macro: 'Macroeconomía y mundo real',
  business: 'Empresas e industrias',
  reasoning: 'Estimaciones y razonamiento',
}

const banks = { macro, business: [...business, ...businessArchive], reasoning }
const questionsById = new Map(Object.entries(banks).flatMap(([category, bank]) =>
  bank.map((question) => [question.id, { ...question, category }])))
const firstDay = '2026-12-08'

// Editorial order balances subjects within each day and across consecutive days.
const schedule = [
  ['cl-deuda-gobierno-general-2024', 'vale-costo-c1-hierro-2024', 'mx-parque-vehicular-2024'],
  ['br-pib-nominal-2024', 'latam-cask-sin-combustible-2024', 'bodega-capacidad-muelles-escenario'],
  ['ar-ipc-dic-2024', 'femsa-tiendas-oxxo-mexico-2024', 'cl-hogares-censados-2024'],
  ['pe-reservas-netas-2024', 'ypf-apalancamiento-neto-2024', 'agua-lluvia-techo-escenario'],
  ['co-informalidad-2024', 'america-movil-suscriptores-moviles-2024', 'lima-linea-1-pasajeros-2024'],
  ['mx-remesas-recibidas-2024', 'credicorp-roe-reportado-2024', 'carga-electrica-capacidad-escenario'],
  ['us-fed-limite-superior-dic-2024', 'ecopetrol-reposicion-reservas-2024', 'capacidad-tanque-cilindrico-escenario'],
  ['mundo-demanda-electricidad-2024', 'weg-ingresos-mercados-externos-2024', 'fibra-clientes-addressable-escenario'],
]

export function questionsForDay(day) {
  const offset = dayIndex(day) - dayIndex(firstDay)
  const index = ((offset % schedule.length) + schedule.length) % schedule.length
  return schedule[index].map((id) => questionsById.get(id))
}

export function questionById(id) {
  return questionsById.get(id)
}
