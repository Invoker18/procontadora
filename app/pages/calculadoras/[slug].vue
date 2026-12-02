<script setup lang="ts">
import { availableCalculators } from '~/utils/calculators'

const route = useRoute()
const isLegacyInvoice = computed(() => route.params.slug === 'facturacion-persona-moral')
const calculator = computed(() => {
  if (isLegacyInvoice.value) {
    return {
      slug: 'facturacion-persona-moral' as const,
      title: 'Calculadoras de facturación y retenciones',
      description: 'Elige la calculadora que corresponde a tu régimen fiscal.',
      category: 'Fiscal'
    }
  }
  const match = availableCalculators.find((item) => item.slug === route.params.slug)
  if (!match) throw createError({ statusCode: 404, statusMessage: 'Calculadora no encontrada' })
  return match
})

usePageSeo(
  () => calculator.value.title,
  () => calculator.value.description
)
</script>

<template>
  <section class="bg-marfil-50 px-5 py-10 sm:px-8 sm:py-14">
    <div class="mx-auto max-w-5xl">
      <NuxtLink
        to="/calculadoras"
        class="text-vino-800 hover:text-vino-600 inline-flex items-center gap-2 text-sm font-semibold"
      >
        <UIcon name="i-lucide-arrow-left" class="size-4" /> Todas las calculadoras
      </NuxtLink>
      <p class="text-dorado-700 mt-8 text-xs font-bold tracking-[0.2em] uppercase">
        {{
          calculator.slug === 'facturacion-resico'
            ? 'Persona física RESICO a persona moral · México'
            : calculator.slug === 'facturacion-actividad-empresarial'
              ? 'Persona física actividad empresarial y profesional a persona moral · México'
              : calculator.category
        }}
      </p>
      <h1 class="text-vino-950 mt-2 font-serif text-3xl font-bold sm:text-4xl">
        {{ calculator.title }}
      </h1>
      <p class="text-marfil-700 mt-3 max-w-2xl leading-7">{{ calculator.description }}</p>

      <ResicoCalculator v-if="calculator.slug === 'isr-resico-mensual'" />
      <div v-else-if="isLegacyInvoice" class="mt-8 grid gap-4 sm:grid-cols-2">
        <NuxtLink
          to="/calculadoras/facturacion-resico"
          class="border-champagne-200 text-vino-950 hover:border-dorado-500 rounded-xl border bg-white p-6 font-semibold shadow-sm"
        >
          Calculadora de facturación RESICO →
        </NuxtLink>
        <NuxtLink
          to="/calculadoras/facturacion-actividad-empresarial"
          class="border-champagne-200 text-vino-950 hover:border-dorado-500 rounded-xl border bg-white p-6 font-semibold shadow-sm"
        >
          Calculadora de actividad empresarial y profesional →
        </NuxtLink>
      </div>
      <InvoiceCalculator
        v-else
        :key="calculator.slug"
        :regime="calculator.slug === 'facturacion-resico' ? 'resico' : 'actividad'"
      />
    </div>
  </section>
</template>
