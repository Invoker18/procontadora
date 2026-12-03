<!-- app/app.vue -->
<script setup lang="ts">
const compensateScrollLock = ref(true)

onMounted(() => {
  compensateScrollLock.value = !CSS.supports('scrollbar-gutter', 'stable')
})

useHead({
  htmlAttrs: { lang: 'es-MX' }
})

useSeoMeta({
  ogSiteName: 'PRO Contadora',
  ogType: 'website',
  ogLocale: 'es_MX',
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <UApp :scroll-body="compensateScrollLock">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
