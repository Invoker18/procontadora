<!-- layouts/default.vue -->
<script setup lang="ts">
const consentCookie = useCookie<{ accepted: boolean }>('pro_cookie_consent')
const cookiesResolved = ref(Boolean(consentCookie.value?.accepted))
</script>

<template>
  <div
    class="from-champagne-100 to-champagne-50 selection:bg-dorado-400/30 flex min-h-screen w-full flex-col overflow-x-clip bg-linear-to-r font-sans antialiased"
  >
    <BanxicoWidget />

    <navbar />

    <UMain class="divide-dorado-400/30 mx-auto flex w-full flex-1 flex-col divide-y">
      <slot />
    </UMain>

    <Footer />

    <ClientOnly>
      <WhatsAppButton v-if="cookiesResolved" />
    </ClientOnly>
    <CookieBanner @resolved="cookiesResolved = true" />
  </div>
</template>
