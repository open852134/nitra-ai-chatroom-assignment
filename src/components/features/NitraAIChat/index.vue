<template>
  <div class="nitra-ai-chat">
    <div class="fixed-bottom-right">
      <AskNitraButton @click="startChat" />
    </div>
    <NitraAIModal
      v-model="showModal"
      :messages="messages"
      :is-sending="isSending"
      @close="closeModal"
      @send="handleSendMessage"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";
import AskNitraButton from "./AskNitraButton.vue";
import NitraAIModal from "./NitraAIModal.vue";
import { MESSAGE_MOCK_MAP } from "../../../mock/messages.js";
import { renderMarkdown } from "../../../utils/markdown.js";

const showModal = ref(false);
const messages = ref([]);
const isSending = ref(false);
const hasShownWelcome = ref(false);
const startChat = () => {
  showModal.value = true;

  if (!hasShownWelcome.value) {
    messages.value.push({
      content: "Welcome to Nitra AI!!",
      isSelf: false,
      isLoading: false,
      enableTyping: true,
      typingSpeed: 80,
    });
    hasShownWelcome.value = true;
  }
};

const closeModal = () => {
  showModal.value = false;
};

const handleSendMessage = async (message) => {
  if (message.trim() && !isSending.value) {
    isSending.value = true;

    messages.value.push({
      content: message,
      isSelf: true,
      isLoading: false,
    });
    const loadingMessageIndex = messages.value.length;
    messages.value.push({
      content: "",
      isSelf: false,
      isLoading: true,
    });

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const mockResponse = findMockResponse(message);
      const content = renderMarkdown(mockResponse);
      console.log(content);

      messages.value[loadingMessageIndex] = {
        content: content,
        isSelf: false,
        isLoading: false,
        enableTyping: true,
        typingSpeed: 20,
      };
    } catch (error) {
      messages.value[loadingMessageIndex] = {
        content: "Sorry, I encountered an error. Please try again.",
        isSelf: false,
        isLoading: false,
      };
    } finally {
      isSending.value = false;
    }
  }
};

const findMockResponse = (userMessage) => {
  if (MESSAGE_MOCK_MAP[userMessage]) {
    return MESSAGE_MOCK_MAP[userMessage].message.content;
  }
  const lowerUserMessage = userMessage.toLowerCase();

  for (const [key, value] of Object.entries(MESSAGE_MOCK_MAP)) {
    const lowerKey = key.toLowerCase();
    if (lowerUserMessage.includes("gloves") && lowerKey.includes("gloves")) {
      return value.message.content;
    }
    if (
      lowerUserMessage.includes("ultrasound") &&
      lowerKey.includes("ultrasound")
    ) {
      return value.message.content;
    }
    if (
      lowerUserMessage.includes("antibiotic") &&
      lowerKey.includes("antibiotic")
    ) {
      return value.message.content;
    }
    if (
      lowerUserMessage.includes("scissors") &&
      lowerKey.includes("scissors")
    ) {
      return value.message.content;
    }
    if (lowerUserMessage.includes("mask") && lowerKey.includes("mask")) {
      return value.message.content;
    }
  }

  return "I understand you're looking for medical supplies. I can help you find products, compare prices, and suggest alternatives. Could you be more specific about what you're looking for?";
};
</script>

<style scoped>
.nitra-ai-chat {
  position: relative;
}

.fixed-bottom-right {
  position: fixed;
  bottom: 16px;
  right: 16px;
  z-index: 1000;
}
</style>
