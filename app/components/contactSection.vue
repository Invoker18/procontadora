<script setup lang="ts">
const form = reactive({
  name: '',
  business: '',
  phone: '',
  email: '',
  sector: '',
  message: '',
  acceptedPrivacy: false
})

const submitted = ref(false)
const errorMessage = ref('')
const isSubmitting = ref(false)

async function submitForm() {
  submitted.value = false
  errorMessage.value = ''
  isSubmitting.value = true

  try {
    await $fetch('/api/send', {
      method: 'POST',
      body: form
    })

    submitted.value = true
    Object.assign(form, {
      name: '',
      business: '',
      phone: '',
      email: '',
      sector: '',
      message: '',
      acceptedPrivacy: false
    })
  } catch {
    errorMessage.value =
      'No pudimos enviar tu mensaje. Intenta nuevamente o escríbenos a info@procontadora.com.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section id="contacto" class="py-20 md:py-28">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div
        class="border-dorado-400/30 bg-marfil-50 grid overflow-hidden rounded-lg border shadow-xl lg:grid-cols-12"
      >
        <div
          class="bg-vino-950 text-marfil-50 flex flex-col justify-between p-5 lg:col-span-5 lg:p-10"
        >
          <div v-animate:fade-right="{ duration: 1200, delay: 300 }">
            <p
              class="border-dorado-400/30 text-dorado-200 inline-flex items-center gap-2 rounded-full border bg-white/10 px-3 py-1 text-xs font-bold tracking-[0.06em] uppercase"
            >
              <UIcon name="i-lucide-message-circle" class="size-4" />
              Diagnóstico · Contacto
            </p>
            <h2 class="mt-5 max-w-md font-serif text-3xl leading-tight font-bold md:text-4xl">
              Cuéntame qué está pasando en tu negocio
            </h2>
            <div class="text-marfil-200 mt-6 max-w-md space-y-4 text-sm leading-7">
              <p>
                Envíame un mensaje breve sobre lo que te preocupa y qué te gustaría resolver. Leeré
                tu mensaje y me pondré en contacto contigo para coordinar una sesión inicial en
                línea de 45 minutos.
              </p>
              <p>
                En la sesión conversaremos sobre tu situación para entender qué necesitas. Después
                te comunicaré qué siguiente paso te propongo. Si tu caso requiere un diagnóstico, te
                explicaré qué información necesitaría revisar y en qué consistiría ese trabajo.
              </p>
            </div>
          </div>
          <div class="border-marfil-50/15 text-marfil-300 border-t pt-6 text-sm">
            <p class="text-dorado-200 font-semibold">Atención directa</p>
            <a
              href="mailto:info@procontadora.com"
              class="text-marfil-50 hover:text-dorado-200 mt-1 inline-block font-medium"
              >info@procontadora.com</a
            >
            <p class="mt-2 text-xs">
              Atención a negocios, profesionistas y organizaciones en México.
            </p>
          </div>
        </div>
        <div class="p-5 lg:col-span-7 lg:p-10" v-animate:fade-left="{ duration: 1200, delay: 300 }">
          <h3 class="text-vino-950 mb-5 font-serif text-2xl font-bold">Envíame tu mensaje</h3>
          <form class="grid gap-4" @submit.prevent="submitForm">
            <div class="grid gap-4 sm:grid-cols-2">
              <label class="text-marfil-800 text-xs font-semibold"
                >Nombre completo *
                <input
                  v-model="form.name"
                  class="border-dorado-400/30 bg-marfil-50 focus:border-vino-700 mt-1.5 w-full rounded border px-3 py-3 text-xs font-normal outline-none"
                  autocomplete="name"
                  maxlength="120"
                  placeholder="Tu nombre y apellido"
                  required
                  type="text"
                />
              </label>
              <label class="text-marfil-800 text-xs font-semibold"
                >Nombre de tu clínica, consultorio o negocio
                <input
                  v-model="form.business"
                  class="border-dorado-400/30 bg-marfil-50 focus:border-vino-700 mt-1.5 w-full rounded border px-3 py-3 text-xs font-normal outline-none"
                  autocomplete="organization"
                  maxlength="160"
                  placeholder="Nombre de tu organización (opcional)"
                  type="text"
                />
              </label>
            </div>
            <div class="grid gap-4 sm:grid-cols-2">
              <label class="text-marfil-800 text-xs font-semibold"
                >WhatsApp o teléfono
                <input
                  v-model="form.phone"
                  class="border-dorado-400/30 bg-marfil-50 focus:border-vino-700 mt-1.5 w-full rounded border px-3 py-3 text-xs font-normal outline-none"
                  autocomplete="tel"
                  maxlength="40"
                  placeholder="Tu número de contacto (opcional)"
                  type="tel"
                />
              </label>
              <label class="text-marfil-800 text-xs font-semibold"
                >Correo electrónico *
                <input
                  v-model="form.email"
                  class="border-dorado-400/30 bg-marfil-50 focus:border-vino-700 mt-1.5 w-full rounded border px-3 py-3 text-xs font-normal outline-none"
                  autocomplete="email"
                  maxlength="254"
                  placeholder="tu@correo.com"
                  required
                  type="email"
                />
              </label>
            </div>
            <div>
              <label class="text-marfil-800 text-xs font-semibold"
                >Sector o actividad *
                <input
                  v-model="form.sector"
                  class="border-dorado-400/30 bg-marfil-50 focus:border-vino-700 mt-1.5 w-full rounded border px-3 py-3 text-xs font-normal outline-none"
                  maxlength="120"
                  placeholder="Ej. salud, veterinaria, comercio"
                  required
                  type="text"
                />
              </label>
            </div>
            <label class="text-marfil-800 text-xs font-semibold"
              >Tu mensaje *
              <textarea
                v-model="form.message"
                class="border-dorado-400/30 bg-marfil-50 focus:border-vino-700 mt-1.5 min-h-32 w-full resize-y rounded border px-3 py-3 text-xs font-normal outline-none"
                maxlength="3000"
                placeholder="Escríbeme lo que quieras compartir sobre tu situación o cómo puedo ayudarte."
                required
                rows="5"
              ></textarea>
            </label>
            <label class="text-marfil-700 flex items-start gap-2.5 pt-1 text-xs">
              <input
                v-model="form.acceptedPrivacy"
                class="border-dorado-400/30 text-vino-900 mt-0.5 size-4 rounded"
                required
                type="checkbox"
              />
              <span>
                He leído el
                <NuxtLink
                  to="/politica-de-privacidad"
                  class="text-vino-800 hover:text-vino-600 underline underline-offset-2"
                >
                  Aviso de privacidad
                </NuxtLink>
                y autorizo el uso de mis datos para que PRO Contadora responda a mi mensaje y
                coordine mi sesión.
              </span>
            </label>
            <UButton
              type="submit"
              :loading="isSubmitting"
              :disabled="isSubmitting"
              class="bg-vino-900 hover:bg-vino-800 text-marfil-50 mt-2 justify-center rounded-lg py-3.5 font-semibold"
            >
              Enviar mensaje
              <UIcon name="i-lucide-arrow-right" class="size-4" />
            </UButton>
          </form>
          <div
            v-if="errorMessage"
            class="mt-4 flex items-start gap-3 rounded border border-red-200 bg-red-50 p-4 text-sm text-red-900"
            role="alert"
          >
            <UIcon name="i-lucide-circle-alert" class="size-5 shrink-0 text-red-700" />
            {{ errorMessage }}
          </div>
          <div
            v-if="submitted"
            class="mt-4 flex items-start gap-3 rounded border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
            role="status"
          >
            <UIcon name="i-lucide-circle-check" class="size-5 shrink-0 text-emerald-700" />
            <div>
              <strong>Mensaje recibido.</strong><br />Una vez que lea tu mensaje, te contactaré para
              acordar la fecha y la hora de la sesión.
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
