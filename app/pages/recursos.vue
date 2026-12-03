<script setup lang="ts">
usePageSeo(
  'Recursos gratuitos',
  'Plantillas, guías gratuitas e información para organizar tus finanzas personales, llevar el control de tu negocio y entender tus obligaciones fiscales.'
)

const search = ref('')
const selectedCategory = ref('Todos')

const categories = ['Todos', 'Finanzas', 'Administración', 'Contable y fiscal']

const resources = [
  {
    title: 'Presupuesto personal y metas de ahorro',
    objective:
      'Visualiza tus ingresos y gastos fijos, identifica los gastos hormiga y decide dónde recortar. Calcula cuánto podrías ahorrar cada mes del año y cuánto tiempo te tomaría alcanzar una meta de compra.',
    category: 'Finanzas',
    format: 'Excel'
  },
  {
    title: 'Ingresos y egresos del negocio',
    objective:
      'Registra lo que cobras y lo que pagas para saber cuánto dinero tienes disponible y en qué lo utilizas. Empieza con un control interno sencillo que puedas mantener al día.',
    category: 'Administración',
    format: 'Excel'
  },
  {
    title: 'Deducciones personales para personas físicas',
    objective:
      'Conoce qué gastos puedes deducir en tu declaración anual de ISR, a quién aplica y qué requisitos y topes debes revisar. Aprende cómo solicitar tu factura y qué forma de pago utilizar.',
    category: 'Contable y fiscal',
    format: 'PDF'
  }
]

const filteredResources = computed(() => {
  const query = search.value.trim().toLocaleLowerCase('es')

  return resources.filter((resource) => {
    const matchesCategory =
      selectedCategory.value === 'Todos' || resource.category === selectedCategory.value
    const matchesSearch =
      `${resource.title} ${resource.objective} ${resource.category} ${resource.format}`
        .toLocaleLowerCase('es')
        .includes(query)

    return matchesCategory && matchesSearch
  })
})

function clearFilters() {
  search.value = ''
  selectedCategory.value = 'Todos'
}
</script>

