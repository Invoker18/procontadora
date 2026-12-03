<script setup lang="ts">
const testVideoId = import.meta.dev ? 'W_phB7DFW7M' : undefined
</script>

<template>
  <section id="hero" class="relative overflow-hidden py-14 md:py-24">
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 hidden lg:block">
      <div
        class="border-dorado-400 absolute -top-108 -right-76 h-320 w-136 rotate-[-19deg] rounded-[50%] border"
      ></div>
      <div
        class="border-dorado-400 absolute -top-108 -right-56 h-320 w-136 rotate-[-19deg] rounded-[50%] border"
      ></div>
    </div>
    <div
      class="relative z-10 mx-auto max-w-7xl px-4 text-center text-pretty sm:px-6 md:text-left lg:px-8"
    >
      <div class="grid items-center gap-8 lg:grid-cols-[minmax(0,11fr)_minmax(0,9fr)] lg:gap-10">
        <div class="relative z-10">
          <p class="text-dorado-500 mb-4 text-sm font-bold tracking-[0.02em] uppercase">
            Contabilidad · Finanzas · Control administrativo
          </p>
          <h1
            class="text-vino-900 relative font-serif text-4xl leading-tight font-bold md:text-6xl"
          >
            Conoce a fondo tu negocio para decidir mejor y tener el control.
          </h1>
          <p class="text-marfil-700 mt-6 max-w-2xl text-lg leading-7 text-pretty md:text-xl">
            Asesoría contable, fiscal y administrativa en México.
            <strong class="text-vino-900">
              Con especialidad en clínicas y hospitales veterinarios.
            </strong>
            También para el sector de salud humana, profesionistas y otros negocios.
          </p>

          <div class="mt-8 flex flex-col justify-start gap-4 sm:flex-row sm:flex-wrap">
            <UButton
              to="#contacto"
              size="xl"
              trailing-icon="i-lucide-arrow-right"
              class="bg-rojo-950 hover:bg-rojo-900 text-marfil-50 shadow-dorado-400/50 rounded-lg px-5 py-2.5 font-semibold shadow-md transition-all duration-300 ease-linear hover:-translate-y-1"
              :ui="{
                trailingIcon: 'text-dorado-500'
              }"
            >
              Iniciar diagnóstico gratuito
            </UButton>
            <UButton
              to="#metodo-pro"
              size="xl"
              icon="heroicons:adjustments-horizontal-16-solid"
              class="bg-marfil-50 hover:bg-marfil-100 text-rojo-950 border-dorado-400/30 rounded border px-6 py-3.5 font-bold transition-all duration-300 ease-linear hover:-translate-y-1"
              :ui="{
                leadingIcon: 'text-dorado-400'
              }"
            >
              Explorar Método PRO
            </UButton>
          </div>
        </div>

        <div class="relative mx-auto flex w-full max-w-2xl items-center lg:aspect-square">
          <div
            aria-hidden="true"
            class="bg-champagne-200/50 pointer-events-none absolute inset-0 hidden rounded-full lg:block"
          >
            <div class="bg-dorado-200/40 absolute inset-[10%] rounded-full"></div>
          </div>
          <HeroVideo :video-id="testVideoId" />
        </div>
      </div>

      <dl
        class="divide-dorado-400/30 border-dorado-400/30 mt-12 grid grid-cols-1 border-y py-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
      >
        <div class="py-5 text-center sm:px-6 sm:text-left">
          <dt class="text-dorado-400 font-serif text-2xl leading-none font-bold">Contabilidad</dt>
          <dd class="text-marfil-700 mt-2 text-sm leading-5">Cumplimiento y claridad fiscal</dd>
        </div>
        <div class="py-5 text-center sm:px-6 sm:text-left">
          <dt class="text-dorado-400 font-serif text-2xl leading-none font-bold">Finanzas</dt>
          <dd class="text-marfil-700 mt-2 text-sm leading-5">Costos, cobros y flujo de caja</dd>
        </div>
        <div class="py-5 text-center sm:px-6 sm:text-left">
          <dt class="text-dorado-400 font-serif text-2xl leading-none font-bold">Operación</dt>
          <dd class="text-marfil-700 mt-2 text-sm leading-5">Controles para tu día a día</dd>
        </div>
      </dl>
    </div>
  </section>
</template>
