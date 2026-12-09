import { businessArchive } from './questions/business-archive.js'
import { business } from './questions/business.js'
import { businessExpanded } from './questions/business-expanded.js'
import { macro } from './questions/macro.js'
import { macroExpanded } from './questions/macro-expanded.js'
import { reasoning } from './questions/reasoning.js'
import { reasoningObserved } from './questions/reasoning-observed.js'
import { reasoningScenarios } from './questions/reasoning-scenarios.js'
import { dayIndex } from './game.js'

export const categoryLabels = {
  macro: 'Macroeconomía y mundo real',
  business: 'Empresas e industrias',
  reasoning: 'Estimaciones y razonamiento',
}

const banks = {
  macro: [...macro, ...macroExpanded],
  business: [...business, ...businessExpanded, ...businessArchive],
  reasoning: [...reasoning, ...reasoningObserved, ...reasoningScenarios],
}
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
  ['ar-cuenta-corriente-wdi-2024', 'buenaventura-plata-operaciones-directas-2024', 'co-lineas-moviles-wdi-2024'],
  ['mundo-generacion-renovable-2024', 'bancolombia-cartera-neta-2024', 'frigorifico-rotacion-pallets-escenario'],
  ['cl-pib-per-capita-wdi-2024', 'bimbo-vencimiento-promedio-2024', 'ec-usuarios-internet-wdi-2024'],
  ['in-ahorro-nacional-wdi-2024', 'petrobras-participacion-presal-2024', 'camion-cisterna-litros-escenario'],
  ['pa-comercio-pib-wdi-2024', 'inretail-margen-ebitda-2024', 'ferry-viajes-anuales-escenario'],
  ['co-desempleo-dane-2024', 'sqm-capacidad-carbonato-2024', 'tuberia-aumento-caudal-escenario'],
  ['pe-deficit-fiscal-memoria-2024', 'favorita-tarjetahabientes-ecuador-2024', 'uy-banda-ancha-fija-wdi-2024'],
  ['co-pib-nominal-wdi-2024', 'embraer-entregas-aeronaves-2024', 'agua-no-facturada-escenario'],
  ['ec-cuenta-corriente-wdi-2024', 'nutresa-margen-ebitda-2024', 'jp-personas-mayores-wdi-2024'],
  ['de-manufactura-wdi-2024', 'itau-roe-gerencial-2024', 'bateria-energia-util-escenario'],
  ['cr-exportaciones-pib-wdi-2024', 'copa-factor-ocupacion-2024', 'pe-banda-ancha-fija-wdi-2024'],
  ['mx-manufactura-wdi-2024', 'banco-chile-retorno-capital-reservas-2024', 'clinica-capacidad-consultas-escenario'],
  ['cl-reservas-meses-importacion-wdi-2024', 'ferreycorp-mezcla-posventa-2024', 'gt-acceso-electricidad-wdi-2024'],
  ['jp-cuenta-corriente-wdi-2024', 'pampa-mezcla-gas-2024', 'hotel-noches-habitacion-escenario'],
  ['ar-agricultura-pib-wdi-2024', 'cemex-apalancamiento-covenant-2024', 'tejado-solar-paneles-escenario'],
  ['uy-pib-per-capita-wdi-2024', 'globant-margen-neto-2024', 'br-poblacion-wdi-2024'],
  ['do-inversion-fija-wdi-2024', 'isa-proyectos-operacion-2024', 'nave-ventilacion-volumen-escenario'],
  ['mundo-produccion-acero-crudo-2024', 'nu-clientes-grupo-2024', 'adquirencia-comisiones-escenario'],
  ['br-credito-privado-wdi-2024', 'dlocal-volumen-procesado-2024', 'ar-urbanizacion-wdi-2024'],
  ['cn-pib-nominal-wdi-2024', 'falabella-margen-ebitda-2024', 'calzada-volumen-asfalto-escenario'],
  ['gt-crecimiento-real-wdi-2024', 'banorte-indice-capitalizacion-2024', 'do-poblacion-wdi-2024'],
  ['pe-inversion-fija-wdi-2024', 'mercadolibre-gmv-2024', 'planta-reciclaje-volumen-escenario'],
]

export function questionsForDay(day) {
  const offset = dayIndex(day) - dayIndex(firstDay)
  const index = ((offset % schedule.length) + schedule.length) % schedule.length
  return schedule[index].map((id) => questionsById.get(id))
}

export function questionById(id) {
  return questionsById.get(id)
}
