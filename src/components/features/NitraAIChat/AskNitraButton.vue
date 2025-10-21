<template>
  <div class="q-pa-md">
    <q-btn
      class="ask-nitra-btn bg-orange-400 text-white font-sm q-px-md q-py-sm"
      @click="handleClick"
      no-caps
      unelevated
    >
      <q-icon name="auto_fix_high" class="q-mr-sm" size="16px" />
      Ask Nitra AI
    </q-btn>
  </div>
</template>

<script setup>
import { defineEmits } from "vue";

const emit = defineEmits(["click"]);

const handleClick = () => {
  emit("click");
};
</script>

<style scoped>
.ask-nitra-btn {
  font-weight: 600;
  line-height: 20px;
  leading-trim: NONE;
  border-radius: 16px;
  font-style: Semi Bold;
  transition: all 0.3s ease;
  font-family: "Inter", sans-serif;
  box-shadow: 0 4px 12px rgba(251, 116, 41, 0.3);
}

.ask-nitra-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(251, 116, 41, 0.4);
}

.ask-nitra-btn:active {
  transform: translateY(0);
}
</style>
