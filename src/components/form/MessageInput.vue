<template>
  <input
    v-model="inputValue"
    :placeholder="placeholder"
    class="message-input"
    @keyup.enter="handleEnter"
    @input="handleInput"
  />
</template>

<script setup>
import { ref, defineEmits, defineProps, watch } from 'vue'

// Props
const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: 'Say something...'
  }
})

// Emits
const emit = defineEmits(['update:modelValue', 'enter', 'input'])

// Reactive data
const inputValue = ref(props.modelValue)

// Methods
const handleEnter = () => {
  emit('enter', inputValue.value)
}

const handleInput = (event) => {
  const value = event.target.value
  emit('input', value)
  emit('update:modelValue', value)
}

// Watch for prop changes
watch(() => props.modelValue, (newValue) => {
  inputValue.value = newValue
})
</script>

<style scoped>
.message-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  color: #333;
  font-size: 16px;
  padding: 0;
  margin: 0;
  width: 100%;
}

.message-input::placeholder {
  color: #999;
}

.message-input:focus {
  outline: none;
  border: none;
  box-shadow: none;
}
</style>
