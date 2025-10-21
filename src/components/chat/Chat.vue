<template>
  <div class="chat-container" ref="containerRef">
    <slot />
  </div>
</template>

<script setup>
import { ref, nextTick, onMounted, onUpdated } from 'vue'

const containerRef = ref(null)

const scrollToBottom = () => {
  const el = containerRef.value
  if (!el) return
  // use rAF to ensure layout is flushed
  requestAnimationFrame(() => {
    el.scrollTop = el.scrollHeight
  })
}

onMounted(() => {
  scrollToBottom()
})

onUpdated(() => {
  scrollToBottom()
})
</script>

<style scoped>
.chat-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px;
  background: white;
  border-radius: 12px;
  min-height: 200px;
  max-height: 400px;
  overflow-y: auto;
}
</style>
