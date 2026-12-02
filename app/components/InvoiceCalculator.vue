<script setup lang="ts">
import {
  calculateInvoice,
  calculateInvoiceFromNet,
  formatInvoiceInput,
  invoiceActivities,
  parseInvoiceAmount,
  type InvoiceRegime,
  type InvoiceResult,
  type InvoiceVatSelection,
  type InvoiceWithholding
} from '~/utils/invoice-calculator'

const props = defineProps<{ regime: InvoiceRegime }>()
type Mode = 'base' | 'net'
const activityKey = ref('')
const amount = ref('')
const vat = ref<InvoiceVatSelection>('16')
const mode = ref<Mode>('base')
const activityOptions = computed(() => {
  const activities = invoiceActivities[props.regime]
  return [
    [
      { label: 'Actividad empresarial', type: 'label' as const },
      ...activities.slice(0, 5).map((a) => ({ label: a.label, value: a.key }))
    ],
    [
      { label: 'Actividad profesional', type: 'label' as const },
      ...activities.slice(5, 7).map((a) => ({ label: a.label, value: a.key }))
    ],
    [
      { label: 'Arrendamiento y comisiones', type: 'label' as const },
      ...activities.slice(7).map((a) => ({ label: a.label, value: a.key }))
    ]
  ]
})
const vatOptions = [
  { label: '16% · Tasa general', value: '16' },
  { label: '8% · Estímulo aplicable', value: '8' },
  { label: '0% · Tasa cero', value: '0' },
  { label: 'Exento de IVA', value: 'exempt' }
]
const selectUi = {
  base: 'text-vino-950 ring-champagne-300 focus-visible:ring-dorado-500 hover:bg-champagne-50 min-h-[46px] bg-white text-base ring-1 focus-visible:ring-2',
  placeholder: 'text-marfil-600',
  item: 'text-vino-950 data-highlighted:not-data-disabled:text-vino-900 data-highlighted:not-data-disabled:before:bg-champagne-100'
}
const selectedActivity = computed(() =>
  invoiceActivities[props.regime].find((item) => item.key === activityKey.value)
)
const parsedAmount = computed(() => parseInvoiceAmount(amount.value))
const invalidAmount = computed(() => amount.value.trim() !== '' && parsedAmount.value === null)
const missingActivity = computed(() => amount.value.trim() !== '' && !selectedActivity.value)
const vatRate = computed(() => (vat.value === 'exempt' ? 0 : Number(vat.value)))
const withholding = computed<InvoiceWithholding>(() =>
  vatRate.value && selectedActivity.value ? selectedActivity.value.vatWithholding : 'none'
)
const withholdingRate = computed(() => {
  if (withholding.value === 'thirds') return (vatRate.value * 2) / 3
  if (withholding.value === 'freight') return 4
  if (withholding.value === 'full') return vatRate.value
  return 0
})
const withholdingMessage = computed(() => {
  if (!selectedActivity.value) return 'Selecciona la operación para ver la regla aplicable.'
  if (!vatRate.value)
    return 'Con el tratamiento elegido, el IVA trasladado y el retenido son $0.00.'
  const messages: Record<InvoiceWithholding, string> = {
    thirds: 'Por el tipo de operación, se retienen dos terceras partes del IVA trasladado.',
    none: 'La operación seleccionada se calcula sin retención de IVA.',
    freight: 'Por autotransporte terrestre de bienes, se retiene el 4%.',
    full: 'En este supuesto, se retiene la totalidad del IVA trasladado.'
  }
  return messages[withholding.value]
})
const referenceActivity = computed(() => {
  if (!selectedActivity.value) return undefined
  if (vatRate.value && selectedActivity.value.defaultVat === 'exempt') {
    const key = activityKey.value === 'housing' ? 'commercial' : 'professional'
    return invoiceActivities[props.regime].find((item) => item.key === key)
  }
  return selectedActivity.value
})
const result = computed<InvoiceResult | null>(() => {
  if (!selectedActivity.value || parsedAmount.value === null) return null
  return mode.value === 'net'
    ? calculateInvoiceFromNet(parsedAmount.value, vat.value, selectedActivity.value)
    : calculateInvoice(parsedAmount.value, vat.value, selectedActivity.value)
})

