export type InvoiceRegime = 'resico' | 'actividad'
export type InvoiceVatSelection = '16' | '8' | '0' | 'exempt'
export type InvoiceWithholding = 'none' | 'thirds' | 'freight' | 'full'

export interface InvoiceActivity {
  key: string
  label: string
  defaultVat: InvoiceVatSelection
  vatWithholding: InvoiceWithholding
  isrBasisPoints: number
  ivaReference: string
  ivaHref: string
  isrReference?: string
  isrHref?: string
}

export interface InvoiceResult {
  base: number
  vat: number
  isr: number
  vatWithheld: number
  total: number
}

const ivaLaw = 'https://wwwmat.sat.gob.mx/articulo/18243/articulo-1-a'

const resicoActivities: readonly InvoiceActivity[] = [
  {
    key: 'sale',
    label: 'Venta de productos o mercancías · IVA 16 %',
    defaultVat: '16',
    vatWithholding: 'none',
    isrBasisPoints: 125,
    ivaReference: 'Art. 1-A, fracc. II, de la Ley del IVA',
    ivaHref: ivaLaw
  },
  {
    key: 'sale-zero',
    label: 'Venta de productos o mercancías · IVA 0 %',
    defaultVat: '0',
    vatWithholding: 'none',
    isrBasisPoints: 125,
    ivaReference: 'Art. 2-A, fracc. I, de la Ley del IVA',
    ivaHref: 'https://wwwmat.sat.gob.mx/articulo/06071/articulo-2-a'
  },
  {
    key: 'business',
    label: 'Servicios prestados como actividad empresarial',
    defaultVat: '16',
    vatWithholding: 'none',
    isrBasisPoints: 125,
    ivaReference: 'Art. 14 de la Ley del IVA',
    ivaHref: 'https://wwwmat.sat.gob.mx/articulo/00122/articulo-14'
  },
  {
    key: 'freight',
    label: 'Autotransporte terrestre de mercancías (fletes)',
    defaultVat: '16',
    vatWithholding: 'freight',
    isrBasisPoints: 125,
    ivaReference: 'Art. 3, fracc. II, del Reglamento del IVA',
    ivaHref: '#fundamento-retencion-fletes'
  },
  {
    key: 'scrap',
    label: 'Venta de desperdicios para insumo industrial o comercialización',
    defaultVat: '16',
    vatWithholding: 'full',
    isrBasisPoints: 125,
    ivaReference: 'Art. 1-A, fracc. II, inc. b), de la Ley del IVA',
    ivaHref: ivaLaw
  },
  {
    key: 'professional',
    label: 'Otros honorarios por servicios profesionales independientes',
    defaultVat: '16',
    vatWithholding: 'thirds',
    isrBasisPoints: 125,
    ivaReference: 'Art. 3, fracc. I, inc. a), del Reglamento del IVA',
    ivaHref: '#fundamento-retencion-a'
  },
  {
    key: 'medical',
    label:
      'Honorarios por servicios médicos, veterinarios y dentales que requieren título profesional',
    defaultVat: 'exempt',
    vatWithholding: 'thirds',
    isrBasisPoints: 125,
    ivaReference: 'Art. 15, fracc. XIV, de la Ley del IVA',
    ivaHref: '#fundamento-servicios-medicos'
  },
  {
    key: 'housing',
    label: 'Renta de casa habitación sin amueblar',
    defaultVat: 'exempt',
    vatWithholding: 'thirds',
    isrBasisPoints: 125,
    ivaReference: 'Art. 20, fracc. II, de la Ley del IVA',
    ivaHref: 'https://wwwmat.sat.gob.mx/articulo/39877/articulo-20'
  },
  {
    key: 'commercial',
    label: 'Renta de local, oficina o bodega',
    defaultVat: '16',
    vatWithholding: 'thirds',
    isrBasisPoints: 125,
    ivaReference: 'Art. 3, fracc. I, inc. c), del Reglamento del IVA',
    ivaHref: '#fundamento-retencion-c'
  },
  {
    key: 'equipment',
    label: 'Renta de maquinaria, equipo u otros bienes muebles',
    defaultVat: '16',
    vatWithholding: 'thirds',
    isrBasisPoints: 125,
    ivaReference: 'Art. 3, fracc. I, inc. c), del Reglamento del IVA',
    ivaHref: '#fundamento-retencion-c'
  },
  {
    key: 'commission',
    label: 'Comisiones por servicios de una persona física',
    defaultVat: '16',
    vatWithholding: 'thirds',
    isrBasisPoints: 125,
    ivaReference: 'Art. 3, fracc. I, inc. b), del Reglamento del IVA',
    ivaHref: '#fundamento-retencion-b'
  }
]

