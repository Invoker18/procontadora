<script setup lang="ts">
const isOpen = ref(false)
const message = ref('')
const messageInput = ref<HTMLTextAreaElement | null>(null)
const toggleButton = ref<HTMLButtonElement | null>(null)

const openChat = async () => {
  isOpen.value = true
  await nextTick()
  messageInput.value?.focus()
}

const closeChat = async () => {
  isOpen.value = false
  await nextTick()
  toggleButton.value?.focus()
}

const handleSubmit = () => {
  // Let the browser collect the form data before clearing and unmounting it.
  setTimeout(() => {
    message.value = ''
    void closeChat()
  }, 0)
}
</script>

<template>
  <div
    class="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 flex flex-col items-end gap-3 sm:right-6"
    @keydown.esc="closeChat"
  >
    <section
      v-if="isOpen"
      id="whatsapp-chat"
      aria-label="Escribir mensaje de WhatsApp"
      class="w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-2xl bg-white shadow-2xl"
    >
      <div class="flex items-center gap-3 bg-[#075e54] px-4 py-4 text-white">
        <UIcon name="i-simple-icons-whatsapp" class="size-8 shrink-0" aria-hidden="true" />
        <div class="min-w-0 flex-1">
          <p class="font-semibold">PRO Contadora</p>
          <p class="text-xs text-white/85">Contacto por WhatsApp</p>
        </div>
        <button
          type="button"
          aria-label="Cerrar chat"
          class="rounded-full p-1 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2"
          @click="closeChat"
        >
          <UIcon name="i-heroicons-x-mark" class="size-5" aria-hidden="true" />
        </button>
      </div>

      <div class="bg-[#efeae2] px-4 py-5">
        <p class="rounded-xl rounded-tl-none bg-white px-4 py-3 text-sm text-gray-800 shadow-sm">
          Hola, ¿cómo podemos ayudarte?
        </p>
      </div>

      <form
        action="https://wa.me/525577525772"
        method="get"
        target="_blank"
        rel="noopener noreferrer"
        class="flex items-end gap-2 bg-[#f0f2f5] p-3"
        @submit="handleSubmit"
      >
        <label for="whatsapp-message" class="sr-only">Tu mensaje</label>
        <textarea
          id="whatsapp-message"
          ref="messageInput"
          v-model="message"
          name="text"
          rows="2"
          required
          placeholder="Escribe un mensaje"
          class="min-h-12 flex-1 resize-none rounded-xl bg-white px-3 py-2 text-sm text-gray-900 outline-none focus-visible:ring-2 focus-visible:ring-[#075e54]"
        />
        <button
          type="submit"
          :disabled="!message.trim()"
          aria-label="Abrir WhatsApp con el mensaje (abre una nueva ventana)"
          class="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#25d366] text-[#075e54] hover:bg-[#20bd5a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075e54] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <UIcon name="i-heroicons-paper-airplane" class="size-5" aria-hidden="true" />
        </button>
      </form>
    </section>

    <button
      ref="toggleButton"
      type="button"
      aria-label="Contactar a PRO Contadora por WhatsApp"
      aria-controls="whatsapp-chat"
      :aria-expanded="isOpen"
      class="flex size-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg transition-colors hover:bg-[#20bd5a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#075e54]"
      @click="isOpen ? closeChat() : openChat()"
    >
      <UIcon name="i-simple-icons-whatsapp" class="size-7" aria-hidden="true" />
    </button>
  </div>
</template>
