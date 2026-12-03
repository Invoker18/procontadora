<template>
  <section id="nosotros" class="bg-vino-950 text-marfil-50 relative overflow-hidden py-20 md:py-28">
    <div
      class="bg-dorado-500/10 pointer-events-none absolute -top-40 -left-40 h-125 w-125 rounded-full blur-3xl"
    ></div>
    <div
      class="bg-vino-700/20 pointer-events-none absolute -right-40 -bottom-40 h-100 w-100 rounded-full blur-3xl"
    ></div>
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="overflow-hidden rounded-lg">
        <div class="grid lg:grid-cols-12">
          <div
            v-animate:fade-right="{ duration: 1200, delay: 300 }"
            class="border-dorado-400/30 relative min-h-80 rounded-lg border lg:col-span-5 lg:h-[min(70vh,36rem)] lg:self-center"
          >
            <div
              aria-hidden="true"
              class="from-vino-900 to-vino-950 absolute inset-0 grid place-items-center rounded-lg bg-linear-to-br"
            >
              <UIcon name="i-lucide-user-round" class="text-dorado-400/40 size-24" />
            </div>
            <div
              class="border-dorado-400/30 bg-vino-950/95 text-marfil-50 absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-lg border p-3 backdrop-blur-sm"
            >
              <div>
                <h2 class="font-serif text-sm font-bold">Marisela Sánchez</h2>
                <p class="text-dorado-300 mt-0.5 text-xs">Fundadora de PRO Contadora</p>
              </div>
              <!-- <span class="text-dorado-300 flex items-center gap-1 text-xs font-bold">
                <UIcon name="i-lucide-badge-check" class="size-4" />
                Verificada
              </span> -->
            </div>
          </div>
          <div
            class="flex flex-col justify-between pt-7 lg:col-span-7 lg:p-10"
            v-animate:fade-left="{ duration: 1200, delay: 300 }"
          >
            <div>
              <p
                class="text-dorado-400 flex items-center gap-2 text-xs font-bold tracking-[0.08em] uppercase"
              >
                <UIcon name="i-lucide-quote" class="size-5" />
                Conoce a la fundadora
              </p>
              <blockquote class="mt-4 font-serif text-xl leading-8 italic md:text-2xl md:leading-9">
                “Para PRO Contadora, la contabilidad va más allá de llevar registros y presentar
                declaraciones. Es la columna vertebral que conecta la administración de tu negocio
                con el cumplimiento fiscal. Te ayuda a proteger lo que has construido y te da
                tranquilidad para dedicarte a lo que mejor sabes hacer: atender a tus pacientes,
                ejercer tu profesión o dirigir tu negocio.”
              </blockquote>
              <p class="text-marfil-50/80 mt-5 leading-7">
                Acompaño a clínicas y hospitales veterinarios, a profesionales y organizaciones del
                sector de salud humana, y a profesionistas y empresas de otros giros. Trabajamos
                juntos para organizar tu operación, entender cómo se mueve tu dinero y contar con
                información contable confiable. Así puedes conectar lo que pasa en el día a día con
                tus resultados y decidir qué atender primero.
              </p>
              <div class="border-dorado-400/30 mt-7 grid gap-2 border-t pt-5 sm:grid-cols-3">
                <div
                  class="bg-marfil-50 text-vino-900 ring-dorado-400 flex items-center gap-2 rounded p-2 text-xs font-bold ring"
                >
                  <UIcon name="i-lucide-building-2" class="text-dorado-500 size-5 shrink-0" />
                  Gestión administrativa
                </div>
                <div
                  class="bg-marfil-50 text-vino-900 ring-dorado-400 flex items-center gap-2 rounded p-2 text-xs font-bold ring"
                >
                  <UIcon
                    name="material-symbols:finance-mode"
                    class="text-dorado-500 size-5 shrink-0"
                  />
                  Gestión financiera
                </div>
                <div
                  class="bg-marfil-50 text-vino-900 ring-dorado-400 flex items-center gap-2 rounded p-2 text-xs font-bold ring"
                >
                  <UIcon name="i-lucide-scale" class="text-dorado-500 size-5 shrink-0" />
                  Contabilidad y cumplimiento fiscal
                </div>
              </div>
            </div>
            <div class="border-dorado-400/30 mt-7 flex items-center justify-between border-t pt-5">
              <span class="text-dorado-400 text-xs font-bold tracking-[0.08em] uppercase"
                >PRO Contadora</span
              >
              <a
                href="#contacto"
                class="text-marfil-50 hover:text-marfil-300 inline-flex items-center gap-1 text-sm font-bold"
              >
                Hablar directamente con Marisela
                <UIcon name="i-lucide-chevron-right" class="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
