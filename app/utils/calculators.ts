interface CalculatorBase {
  title: string
  category: 'Fiscal' | 'Finanzas'
  description: string
}

interface AvailableCalculator extends CalculatorBase {
  slug: 'isr-resico-mensual' | 'facturacion-resico' | 'facturacion-actividad-empresarial'
  status: 'available'
  category: 'Fiscal'
}

interface ComingSoonCalculator extends CalculatorBase {
  status: 'coming-soon'
}

export type Calculator = AvailableCalculator | ComingSoonCalculator

export const calculators: Calculator[] = [
  // {
  //   slug: 'isr-resico-mensual',
  //   status: 'available',
  //   title: 'Calculadora ISR RESICO mensual y anual',
  //   category: 'Fiscal',
  //   description:
  //     'Calcula una estimación del ISR RESICO para personas físicas con ingresos cobrados, retenciones y pagos del periodo.'
  // },
  {
    slug: 'facturacion-resico',
    status: 'available',
    title: 'Calculadora de facturación RESICO',
    category: 'Fiscal',
    description:
      'Calcula cuánto te pagará tu cliente o qué subtotal necesitas para recibir un importe determinado.'
  },
  {
    slug: 'facturacion-actividad-empresarial',
    status: 'available',
    title: 'Calculadora de Actividad Empresarial y Profesional',
    category: 'Fiscal',
    description:
      'Calcula cuánto te pagará tu cliente o qué subtotal necesitas para recibir un importe determinado.'
  },
  {
    status: 'coming-soon',
    title: 'Retenciones ISR e IVA - Personas Físicas',
    category: 'Fiscal',
    description: 'Estima las retenciones de ISR e IVA aplicables a personas físicas.'
  },
  {
    status: 'coming-soon',
    title: 'Calculadora de inflación',
    category: 'Finanzas',
    description: 'Consulta cómo cambia el poder adquisitivo de un importe con la inflación.'
  }
]

export const availableCalculators = calculators.filter(
  (calculator): calculator is AvailableCalculator => calculator.status === 'available'
)

export function parseDecimal(value: string, max: number): number | null {
  const trimmed = value.trim()
  if (!/^\d+(?:\.\d{1,2})?$/.test(trimmed)) return null
  const [whole = '', decimals = ''] = trimmed.split('.')
  const scaled = Number(whole) * 100 + Number(decimals.padEnd(2, '0'))
  return Number.isSafeInteger(scaled) && scaled <= max ? scaled : null
}
