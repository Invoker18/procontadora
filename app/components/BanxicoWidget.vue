<template>
  <div class="border-vino-800 bg-vino-900 min-h-10 border-b px-3 py-1.5 text-white shadow-md">
    <div class="mx-auto flex flex-wrap items-center justify-between gap-4">
      <!-- Section Title / Brand -->
      <div class="hidden items-center gap-2 sm:flex">
        <span
          class="border-vino-500/50 bg-rojo-950/60 text-vino-400 rounded border px-2.5 py-1 text-xs font-semibold tracking-wider uppercase"
        >
          Indicadores Financieros
        </span>
      </div>

      <!-- Loading State -->
      <div v-if="pending || status === 'idle'" class="text-champagne-400 animate-pulse text-sm">
        Cargando indicadores de Banxico...
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="text-rojo-400 text-sm">
        No se pudieron cargar los indicadores económicos.
      </div>

      <!-- Indicators List -->
      <UMarquee
        v-else
        :overlay="false"
        :repeat="2"
        :ui="{
          root: `flex-1 text-sm [--duration:40s] [--gap:--spacing(8)] ${detailsOpen ? '[&_[data-slot=content]]:[animation-play-state:paused]' : ''}`,
          content: 'w-max justify-start'
        }"
      >
        <div v-for="item in indicators" :key="item.id" class="flex items-center gap-2">
          <button
            type="button"
            :aria-label="`Ver nombre completo de ${item.shortTitle}`"
            class="text-champagne-400 hover:text-champagne-100 rounded font-medium underline decoration-dotted underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
            @click="showIndicator(item)"
          >
            {{ item.shortTitle }}
          </button>
          <span aria-hidden="true" class="text-champagne-400">:</span>
          <span class="text-champagne-100 font-bold">${{ item.value }}</span>
          <span class="text-champagne-500 text-[10px]">({{ item.dateLabel }})</span>
        </div>
      </UMarquee>
    </div>

    <UModal v-model:open="detailsOpen" :title="selectedIndicator?.shortTitle">
      <template #body>
        <p class="text-sm leading-6">
          {{ selectedIndicator && indicatorName(selectedIndicator) }}
        </p>
        <p class="text-muted mt-3 text-xs leading-5">
          Nombre de la serie en Banxico: {{ selectedIndicator?.title }}
        </p>
      </template>
    </UModal>
  </div>
</template>

<script setup lang="ts">
type Indicator = {
  id: string
  title: string
  shortTitle: string
  value: string
  dateLabel: string
}

const indicatorNames: Record<string, string> = {
  SF43718: 'Tipo de cambio FIX: pesos mexicanos por dólar estadounidense.',
  SP68257: 'Valor de la Unidad de Inversión (UDI).',
  SF61745: 'Tasa objetivo de interés interbancaria a un día.',
  SF46410: 'Cotización del euro respecto al peso mexicano.',
  SF60648: 'Tasa de Interés Interbancaria de Equilibrio (TIIE) a 28 días.'
}

const detailsOpen = ref(false)
const selectedIndicator = ref<Indicator | null>(null)

function indicatorName(indicator: Indicator) {
  return indicatorNames[indicator.id] ?? indicator.title
}

function showIndicator(indicator: Indicator) {
  selectedIndicator.value = indicator
  detailsOpen.value = true
}

const {
  data: indicators,
  pending,
  error,
  status
} = await useFetch<Indicator[]>('/api/banxico', {
  server: false,
  lazy: true
})
</script>
