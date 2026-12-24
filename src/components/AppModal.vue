<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="bg-surface rounded-2xl border border-border p-6 max-w-sm w-full space-y-4 shadow-2xl animate-in fade-in zoom-in duration-200">
      <div class="flex items-center gap-3">
        <div :class="[
          'w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-bold',
          type === 'error' ? 'bg-red-500/10 text-red-500' : (type === 'success' ? 'bg-success-soft text-success' : 'bg-primary-soft text-primary')
        ]">
          <span v-if="type === 'error'">!</span>
          <span v-else-if="type === 'success'">✓</span>
          <span v-else>?</span>
        </div>
        <div class="min-w-0 flex-1">
          <h4 class="font-headline text-title-md text-text-primary capitalize">{{ title || type }}</h4>
          <p class="text-body-sm text-text-secondary mt-0.5 whitespace-pre-line leading-relaxed">{{ message }}</p>
        </div>
      </div>

      <div class="flex items-center justify-end gap-2 pt-2 border-t border-border">
        <button v-if="isConfirm" @click="handleCancel" ref="cancelBtn" class="px-4 py-2 bg-surface-subtle text-text-primary rounded-xl text-xs font-label hover:bg-border transition-colors">
          Batal
        </button>
        <button @click="handleConfirm" ref="confirmBtn" :class="[
          'px-4 py-2 rounded-xl text-xs font-label text-white transition-colors shadow-sm',
          type === 'error' ? 'bg-red-600 hover:bg-red-700' : 'bg-primary hover:bg-primary/90'
        ]">
          {{ isConfirm ? 'Ya, Lanjutkan' : 'OK' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue'

const props = defineProps({
  isOpen: Boolean,
  type: { type: String, default: 'info' }, // 'info', 'success', 'error', 'confirm'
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

const handleConfirm = () => {
  emit('confirm')
}

const handleCancel = () => {
  emit('cancel')
}
</script>
