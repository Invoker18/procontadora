<script setup lang="ts">
import type { AccordionItem } from '@nuxt/ui'

const questions: AccordionItem[] = [
  {
    label: '¿Mi negocio es rentable aunque tenga ventas?',
    content:
      'Tener ventas no siempre significa que cada servicio sea rentable. Revisamos los ingresos, costos y gastos de cada actividad para entender cuánto aporta al resultado del negocio. Con esta información puedes evaluar tus precios, identificar qué conviene revisar y tomar decisiones de operación con mayor claridad.'
  },
  {
    label: '¿Dónde se está yendo el dinero?',
    content:
      'Organizamos y analizamos tus gastos, costos e inventario para reconocer variaciones y detectar dónde podría hacer falta más control. Así puedes distinguir los gastos habituales de los que requieren atención y priorizar qué revisar, sin perder de vista las necesidades diarias de tu operación.'
  },
  {
    label: '¿Tengo suficiente efectivo para cubrir mis pagos?',
    content:
      'Comparamos tus cobros pendientes y esperados con los pagos y compromisos próximos. Esta revisión ayuda a entender cuándo entra y sale el dinero, anticipar posibles desfases y planear tus necesidades de efectivo con tiempo, para que cuentes con información más clara al tomar decisiones.'
  }
]
</script>

<template>
  <section id="experiencia" class="bg-champagne-50/70 py-20 md:py-28">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div v-animate:zoom="{ duration: 1200, delay: 300 }">
        <p class="text-dorado-700 text-xs font-bold tracking-[0.16em] uppercase">
          Finanzas y operación de tu negocio
        </p>
        <h2 class="text-vino-900 mt-3 font-serif text-3xl font-bold md:text-4xl">
          Preguntas clave para entender tu negocio
        </h2>
      </div>
      <UAccordion
        :items="questions"
        :default-value="['0']"
        type="multiple"
        class="border-champagne-200 mt-8 overflow-hidden rounded-xl border bg-white shadow-sm"
        :ui="{
          item: 'border-champagne-200 px-5 sm:px-7',
          trigger: 'text-vino-900 py-5 font-serif text-lg font-bold sm:text-xl',
          trailingIcon: 'text-dorado-700',
          content: 'text-marfil-700 leading-7',
          body: 'max-w-4xl pb-6'
        }"
      />
    </div>
  </section>
</template>
