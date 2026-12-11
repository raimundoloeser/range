import { businessArchive } from './questions/business-archive.js'
import { business } from './questions/business.js'
import { businessExpanded } from './questions/business-expanded.js'
import { businessDaily } from './questions/double-business.js'
import { macroDaily } from './questions/double-macro.js'
import { reasoningDailyObserved } from './questions/double-observed.js'
import { reasoningDailyScenarios } from './questions/double-scenarios.js'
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
  macro: [...macro, ...macroExpanded, ...macroSupplement, ...macroDaily],
  business: [...business, ...businessExpanded, ...businessSupplement, ...businessArchive, ...businessDaily],
  reasoning: [...reasoning, ...reasoningObserved, ...reasoningScenarios, ...reasoningSupplement, ...reasoningDailyObserved, ...reasoningDailyScenarios],
}
const questionsById = new Map(Object.entries(banks).flatMap(([category, bank]) =>
  bank.map((question) => [question.id, { ...question, category }])))
const launchDay = '2026-12-08'
export const exerciseStart = '2026-12-11'
export const questionsPerExercise = 3
const dailySlots = [
  { title: 'Ejercicio de la mañana', hour: 7 },
  { title: 'Ejercicio de la tarde', hour: 14 },
]
const launchSlot = [{ title: null, hour: 0 }]

export function slotsForDay(day) {
  return day < exerciseStart ? launchSlot : dailySlots
}

const launchSchedule = [
  ['cl-deuda-gobierno-general-2024', 'vale-costo-c1-hierro-2024', 'mx-parque-vehicular-2024'],
  ['br-pib-nominal-2024', 'latam-cask-sin-combustible-2024', 'bodega-capacidad-muelles-escenario'],
  ['ar-ipc-dic-2024', 'femsa-tiendas-oxxo-mexico-2024', 'cl-hogares-censados-2024'],
]

