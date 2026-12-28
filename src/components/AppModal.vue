<template>
  <div v-if="isOpen" class="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
    <div class="bg-surface rounded-2xl border border-border p-6 max-w-sm w-full space-y-4 shadow-2xl animate-in fade-in zoom-in duration-200">
      <div class="space-y-1">
        <h4 class="font-headline text-title-md text-text-primary">{{ title }}</h4>
        <p class="text-body-sm text-text-secondary whitespace-pre-line leading-relaxed" v-html="formattedMessage"></p>
      </div>

      <div class="flex items-center justify-end gap-2 pt-2 border-t border-border">
        <button v-if="isConfirm" @click="handleCancel" ref="cancelBtn" class="px-4 py-2 bg-surface-subtle text-text-primary rounded-xl text-xs font-label hover:bg-border transition-colors">
          Batal
        </button>
        <button @click="handleConfirm" ref="confirmBtn" :class="[
          'px-4 py-2 rounded-xl text-xs font-label text-on-primary transition-colors shadow-sm',
          type === 'error' ? 'bg-error hover:bg-error/90' : 'bg-primary hover:bg-primary/90'
        ]">
          {{ isConfirm ? 'Ya, Lanjutkan' : 'OK' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue'

const props = defineProps({
  isOpen: Boolean,
  type: { type: String, default: 'info' },
  title: String,
  message: String,
  isConfirm: Boolean
})

const emit = defineEmits(['confirm', 'cancel'])
const cancelBtn = ref(null)

watch(() => props.isOpen, async (newVal) => {
  if (newVal) {
    await nextTick()
    cancelBtn.value?.focus()
  }
})

const formattedMessage = computed(() => {
  if (!props.message) return ''
  return props.message.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-text-primary">$1</strong>')
})

const handleConfirm = () => {
  emit('confirm')
}

const handleCancel = () => {
  emit('cancel')
}
</script>