function money(cents: number) {
  return new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(cents / 100)
}
function percent(value: number) {
  return `${new Intl.NumberFormat('es-MX', { maximumFractionDigits: 4 }).format(value)}%`
}
function onActivityChange() {
  vat.value = selectedActivity.value?.defaultVat ?? '16'
}
function changeMode(next: Mode) {
  if (next === mode.value) return
  if (result.value)
    amount.value = formatInvoiceInput(next === 'net' ? result.value.total : result.value.base)
  mode.value = next
}
function formatAmount() {
  if (parsedAmount.value !== null) amount.value = formatInvoiceInput(parsedAmount.value)
}
</script>

<template>
  <div class="mt-7">
    <div class="invoice-layout">
      <form
        class="invoice-form border-champagne-200 min-w-0 rounded-[19px] border bg-white p-[clamp(16px,3vw,28px)] shadow-sm"
        novalidate
        @submit.prevent
      >
        <h2 class="text-vino-950 font-serif text-2xl font-bold">Datos de la factura</h2>
        <div class="mt-[17px]">
          <label for="invoice-activity" class="text-vino-950 block text-sm font-bold"
            >¿Qué vas a facturar?</label
          >
          <USelect
            id="invoice-activity"
            v-model="activityKey"
            :items="activityOptions"
            :content="{ bodyLock: false }"
            :ui="{
              ...selectUi,
              base: missingActivity
                ? 'text-vino-950 min-h-[46px] bg-red-50 text-base ring-1 ring-red-500 focus-visible:ring-2 focus-visible:ring-red-500'
                : selectUi.base
            }"
            :aria-invalid="missingActivity"
            :aria-describedby="
              missingActivity
                ? 'invoice-activity-help invoice-activity-error'
                : 'invoice-activity-help'
            "
            :color="missingActivity ? 'error' : 'neutral'"
            :highlight="missingActivity"
            placeholder="Selecciona el tipo de operación"
            size="lg"
            class="mt-2 w-full"
            @change="onActivityChange"
          />
          <p id="invoice-activity-help" class="text-marfil-700 mt-1 text-sm">
            Elige según lo que estás cobrando en esta factura.
          </p>
          <p
            v-if="missingActivity"
            id="invoice-activity-error"
            class="mt-2 text-xs font-semibold text-red-700"
            role="alert"
          >
            Selecciona qué vas a facturar para calcular el total.
          </p>
        </div>
        <fieldset class="mt-[18px]">
          <legend class="text-vino-950 text-sm font-bold">¿Qué monto conoces?</legend>
          <div class="bg-champagne-100 mt-2 grid grid-cols-2 gap-1 rounded-xl p-1">
            <button
              type="button"
              :aria-pressed="mode === 'base'"
              class="rounded-lg px-2 py-2.5 text-sm font-semibold"
              :class="mode === 'base' ? 'bg-vino-900 text-white' : 'text-vino-800'"
              @click="changeMode('base')"
            >
              Antes de impuestos
            </button>
            <button
              type="button"
              :aria-pressed="mode === 'net'"
              class="rounded-lg px-2 py-2.5 text-sm font-semibold"
              :class="mode === 'net' ? 'bg-vino-900 text-white' : 'text-vino-800'"
              @click="changeMode('net')"
            >
              Neto a recibir
            </button>
          </div>
        </fieldset>
        <div class="mt-[17px]">
          <label for="invoice-amount" class="text-vino-950 block text-sm font-bold">{{
            mode === 'net' ? 'Neto que quieres recibir' : 'Subtotal antes de impuestos'
          }}</label>
          <div class="relative mt-2">
            <span
              aria-hidden="true"
              class="text-marfil-700 pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
              >$</span
            >
            <input
              id="invoice-amount"
              v-model="amount"
              type="text"
              inputmode="decimal"
              autocomplete="off"
              placeholder="25,000.00"
              :aria-invalid="invalidAmount"
              :aria-describedby="
                invalidAmount ? 'invoice-amount-help invoice-amount-error' : 'invoice-amount-help'
              "
              class="border-champagne-300 text-vino-950 focus:border-dorado-500 focus:ring-dorado-500 w-full rounded-lg border bg-white py-3 pr-3 pl-7 text-base tabular-nums focus:ring-1 focus:outline-none"
              @blur="formatAmount"
            />
          </div>
          <p id="invoice-amount-help" class="text-marfil-700 mt-1 text-sm">
            {{
              mode === 'net'
                ? 'Captura el importe que quieres que te pague tu cliente después de retenciones, en MXN.'
                : 'Es el importe pactado antes de agregar IVA y descontar retenciones, en MXN.'
            }}
          </p>
          <p
            v-if="invalidAmount"
            id="invoice-amount-error"
            class="mt-1 text-sm text-red-700"
            role="alert"
          >
            Ingresa un importe mayor a cero, con hasta dos decimales y máximo de $9,999,999,999.99.
          </p>
        </div>
        <div class="mt-[17px]">
          <label for="invoice-vat" class="text-vino-950 block text-sm font-bold"
            >IVA de la operación</label
          >
          <USelect
            id="invoice-vat"
            v-model="vat"
            :items="vatOptions"
            :content="{ bodyLock: false }"
            :ui="selectUi"
            aria-describedby="invoice-vat-help"
            color="neutral"
            size="lg"
            class="mt-2 w-full"
          />
          <p id="invoice-vat-help" class="text-marfil-700 mt-1 text-sm">
            El IVA se precargó cuando se seleccionó el tipo de operación. Puedes cambiarlo si
            corresponde.
          </p>
        </div>
      </form>

      <section
        class="invoice-result border-champagne-200 min-w-0 overflow-hidden rounded-[19px] border bg-white shadow-sm"
        aria-labelledby="invoice-result-title"
      >
        <div
          class="bg-vino-900 p-[clamp(16px,3vw,28px)] text-white"
          aria-live="polite"
          aria-atomic="true"
        >
          <h2 id="invoice-result-title" class="font-serif text-2xl font-bold">
            {{ mode === 'net' ? 'Subtotal que debes facturar' : 'Total que te paga tu cliente' }}
          </h2>
          <output class="mt-2 block font-serif text-3xl font-bold break-words sm:text-4xl">{{
            result ? `${money(mode === 'net' ? result.base : result.total)} MXN` : '—'
          }}</output>
          <p class="text-marfil-100 mt-1 text-sm">
            {{
              mode === 'net'
                ? 'Importe antes de agregar IVA y descontar retenciones'
                : 'Total del CFDI después de retenciones'
            }}
          </p>
        </div>
        <div class="px-[clamp(16px,3vw,28px)] pt-[5px] pb-[18px]">
          <dl class="text-marfil-700 text-sm">
            <div
              class="border-champagne-200 flex items-baseline justify-between gap-3 border-b py-3"
            >
              <dt>Subtotal antes de impuestos</dt>
              <dd class="shrink-0 tabular-nums">{{ result ? money(result.base) : '—' }}</dd>
            </div>
            <div
              class="border-champagne-200 flex items-baseline justify-between gap-3 border-b py-3"
            >
              <dt>IVA trasladado · {{ vat === 'exempt' ? 'Exento' : percent(vatRate) }}</dt>
              <dd class="shrink-0 tabular-nums">
                {{ result ? `${result.vat ? '+ ' : ''}${money(result.vat)}` : '—' }}
              </dd>
            </div>
            <div
              class="border-champagne-200 flex items-baseline justify-between gap-3 border-b py-3"
            >
              <dt>
                ISR retenido<span v-if="selectedActivity">
                  · {{ percent(selectedActivity.isrBasisPoints / 100) }}</span
                ><span v-else-if="regime === 'resico'"> · 1.25%</span>
              </dt>
              <dd class="shrink-0 tabular-nums">
                {{ result ? `${result.isr ? '− ' : ''}${money(result.isr)}` : '—' }}
              </dd>
            </div>
            <div
              class="border-champagne-200 flex items-baseline justify-between gap-3 border-b py-3"
            >
              <dt>
                IVA retenido<span v-if="selectedActivity"> · {{ percent(withholdingRate) }}</span>
              </dt>
              <dd class="shrink-0 tabular-nums">
                {{ result ? `${result.vatWithheld ? '− ' : ''}${money(result.vatWithheld)}` : '—' }}
              </dd>
            </div>
            <div
              class="border-champagne-200 text-vino-950 flex items-baseline justify-between gap-3 border-b py-3 font-bold"
            >
              <dt>Total del CFDI</dt>
              <dd class="shrink-0 tabular-nums">{{ result ? money(result.total) : '—' }}</dd>
            </div>
          </dl>
          <p
            v-if="mode === 'net' && result && result.total !== parsedAmount"
            class="text-marfil-700 mt-4 text-sm"
            role="status"
          >
            El redondeo por rubro da un total de {{ money(result.total) }}, el más cercano a tu
            importe objetivo.
          </p>
          <p class="text-marfil-700 mt-4 text-sm">
            El neto es lo que te paga la persona moral por esta factura. El IVA trasladado y las
            retenciones se consideran por separado en tu declaración.
          </p>
        </div>
      </section>
    </div>

    <details
      class="border-champagne-200 text-marfil-700 mt-5 rounded-xl border px-[18px] py-4 text-sm leading-6"
    >
      <summary class="text-vino-950 cursor-pointer font-bold">
        Cómo se calcula, cómo se aplica el IVA y fundamento legal
      </summary>
      <div class="mt-4 space-y-3">
        <p>
          El total del CFDI es el subtotal más el IVA trasladado, menos el ISR y el IVA retenidos.
          <template v-if="regime === 'resico'"
            >En el caso general, la persona moral retiene el 1.25% de ISR sobre el pago sin IVA.
            <a
              class="text-vino-800 underline"
              href="https://wwwmat.sat.gob.mx/articulo/59511/articulo-113-j"
              >Artículo 113-J de la Ley del ISR</a
            >.</template
          >
        </p>
        <template v-if="regime === 'actividad'">
          <p>
            <strong>ISR en honorarios profesionales.</strong> La persona moral retiene el 10% del
            importe pagado sin IVA, sin deducciones. Esto incluye los honorarios médicos,
            veterinarios y dentales exentos de IVA.
            <a
              class="text-vino-800 underline"
              href="https://wwwmatnp.sat.gob.mx/articulo/36658/articulo-106"
              >Art. 106 de la Ley del ISR</a
            >.
          </p>
          <p>
            <strong>ISR en renta de inmuebles.</strong> La persona moral retiene el 10% de la renta
            pagada sin IVA, sin deducciones. Aplica a casa habitación y a locales, oficinas o
            bodegas cuando el ingreso tributa en Arrendamiento.
            <a
              class="text-vino-800 underline"
              href="https://wwwmat.sat.gob.mx/articulo/88425/articulo-114"
              >Art. 114, fracc. I</a
            >
            y
            <a
              class="text-vino-800 underline"
              href="https://wwwmatnp.sat.gob.mx/articulo/53508/articulo-116"
              >art. 116 de la Ley del ISR</a
            >.
          </p>
          <p>
            <strong>ISR en actividad empresarial.</strong> En las operaciones empresariales
            ordinarias de este menú, la persona moral no retiene ISR. La renta de equipo y la
            comisión mercantil se calculan bajo el supuesto de que el ingreso se obtiene como
            actividad empresarial.
            <a
              class="text-vino-800 underline"
              href="https://wwwmat.sat.gob.mx/articulo/18620/articulo-100"
              >Art. 100, fraccs. I y II</a
            >
            y
            <a
              class="text-vino-800 underline"
              href="https://wwwmatnp.sat.gob.mx/articulo/36658/articulo-106"
              >art. 106 de la Ley del ISR</a
            >.
          </p>
        </template>

        <p>
          La retención de IVA depende de la operación. Las dos terceras partes aplican en los
          supuestos de servicios personales independientes, comisiones y uso o goce temporal de
          bienes. En autotransporte terrestre de bienes, la retención es del 4% de la
          contraprestación efectivamente pagada. En la adquisición de desperdicios para insumo
          industrial o comercialización, se retiene el IVA trasladado.
          <a
            class="text-vino-800 underline"
            href="https://wwwmat.sat.gob.mx/articulo/18243/articulo-1-a"
            >Art. 1-A, fracc. II, incisos a) a d), de la Ley del IVA</a
          >
          y art. 3 de su Reglamento,
          <a class="text-vino-800 underline" href="#fundamento-retencion-dos-tercios"
            >fracc. I (dos terceras partes)</a
          >
          y
          <a class="text-vino-800 underline" href="#fundamento-retencion-fletes"
            >fracc. II (autotransporte)</a
          >.
        </p>
        <p>
          <strong>IVA retenido.</strong> {{ withholdingMessage }}
          <a
            v-if="referenceActivity"
            class="text-vino-800 underline"
            :href="referenceActivity.ivaHref"
            >{{ referenceActivity.ivaReference }}</a
          >
        </p>
        <section
          class="border-champagne-200 bg-champagne-50 rounded-xl border p-4"
          aria-labelledby="vat-guide-title"
        >
          <h3 id="vat-guide-title" class="text-vino-950 font-bold">
            ¿Qué IVA le corresponde a mi factura?
          </h3>
          <dl class="mt-2 space-y-2">
            <dt class="font-bold">16% · Tasa general</dt>
            <dd>
              Aplica a las operaciones gravadas cuando no hay un tratamiento especial. Ejemplos:
              consultoría contable, venta de accesorios para mascotas y renta de un local comercial.
              <a
                class="text-vino-800 underline"
                href="https://wwwmat.sat.gob.mx/articulo/19848/articulo-1"
                >Art. 1 de la Ley del IVA</a
              >.
            </dd>
            <dt class="font-bold">0% · Operación gravada a tasa cero</dt>
            <dd>
              <p>
                Aplica a las ventas previstas en el
                <a
                  class="text-vino-800 underline"
                  href="https://wwwmat.sat.gob.mx/articulo/06071/articulo-2-a"
                  >art. 2-A, fracc. I, de la Ley del IVA</a
                >. Estos son los grupos principales:
              </p>
              <ul class="mt-2 list-disc space-y-1 pl-5">
                <li>
                  Animales y vegetales sin industrializar, como ganado, frutas y verduras. Hay
                  excepciones, entre ellas perros, gatos y otras pequeñas especies utilizadas como
                  mascotas.
                </li>
                <li>
                  Medicinas de patente y alimentos para personas o animales, sujetos a las
                  excepciones de ley. Ejemplos: leche, huevo, arroz y alimento para ganado.
                </li>
                <li>
                  Hielo y agua no gaseosa ni compuesta. Para el agua envasada, la presentación debe
                  ser de 10 litros o más.
                </li>
                <li>Ixtle, palma y lechuguilla.</li>
                <li>
                  Maquinaria y equipo agropecuario o de pesca expresamente señalados en la ley,
                  cuando cumplen los requisitos aplicables.
                </li>
                <li>
                  Fertilizantes, plaguicidas, herbicidas y fungicidas para agricultura o ganadería,
                  así como invernaderos hidropónicos y ciertos equipos integrados o de irrigación.
                </li>
                <li>
                  Oro y artículos con un mínimo de 80% de oro, fuera de ventas al menudeo con el
                  público en general.
                </li>
                <li>
                  Libros, periódicos y revistas vendidos por el propio contribuyente que los edita.
                </li>
                <li>Toallas sanitarias, tampones y copas para la gestión menstrual.</li>
              </ul>
              <p class="mt-2">
                <strong>Excepciones frecuentes.</strong> Los alimentos preparados para consumo en el
                establecimiento, para llevar o a domicilio, los jugos y refrescos, y los alimentos
                procesados para perros, gatos y otras pequeñas mascotas quedan fuera de esta regla
                de tasa cero.
              </p>
            </dd>
            <dt class="font-bold">Exento · Operación con exención legal</dt>
            <dd>
              <p>
                <strong>Servicios profesionales de medicina.</strong> Selecciona «Exento» si, como
                persona física, facturas un servicio profesional cuya prestación exige por ley el
                título correspondiente de médico, médico veterinario o cirujano dentista. Por
                ejemplo, una consulta o cirugía veterinaria facturada por el profesional que la
                presta. La exención se determina por el servicio facturado y quién lo presta.
                <a class="text-vino-800 underline" href="#fundamento-servicios-medicos"
                  >Art. 15, fracc. XIV, de la Ley del IVA</a
                >
                y
                <a
                  class="text-vino-800 underline"
                  href="https://wwwmat.sat.gob.mx/articulo/74462/articulo-41"
                  >art. 41 de su Reglamento</a
                >.
              </p>
              <p class="mt-2">
                <strong>Casa habitación.</strong> También está exenta la renta de un inmueble sin
                amueblar destinado exclusivamente a casa habitación.
                <a
                  class="text-vino-800 underline"
                  href="https://wwwmat.sat.gob.mx/articulo/39877/articulo-20"
                  >Art. 20, fracc. II, de la Ley del IVA</a
                >.
              </p>
            </dd>
            <dt class="font-bold">8% · Estímulo fiscal fronterizo</dt>
            <dd>
              Aplica a operaciones elegibles en municipios autorizados de la frontera norte o sur,
              cuando cumples los requisitos del decreto y el aviso ante el SAT. Cuenta dónde
              entregas el bien o prestas el servicio.
              <a
                class="text-vino-800 underline"
                href="https://www.sat.gob.mx/minisitio/EstimulosFiscalesFronteraNorteSur/region_fronteriza_norte_iva/en_que_consiste.html"
                >SAT · Frontera norte</a
              >
              y
              <a
                class="text-vino-800 underline"
                href="https://www.sat.gob.mx/minisitio/EstimulosFiscalesFronteraNorteSur/region_fronteriza_sur_iva/en_que_consiste.html"
                >frontera sur</a
              >.
            </dd>
          </dl>
          <p class="mt-3">
            <strong>Para tu CFDI.</strong> Tasa 0% y exento dan $0.00 de IVA trasladado. Selecciona
            el tratamiento fiscal que corresponda al concepto facturado.
          </p>
        </section>
        <section aria-labelledby="fundamentos-especificos" class="space-y-2">
          <h3 id="fundamentos-especificos" class="text-vino-950 font-bold">
            Fundamentos específicos
          </h3>
          <p id="fundamento-retencion-dos-tercios">
            <strong>Reglamento de la Ley del IVA, art. 3, fracc. I.</strong> La persona moral
            retiene dos terceras partes del IVA trasladado y efectivamente pagado en estos
            supuestos:
          </p>
          <ul class="list-disc pl-5">
            <li id="fundamento-retencion-a">
              <strong>Inciso a).</strong> Servicios personales independientes.
            </li>
            <li id="fundamento-retencion-b"><strong>Inciso b).</strong> Servicios de comisión.</li>
            <li id="fundamento-retencion-c">
              <strong>Inciso c).</strong> Uso o goce temporal de bienes.
            </li>
          </ul>
          <p id="fundamento-retencion-fletes">
            <strong>Reglamento de la Ley del IVA, art. 3, fracc. II.</strong> En el autotransporte
            terrestre de bienes, la retención es del 4% de la contraprestación efectivamente pagada.
          </p>
          <p id="fundamento-servicios-medicos">
            <strong>Ley del IVA, art. 15, fracc. XIV.</strong> Exenta los servicios profesionales de
            medicina que legalmente requieren título de médico, cuando los prestan personas físicas
            de manera individual o por conducto de sociedades civiles o instituciones autorizadas de
            asistencia o beneficencia privada.
            <a
              class="text-vino-800 underline"
              href="https://wwwmat.sat.gob.mx/articulo/74462/articulo-41"
              >Art. 41 del Reglamento de la Ley del IVA</a
            >.
          </p>
        </section>
        <p>
          Estimación para un solo tratamiento fiscal por factura y pago íntegro. El cálculo usa
          redondeo por rubro a centavos. El timbrado con varios conceptos puede variar por redondeo.
          Los regímenes especiales de retención de ISR y las facturas con tasas mixtas requieren un
          cálculo separado.
        </p>
        <p>
          Verifica la vigencia de las disposiciones y los enlaces, así como la aplicación a tu
          operación, con una persona especialista.
        </p>
      </div>
    </details>
  </div>
</template>

<style scoped>
.invoice-layout {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.invoice-form,
.invoice-result {
  width: 100%;
}

@media (min-width: 761px) {
  .invoice-layout {
    flex-direction: row;
    align-items: flex-start;
  }

  .invoice-form {
    width: calc((100% - 22px) * 1.08 / 2.08);
    flex: none;
  }

  .invoice-result {
    width: auto;
    flex: 1;
  }
}
</style>