const activityActivities: readonly InvoiceActivity[] = [
  ...resicoActivities.slice(0, 5).map((activity) => ({
    ...activity,
    isrBasisPoints: 0,
    isrReference: 'Sin retención de ISR en el supuesto descrito por el material recibido.'
  })),
  {
    key: 'professional',
    label: 'Otros honorarios por servicios profesionales independientes',
    defaultVat: '16',
    vatWithholding: 'thirds',
    isrBasisPoints: 1000,
    ivaReference: 'Art. 3, fracc. I, inc. a), del Reglamento del IVA',
    ivaHref: '#fundamento-retencion-a',
    isrReference: 'Art. 106 de la Ley del ISR',
    isrHref: 'https://wwwmatnp.sat.gob.mx/articulo/36658/articulo-106'
  },
  {
    key: 'medical',
    label:
      'Honorarios por servicios médicos, veterinarios y dentales que requieren título profesional',
    defaultVat: 'exempt',
    vatWithholding: 'thirds',
    isrBasisPoints: 1000,
    ivaReference: 'Art. 15, fracc. XIV, de la Ley del IVA',
    ivaHref: '#fundamento-servicios-medicos',
    isrReference: 'Art. 106 de la Ley del ISR',
    isrHref: 'https://wwwmatnp.sat.gob.mx/articulo/36658/articulo-106'
  },
  {
    key: 'housing',
    label: 'Renta de casa habitación sin amueblar',
    defaultVat: 'exempt',
    vatWithholding: 'thirds',
    isrBasisPoints: 1000,
    ivaReference: 'Art. 20, fracc. II, de la Ley del IVA',
    ivaHref: 'https://wwwmat.sat.gob.mx/articulo/39877/articulo-20',
    isrReference: 'Arts. 114 y 116 de la Ley del ISR',
    isrHref: 'https://wwwmatnp.sat.gob.mx/articulo/53508/articulo-116'
  },
  {
    key: 'commercial',
    label: 'Renta de local, oficina o bodega',
    defaultVat: '16',
    vatWithholding: 'thirds',
    isrBasisPoints: 1000,
    ivaReference: 'Art. 3, fracc. I, inc. c), del Reglamento del IVA',
    ivaHref: '#fundamento-retencion-c',
    isrReference: 'Arts. 114 y 116 de la Ley del ISR',
    isrHref: 'https://wwwmatnp.sat.gob.mx/articulo/53508/articulo-116'
  },
  {
    key: 'equipment',
    label: 'Renta de maquinaria, equipo u otros bienes muebles (actividad empresarial)',
    defaultVat: '16',
    vatWithholding: 'thirds',
    isrBasisPoints: 0,
    ivaReference: 'Art. 3, fracc. I, inc. c), del Reglamento del IVA',
    ivaHref: '#fundamento-retencion-c',
    isrReference: 'Actividad empresarial, según el supuesto del material recibido.',
    isrHref: 'https://wwwmat.sat.gob.mx/articulo/18620/articulo-100'
  },
  {
    key: 'commission',
    label: 'Servicios de comisión mercantil (actividad empresarial)',
    defaultVat: '16',
    vatWithholding: 'thirds',
    isrBasisPoints: 0,
    ivaReference: 'Art. 3, fracc. I, inc. b), del Reglamento del IVA',
    ivaHref: '#fundamento-retencion-b',
    isrReference: 'Actividad empresarial, según el supuesto del material recibido.',
    isrHref: 'https://wwwmat.sat.gob.mx/articulo/18620/articulo-100'
  }
]

export const invoiceActivities: Record<InvoiceRegime, readonly InvoiceActivity[]> = {
  resico: resicoActivities,
  actividad: activityActivities
}

const maximumInputCents = 999_999_999_999

export function parseInvoiceAmount(value: string): number | null {
  const clean = value.trim().replace(/^\$\s*/, '')
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(clean)) return null
  const [whole = '', decimals = ''] = clean.replaceAll(',', '').split('.')
  const cents = Number(whole) * 100 + Number(decimals.padEnd(2, '0'))
  return Number.isSafeInteger(cents) && cents > 0 && cents <= maximumInputCents ? cents : null
}

export function formatInvoiceInput(cents: number): string {
  return new Intl.NumberFormat('es-MX', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(cents / 100)
}

export function calculateInvoice(
  base: number,
  vatSelection: InvoiceVatSelection,
  activity: InvoiceActivity
): InvoiceResult {
  if (!Number.isSafeInteger(base) || base <= 0) {
    throw new RangeError('Invoice base must be a positive safe integer in cents.')
  }

  const vatRate = vatSelection === 'exempt' ? 0 : Number(vatSelection)
  const vat = Math.floor((base * vatRate + 50) / 100)
  const isr = Math.floor((base * activity.isrBasisPoints + 5_000) / 10_000)
  let vatWithheld = 0

  if (activity.vatWithholding === 'thirds') {
    vatWithheld = Math.floor((base * vatRate * 2 + 150) / 300)
  } else if (activity.vatWithholding === 'freight' && vatRate !== 0) {
    vatWithheld = Math.floor((base * 4 + 50) / 100)
  } else if (activity.vatWithholding === 'full') {
    vatWithheld = vat
  }

  return { base, vat, isr, vatWithheld, total: base + vat - isr - vatWithheld }
}

export function calculateInvoiceFromNet(
  net: number,
  vatSelection: InvoiceVatSelection,
  activity: InvoiceActivity
): InvoiceResult {
  if (!Number.isSafeInteger(net) || net <= 0) {
    throw new RangeError('Invoice net must be a positive safe integer in cents.')
  }

  const vatRate = vatSelection === 'exempt' ? 0 : Number(vatSelection)
  const retentionRate =
    activity.vatWithholding === 'thirds'
      ? (vatRate * 2) / 300
      : activity.vatWithholding === 'freight' && vatRate !== 0
        ? 0.04
        : activity.vatWithholding === 'full'
          ? vatRate / 100
          : 0
  const netFactor = 1 + vatRate / 100 - activity.isrBasisPoints / 10_000 - retentionRate
  const estimate = Math.round(net / netFactor)
  let best = calculateInvoice(estimate, vatSelection, activity)

  for (let base = Math.max(1, estimate - 4); base <= estimate + 4; base += 1) {
    const candidate = calculateInvoice(base, vatSelection, activity)
    const gap = Math.abs(candidate.total - net)
    const bestGap = Math.abs(best.total - net)
    if (gap < bestGap || (gap === bestGap && candidate.total > best.total)) best = candidate
  }

  return best
}
