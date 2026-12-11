import { businessArchive } from './questions/business-archive.js'
import { business } from './questions/business.js'
import { businessExpanded } from './questions/business-expanded.js'
import { macro } from './questions/macro.js'
import { macroExpanded } from './questions/macro-expanded.js'
import { reasoning } from './questions/reasoning.js'
import { reasoningObserved } from './questions/reasoning-observed.js'
import { reasoningScenarios } from './questions/reasoning-scenarios.js'
import { macroSupplement, businessSupplement, reasoningSupplement } from './questions/supplement.js'
import { dayIndex } from './game.js'

export const categoryLabels = {
  macro: 'Macroeconomía y mundo real',
  business: 'Empresas e industrias',
  reasoning: 'Estimaciones y razonamiento',
}

const banks = {
  macro: [...macro, ...macroExpanded, ...macroSupplement],
  business: [...business, ...businessExpanded, ...businessSupplement, ...businessArchive],
  reasoning: [...reasoning, ...reasoningObserved, ...reasoningScenarios, ...reasoningSupplement],
}
const questionsById = new Map(Object.entries(banks).flatMap(([category, bank]) =>
  bank.map((question) => [question.id, { ...question, category }])))
const launchDay = '2026-12-08'
export const twoQuestionStart = '2026-12-11'
export const dailySlots = [
  { label: 'Mañana', hour: 7 },
  { label: 'Tarde', hour: 14 },
]

const launchSchedule = [
  ['cl-deuda-gobierno-general-2024', 'vale-costo-c1-hierro-2024', 'mx-parque-vehicular-2024'],
  ['br-pib-nominal-2024', 'latam-cask-sin-combustible-2024', 'bodega-capacidad-muelles-escenario'],
  ['ar-ipc-dic-2024', 'femsa-tiendas-oxxo-mexico-2024', 'cl-hogares-censados-2024'],
]

// The categories rotate across both slots. Each item appears once before the cycle repeats.
const schedule = [
  ['br-intereses-sector-publico-2024', 'asur-trafico-total-2025'],
  ['cl-hogares-arriendo-censo-2024', 'ar-pib-real-avance-2025'],
  ['cmpc-consumo-energia-renovable-2025', 'servicio-punto-equilibrio-escenario'],
  ['co-informalidad-2024', 'globant-margen-neto-2024'],
  ['br-usuarios-internet-wdi-2024', 'cl-reservas-meses-importacion-wdi-2024'],
  ['isa-proyectos-operacion-2024', 'agua-no-facturada-escenario'],
  ['pe-deficit-fiscal-memoria-2024', 'pampa-mezcla-gas-2024'],
  ['pe-banda-ancha-fija-wdi-2024', 'mx-tasa-objetivo-dic-2025'],
  ['itau-roe-gerencial-2024', 'flota-consumo-diesel-escenario'],
  ['jp-cuenta-corriente-wdi-2024', 'celsia-capacidad-renovable-2025'],
  ['hotel-noches-habitacion-escenario', 'pe-reservas-netas-2024'],
  ['banorte-indice-capitalizacion-2024', 'cl-personas-mayores-wdi-2024'],
  ['co-pib-nominal-wdi-2024', 'ypf-apalancamiento-neto-2024'],
  ['tuberia-aumento-caudal-escenario', 'mx-exportaciones-pib-wdi-2024'],
  ['credicorp-roe-reportado-2024', 'fibra-clientes-addressable-escenario'],
  ['br-meta-selic-dic-2024', 'bancolombia-cartera-neta-2024'],
  ['bateria-energia-util-escenario', 'mx-manufactura-wdi-2024'],
  ['inretail-margen-ebitda-2024', 'ferry-viajes-anuales-escenario'],
  ['in-ahorro-nacional-wdi-2024', 'ccu-mezcla-ventas-chile-2024'],
  ['co-acceso-electricidad-wdi-2024', 'ar-cuenta-corriente-wdi-2024'],
  ['petrobras-participacion-presal-2024', 'agua-lluvia-techo-escenario'],
  ['de-manufactura-wdi-2024', 'bimbo-vencimiento-promedio-2024'],
  ['carga-electrica-capacidad-escenario', 'pe-inversion-fija-wdi-2024'],
  ['banco-chile-retorno-capital-reservas-2024', 'ar-urbanizacion-wdi-2024'],
  ['cl-pib-per-capita-wdi-2024', 'nutresa-margen-ebitda-2024'],
  ['camion-cisterna-litros-escenario', 'us-fed-limite-superior-dic-2024'],
  ['falabella-margen-ebitda-2024', 'co-lineas-moviles-wdi-2024'],
  ['ar-agricultura-pib-wdi-2024', 'cementos-argos-despachos-colombia-2024'],
  ['adquirencia-comisiones-escenario', 'mundo-demanda-electricidad-2024'],
  ['minsur-estano-refinado-peru-2024', 'ar-poblacion-wdi-2024'],
  ['br-credito-privado-wdi-2024', 'cemex-apalancamiento-covenant-2024'],
  ['frigorifico-rotacion-pallets-escenario', 'co-desempleo-dane-2024'],
  ['embraer-entregas-aeronaves-2024', 'calzada-volumen-asfalto-escenario'],
  ['cl-tpm-dic-2024', 'buenaventura-plata-operaciones-directas-2024'],
  ['mx-banda-ancha-fija-wdi-2024', 'mundo-generacion-renovable-2024'],
  ['america-movil-suscriptores-moviles-2024', 'tejado-solar-paneles-escenario'],
  ['pe-pib-per-capita-wdi-2024', 'sqm-capacidad-carbonato-2024'],
  ['br-poblacion-wdi-2024', 'mundo-produccion-acero-crudo-2024'],
  ['mercadolibre-gmv-2024', 'nave-ventilacion-volumen-escenario'],
  ['co-credito-privado-wdi-2024', 'weg-ingresos-mercados-externos-2024'],
  ['planta-reciclaje-volumen-escenario', 'ar-pib-per-capita-wdi-2024'],
  ['ecopetrol-reposicion-reservas-2024', 'capacidad-tanque-cilindrico-escenario'],
  ['mx-remesas-recibidas-2024', 'nu-clientes-grupo-2024'],
  ['lima-linea-1-pasajeros-2024', 'cn-pib-nominal-wdi-2024'],
  ['ferreycorp-mezcla-posventa-2024', 'clinica-capacidad-consultas-escenario'],
]

export function questionsForDay(day) {
  const beforeChange = day < twoQuestionStart
  const cycle = beforeChange ? launchSchedule : schedule
  const offset = dayIndex(day) - dayIndex(beforeChange ? launchDay : twoQuestionStart)
  const index = ((offset % cycle.length) + cycle.length) % cycle.length
  return cycle[index].map(id => questionsById.get(id))
}

export function questionById(id) {
  return questionsById.get(id)
}
