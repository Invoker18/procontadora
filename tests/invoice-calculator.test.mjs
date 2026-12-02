import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import {
  calculateInvoice,
  calculateInvoiceFromNet,
  invoiceActivities,
  parseInvoiceAmount
} from '../app/utils/invoice-calculator.ts'

test('approved activity defaults and ISR rates', () => {
  const keys = [
    'sale',
    'sale-zero',
    'business',
    'freight',
    'scrap',
    'professional',
    'medical',
    'housing',
    'commercial',
    'equipment',
    'commission'
  ]
  const vats = ['16', '0', '16', '16', '16', '16', 'exempt', 'exempt', '16', '16', '16']
  for (const regime of ['resico', 'actividad']) {
    const activities = invoiceActivities[regime]
    assert.deepEqual(
      activities.map((item) => item.key),
      keys
    )
    assert.deepEqual(
      activities.map((item) => item.defaultVat),
      vats
    )
    assert.deepEqual(
      activities.map((item) => item.isrBasisPoints),
      regime === 'resico' ? keys.map(() => 125) : [0, 0, 0, 0, 0, 1000, 1000, 1000, 1000, 0, 0]
    )
  }
})

test('direct and inverse calculations follow the approved HTML for every combination', () => {
  for (const regime of ['resico', 'actividad']) {
    for (const activity of invoiceActivities[regime]) {
      for (const vat of ['16', '8', '0', 'exempt']) {
        const rate = vat === 'exempt' ? 0 : Number(vat)
        const kind = rate ? activity.vatWithholding : 'none'
        const retentionRate =
          kind === 'thirds'
            ? (rate * 2) / 300
            : kind === 'freight'
              ? 0.04
              : kind === 'full'
                ? rate / 100
                : 0
        const reference = (base) => {
          const tax = Math.floor((base * rate + 50) / 100)
          const isr = Math.floor((base * activity.isrBasisPoints + 5000) / 10000)
          const vatWithheld =
            kind === 'thirds'
              ? Math.floor((base * rate * 2 + 150) / 300)
              : kind === 'freight'
                ? Math.floor((base * 4 + 50) / 100)
                : kind === 'full'
                  ? tax
                  : 0
          return { base, vat: tax, isr, vatWithheld, total: base + tax - isr - vatWithheld }
        }
        for (const amount of [1, 123, 1000000, 5000000, 999999999999]) {
          assert.deepEqual(
            calculateInvoice(amount, vat, activity),
            reference(amount),
            `${regime}/${activity.key}/${vat}/${amount}`
          )
          const estimate = Math.round(
            amount / (1 + rate / 100 - activity.isrBasisPoints / 10000 - retentionRate)
          )
          let best = reference(estimate)
          for (let base = Math.max(1, estimate - 4); base <= estimate + 4; base++) {
            const candidate = reference(base)
            const gap = Math.abs(candidate.total - amount)
            const bestGap = Math.abs(best.total - amount)
            if (gap < bestGap || (gap === bestGap && candidate.total > best.total)) best = candidate
          }
          assert.deepEqual(
            calculateInvoiceFromNet(amount, vat, activity),
            best,
            `inverse ${regime}/${activity.key}/${vat}/${amount}`
          )
        }
      }
    }
  }
})

test('amount parser accepts only valid positive amounts in range', () => {
  assert.equal(parseInvoiceAmount('$25,000.00'), 2500000)
  for (const amount of ['', '0', '-1', '12.345', '25,00.00', '10,000,000,000.00']) {
    assert.equal(parseInvoiceAmount(amount), null)
  }
})