<template>
  <div class="bg-marfil-50 flex w-full flex-1 flex-col">
    <section id="biblioteca" class="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
      <div class="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p class="text-dorado-700 text-xs font-bold tracking-[0.2em] uppercase">Biblioteca PRO</p>
          <h1 class="text-vino-950 mt-2 font-serif text-3xl font-bold sm:text-4xl">
            Recursos descargables
          </h1>
          <p class="text-marfil-700 mt-3 text-sm leading-6">
            Plantillas, guías gratuitas e información para organizar tus finanzas personales, llevar
            el control de tu negocio y entender tus obligaciones fiscales.
          </p>
        </div>
        <div class="relative w-full sm:w-72 lg:w-80">
          <label for="resource-search" class="sr-only">Buscar recursos</label>
          <UIcon
            name="i-lucide-search"
            class="text-marfil-600 pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2"
          />
          <input
            id="resource-search"
            v-model="search"
            type="search"
            placeholder="Buscar un recurso..."
            class="border-champagne-300 text-vino-950 placeholder:text-marfil-600 focus:border-vino-600 focus:ring-vino-600/20 w-full rounded-lg border bg-white py-3 pr-4 pl-12 text-sm outline-none focus:ring-4"
          />
        </div>
      </div>

      <div class="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div class="flex flex-wrap gap-2" aria-label="Filtrar por categoría">
          <button
            v-for="category in categories"
            :key="category"
            type="button"
            :aria-pressed="selectedCategory === category"
            class="focus-visible:outline-vino-700 rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            :class="
              selectedCategory === category
                ? 'bg-vino-900 text-white'
                : 'text-marfil-700 hover:bg-champagne-100'
            "
            @click="selectedCategory = category"
          >
            {{ category }}
          </button>
        </div>
        <p class="text-marfil-700 text-sm" role="status">
          {{ filteredResources.length }}
          {{ filteredResources.length === 1 ? 'recurso' : 'recursos' }}
        </p>
      </div>

      <div
        v-if="filteredResources.length"
        class="border-champagne-200 mt-5 overflow-x-auto rounded-xl border bg-white shadow-sm"
      >
        <table class="w-full text-left text-sm md:min-w-[800px]">
          <thead class="bg-champagne-100/70 text-marfil-700 text-xs uppercase">
            <tr>
              <th scope="col" class="px-4 py-4 font-semibold sm:px-6 md:w-[26%]">Recurso</th>
              <th scope="col" class="hidden px-4 py-4 font-semibold md:table-cell md:w-[40%]">
                Objetivo
              </th>
              <th scope="col" class="hidden px-4 py-4 font-semibold md:table-cell">Categoría</th>
              <th scope="col" class="hidden px-4 py-4 font-semibold md:table-cell">Formato</th>
              <th scope="col" class="px-4 py-4 text-right font-semibold sm:px-6">Descarga</th>
            </tr>
          </thead>
          <tbody class="divide-champagne-200 divide-y">
            <tr
              v-for="resource in filteredResources"
              :key="resource.title"
              class="hover:bg-champagne-50/80 transition-colors"
            >
              <td class="px-4 py-4 sm:px-6">
                <div class="flex items-center gap-3">
                  <span
                    class="bg-champagne-100 text-vino-800 hidden size-10 shrink-0 items-center justify-center rounded-lg sm:flex"
                  >
                    <UIcon
                      :name="
                        resource.format === 'PDF'
                          ? 'i-lucide-file-text'
                          : 'i-lucide-file-spreadsheet'
                      "
                      class="size-5"
                    />
                  </span>
                  <div>
                    <span class="text-vino-950 font-semibold">{{ resource.title }}</span>
                    <span class="text-marfil-700 mt-1 block text-xs md:hidden">
                      {{ resource.objective }}
                    </span>
                    <div class="mt-2 flex flex-wrap items-center gap-2 md:hidden">
                      <span
                        class="bg-champagne-100 text-dorado-800 rounded-full px-2.5 py-1 text-xs font-semibold"
                      >
                        {{ resource.category }}
                      </span>
                      <span class="text-marfil-700 text-xs font-semibold">
                        {{ resource.format }}
                      </span>
                    </div>
                  </div>
                </div>
              </td>
              <td class="text-marfil-700 hidden px-4 py-4 text-xs leading-5 md:table-cell">
                {{ resource.objective }}
              </td>
              <td class="hidden px-4 py-4 md:table-cell">
                <span
                  class="bg-champagne-50 text-dorado-800 inline-block rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap"
                >
                  {{ resource.category }}
                </span>
              </td>
              <td class="text-marfil-700 hidden px-4 py-4 md:table-cell">{{ resource.format }}</td>
              <td class="px-4 py-4 text-right sm:px-6">
                <span class="text-marfil-700 text-xs">Próximamente</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div
        v-else
        class="border-champagne-300 mt-5 rounded-xl border border-dashed px-6 py-14 text-center"
      >
        <UIcon name="i-lucide-search-x" class="text-dorado-600 size-8" />
        <h3 class="text-vino-950 mt-4 font-serif text-xl font-bold">No encontramos recursos</h3>
        <p class="text-marfil-700 mt-2 text-sm">Prueba con otra búsqueda o categoría.</p>
        <button
          type="button"
          class="text-vino-800 mt-4 text-sm font-bold underline underline-offset-4"
          @click="clearFilters"
        >
          Limpiar filtros
        </button>
      </div>

      <p class="text-marfil-700 mt-6 text-sm leading-6">
        Los recursos estarán disponibles próximamente y no sustituyen la asesoría profesional.
      </p>
    </section>

    <section class="bg-champagne-100 mt-auto px-5 py-14 sm:px-8">
      <div
        class="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <p class="text-dorado-700 text-xs font-bold tracking-[0.2em] uppercase">
            Estamos para acompañarte
          </p>
          <h2 class="text-vino-950 mt-3 font-serif text-2xl font-bold sm:text-3xl">
            Tu siguiente paso puede ser más claro.
          </h2>
          <p class="text-marfil-700 mt-3 max-w-2xl leading-7">
            Si necesitas una estrategia a la medida de tu organización, conversemos.
          </p>
        </div>
        <UButton
          to="/#contacto"
          size="lg"
          trailing-icon="i-lucide-arrow-right"
          class="bg-vino-900 text-marfil-50 hover:bg-vino-700 w-fit shrink-0 rounded-lg px-6 py-3.5 font-semibold"
        >
          Contactar a PRO Contadora
        </UButton>
      </div>
    </section>
  </div>
</template>
