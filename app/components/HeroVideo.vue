<script setup lang="ts">
const props = defineProps<{ videoId?: string }>()

const playerStarted = ref(false)
const playerFailed = ref(false)
const playerReady = ref(false)
let playerTimeout: ReturnType<typeof setTimeout> | undefined

function startVideo() {
  playerStarted.value = true
  playerTimeout = setTimeout(() => {
    if (!playerReady.value) playerFailed.value = true
  }, 15000)
}

function onPlayerReady() {
  playerReady.value = true
  clearTimeout(playerTimeout)
}

function onPlayerError() {
  playerFailed.value = true
  clearTimeout(playerTimeout)
}

onBeforeUnmount(() => clearTimeout(playerTimeout))
</script>

<template>
  <div
    class="border-dorado-400/30 from-vino-900 to-vino-950 relative mx-auto aspect-video w-full overflow-hidden rounded-2xl border bg-linear-to-br text-center shadow-xl select-none"
  >
    <ScriptYouTubePlayer
      v-if="props.videoId && playerStarted && !playerFailed"
      :video-id="props.videoId"
      trigger="immediate"
      :player-vars="{ autoplay: 1, playsinline: 1, controls: 1, rel: 0 }"
      @ready="onPlayerReady"
      @error="onPlayerError"
    >
      <template #placeholder>
        <div class="bg-vino-950 absolute inset-0 flex items-center justify-center">
          <span class="text-marfil-50 text-sm" role="status">Cargando video de YouTube…</span>
        </div>
      </template>
    </ScriptYouTubePlayer>
    <div v-else class="relative flex h-full flex-col items-center justify-center p-6">
      <template v-if="playerFailed">
        <p class="text-marfil-50 text-sm" role="alert">No se pudo cargar el video de prueba.</p>
        <a
          :href="`https://www.youtube.com/watch?v=${props.videoId}`"
          target="_blank"
          rel="noopener noreferrer"
          class="text-dorado-300 mt-3 text-sm underline underline-offset-4"
        >
          Ver en YouTube (abre una nueva pestaña)
        </a>
      </template>
      <template v-else>
        <img
          v-if="props.videoId"
          :src="`https://i.ytimg.com/vi/${props.videoId}/hqdefault.jpg`"
          alt=""
          aria-hidden="true"
          width="480"
          height="360"
          fetchpriority="high"
          class="absolute inset-0 h-full w-full object-cover"
        />
        <div v-if="props.videoId" aria-hidden="true" class="absolute inset-0 bg-black/55"></div>
        <button
          v-if="props.videoId"
          type="button"
          aria-label="Reproducir video de prueba; se conectará con YouTube"
          class="border-dorado-400/60 text-dorado-300 focus-visible:outline-dorado-300 relative flex size-16 items-center justify-center rounded-full border bg-black/40 hover:bg-black/60 focus-visible:outline-2 focus-visible:outline-offset-4"
          @click="startVideo"
        >
          <UIcon name="i-lucide-play" class="size-7" aria-hidden="true" />
        </button>
        <span
          v-else
          aria-hidden="true"
          class="border-dorado-400/60 text-dorado-300 flex size-16 items-center justify-center rounded-full border bg-white/5"
        >
          <UIcon name="i-lucide-video" class="size-7" />
        </span>
        <template v-if="!props.videoId">
          <p class="text-marfil-50 relative mt-4 font-serif text-xl font-bold">
            Video de presentación
          </p>
          <p class="text-marfil-100 relative mt-2 text-xs leading-5">Próximamente</p>
        </template>
      </template>
    </div>
  </div>
</template>
