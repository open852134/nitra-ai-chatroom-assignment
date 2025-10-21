<template>
  <button
    class="send-btn"
    :class="{ loading: isLoading }"
    :disabled="isLoading"
    @click="handleSend"
  >
    <q-icon v-if="!isLoading" name="send" size="20px" />
    <q-spinner v-else size="20px" />
  </button>
</template>

<script setup>
import { defineEmits, defineProps } from "vue";

// Props
const props = defineProps({
  isLoading: {
    type: Boolean,
    default: false,
  },
  size: {
    type: String,
    default: "36px",
  },
});

// Emits
const emit = defineEmits(["send"]);

// Methods
const handleSend = () => {
  if (!props.isLoading) {
    emit("send");
  }
};
</script>

<style scoped>
.send-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: #264d4f;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.send-btn:hover:not(:disabled) {
  background: #1e3a3c;
  transform: scale(1.05);
}

.send-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
}

.send-btn.loading {
  cursor: not-allowed;
}
</style>