// Each row is a day, with one question per category in each exercise.
const schedule = [
  [
    'br-intereses-sector-publico-2024', 'celsia-capacidad-renovable-2025', 'pe-internet-escala-2024',
    'ar-pib-real-avance-2025', 'asur-trafico-total-2025', 'cl-hogares-arriendo-censo-2024',
  ],
  [
    'co-cuenta-corriente-escala-2024', 'weg-roic-2025', 'fisica-estanques-bombeo',
    'pe-reservas-meses-escala-2024', 'mercadolibre-gmv-2024', 'fermi-buses-ingresos',
  ],
  [
    'mx-manufactura-wdi-2024', 'cmpc-consumo-energia-renovable-2025', 'ar-poblacion-wdi-2024',
    'jp-pib-nominal-escala-2024', 'ferreycorp-mezcla-posventa-2024', 'fermi-comedor-laboral',
  ],
  [
    'cl-credito-privado-escala-2024', 'femsa-spin-usuarios-activos-2024', 'nave-ventilacion-volumen-escenario',
    'co-exportaciones-pib-escala-2024', 'inretail-margen-ebitda-2024', 'fibra-clientes-addressable-escenario',
  ],
  [
    'pe-reservas-netas-2024', 'sqm-capacidad-carbonato-2024', 'co-acceso-electricidad-wdi-2024',
    'in-ahorro-nacional-wdi-2024', 'banorte-crecimiento-cartera-consumo-2024', 'ferry-viajes-anuales-escenario',
  ],
  [
    'br-cuenta-corriente-escala-2024', 'globant-margen-neto-2024', 'cl-personas-mayores-wdi-2024',
    'co-credito-privado-wdi-2024', 'minsur-estano-refinado-peru-2024', 'planta-reciclaje-volumen-escenario',
  ],
  [
    'pe-manufactura-escala-2024', 'bancolombia-cartera-neta-2024', 'br-usuarios-internet-wdi-2024',
    'mx-tasa-objetivo-dic-2025', 'latam-margen-operativo-ajustado-2024', 'fermi-centro-comercial-vacancia',
  ],
  [
    'us-fed-limite-superior-dic-2024', 'ecopetrol-inversiones-capital-2024', 'ar-urbanizacion-wdi-2024',
    'br-inversion-fija-escala-2024', 'america-movil-suscriptores-moviles-2024', 'flota-consumo-diesel-escenario',
  ],
  [
    'mx-credito-privado-escala-2024', 'petrobras-participacion-presal-2024', 'adquirencia-comisiones-escenario',
    'pe-agricultura-pib-escala-2024', 'banco-chile-utilidad-neta-2024', 'tuberia-aumento-caudal-escenario',
  ],
  [
    'mundo-generacion-renovable-2024', 'bimbo-deuda-denominada-usd-2024', 'pe-urbanizacion-escala-2024',
    'co-pib-nominal-wdi-2024', 'ypf-deuda-neta-2024', 'frigorifico-rotacion-pallets-escenario',
  ],
  [
    'mx-remesas-recibidas-2024', 'credicorp-roe-reportado-2024', 'ar-lineas-moviles-escala-2024',
    'co-inversion-fija-escala-2024', 'falabella-utilidad-anual-2024', 'capacidad-tanque-cilindrico-escenario',
  ],
  [
    'pe-deficit-fiscal-memoria-2024', 'itau-roe-gerencial-2024', 'cl-internet-escala-2024',
    'jp-cuenta-corriente-wdi-2024', 'cemex-reduccion-deuda-obligaciones-2024', 'clinica-capacidad-consultas-escenario',
  ],
  [
    'mx-reservas-meses-escala-2024', 'nutresa-margen-ebitda-2024', 'fisica-pallets-volumen',
    'ar-pib-nominal-escala-2024', 'nu-actividad-clientes-4t2024', 'pe-banda-ancha-fija-wdi-2024',
  ],
  [
    'mx-comercio-total-escala-2024', 'cementos-argos-despachos-colombia-2024', 'bateria-energia-util-escenario',
    'ar-ipc-dic-2024', 'embraer-entregas-aeronaves-2024', 'fermi-empaque-rechazos',
  ],
  [
    'pe-pib-per-capita-wdi-2024', 'meli-inversion-logistica-oficinas-2024', 'fisica-paneles-produccion-anual',
    'cl-inversion-fija-escala-2024', 'banorte-indice-capitalizacion-2024', 'co-lineas-moviles-wdi-2024',
  ],
  [
    'ar-cuenta-corriente-wdi-2024', 'weg-ingresos-mercados-externos-2024', 'fisica-escala-mapa',
    'cl-deuda-gobierno-general-2024', 'ferreycorp-parque-caterpillar-2024', 'fermi-centro-datos-energia',
  ],
  [
    'co-informalidad-2024', 'pampa-mezcla-gas-2024', 'br-mayores-65-escala-2024',
    'mx-exportaciones-pib-wdi-2024', 'buenaventura-oro-operaciones-directas-2024', 'camion-cisterna-litros-escenario',
  ],
  [
    'co-agricultura-pib-escala-2024', 'ypf-apalancamiento-neto-2024', 'mx-banda-ancha-fija-wdi-2024',
    'br-meta-selic-dic-2024', 'falabella-margen-ebitda-2024', 'servicio-punto-equilibrio-escenario',
  ],
  [
    'mundo-produccion-acero-crudo-2024', 'globant-ingresos-2024', 'calzada-volumen-asfalto-escenario',
    'cl-pib-per-capita-wdi-2024', 'vale-costo-c1-hierro-2024', 'mx-parque-vehicular-2024',
  ],
  [
    'br-credito-privado-wdi-2024', 'amx-unidades-fijas-2024', 'fermi-casilleros-paquetes',
    'pe-crecimiento-real-escala-2024', 'sqm-ingresos-netos-2024', 'co-poblacion-escala-2024',
  ],
  [
    'mundo-demanda-electricidad-2024', 'isa-utilidad-neta-2024', 'fermi-red-cafes-ventas',
    'pe-cuenta-corriente-escala-2024', 'bimbo-vencimiento-promedio-2024', 'br-poblacion-wdi-2024',
  ],
  [
    'ar-agricultura-pib-wdi-2024', 'bancolombia-crecimiento-depositos-2024', 'hotel-noches-habitacion-escenario',
    'br-exportaciones-pib-escala-2024', 'ccu-mezcla-ventas-chile-2024', 'lima-linea-1-pasajeros-2024',
  ],
  [
    'ar-inversion-fija-escala-2024', 'petrobras-utilizacion-refinerias-2024', 'fisica-ascensor-carga',
    'co-desempleo-dane-2024', 'femsa-tiendas-oxxo-mexico-2024', 'agua-no-facturada-escenario',
  ],
  [
    'cl-reservas-meses-importacion-wdi-2024', 'embraer-free-cash-flow-2024', 'fisica-cinta-transportadora',
    'ar-comercio-total-escala-2024', 'cemex-apalancamiento-covenant-2024', 'fermi-aserradero-rendimiento',
  ],
  [
    'cl-tpm-dic-2024', 'credicorp-bcp-cost-of-risk-2024', 'tejado-solar-paneles-escenario',
    'cn-manufactura-escala-2024', 'ecopetrol-reposicion-reservas-2024', 'mx-mayores-65-escala-2024',
  ],
  [
    'mx-pib-nominal-escala-2024', 'latam-cask-sin-combustible-2024', 'fisica-transporte-frecuencia',
    'pe-exportaciones-pib-escala-2024', 'nu-clientes-grupo-2024', 'co-urbanizacion-escala-2024',
  ],
  [
    'mundo-crecimiento-demanda-energia-2024', 'nutresa-ventas-chocolates-2024', 'fermi-suscripcion-cuentas',
    'br-pib-nominal-2024', 'inretail-farmacias-cierre-2024', 'cl-hogares-censados-2024',
  ],
  [
    'cl-comercio-total-escala-2024', 'isa-proyectos-operacion-2024', 'fermi-supermercado-cajas',
    'mundo-capacidad-renovable-anadida-2024', 'buenaventura-plata-operaciones-directas-2024', 'br-banda-fija-escala-2024',
  ],
  [
    'pe-inversion-fija-wdi-2024', 'itau-resultado-gerencial-2024', 'agua-lluvia-techo-escenario',
    'cn-pib-nominal-wdi-2024', 'pampa-potencia-instalada-2024', 'carga-electrica-capacidad-escenario',
  ],
  [
    'ar-pib-per-capita-wdi-2024', 'banco-chile-retorno-capital-reservas-2024', 'mx-poblacion-escala-2024',
    'de-manufactura-wdi-2024', 'vale-volumen-mineral-hierro-2024', 'bodega-capacidad-muelles-escenario',
  ],
]

export function questionsForDay(day) {
  const beforeChange = day < exerciseStart
  const cycle = beforeChange ? launchSchedule : schedule
  const offset = dayIndex(day) - dayIndex(beforeChange ? launchDay : exerciseStart)
  const index = ((offset % cycle.length) + cycle.length) % cycle.length
  return cycle[index].map(id => questionsById.get(id))
}

export function questionById(id) {
  return questionsById.get(id)
}
