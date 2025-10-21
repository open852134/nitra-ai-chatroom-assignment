<template>
  <div v-if="isOpen" class="modal-overlay">
    <q-card class="nitra-modal">
      <!-- Header Section -->
      <div class="modal-header q-pa-md">
        <div class="header-title row items-center q-gutter-md q-mb-xs">
          <img src="~assets/logo.svg" alt="Nitra Logo" class="logo-svg" />
          <p class="text-h6 text-white text-weight-medium q-mb-none">
            Nitra AI
          </p>
          <q-icon name="auto_fix_high" class="edit-icon" size="24px" />
        </div>
        <div class="header-subtitle">
          <p class="text-body2 text-white q-mb-none">
            Hi there, How can we help?
          </p>
        </div>
        <q-btn
          icon="close"
          flat
          round
          class="close-btn text-white"
          @click="closeModal"
          size="16px"
        />
      </div>

      <!-- Main Content Area -->
      <div class="modal-content">
        <Chat>
          <ChatMessage
            v-for="(msg, index) in messages"
            :key="index"
            :message="msg.content"
            :is-self="msg.isSelf"
            :is-loading="msg.isLoading"
            :enable-typing="msg.enableTyping"
            :typing-speed="msg.typingSpeed"
          />
        </Chat>
      </div>

      <!-- Input Bar -->
      <div class="modal-input">
        <MessageInput
          v-model="message"
          placeholder="Say something..."
          @enter="sendMessage"
        />
        <q-btn icon="attach_file" flat round class="attach-btn" />
        <SendMessage :is-loading="props.isSending" @send="sendMessage" />
      </div>
    </q-card>
  </div>
</template>

<script setup>
import { ref, defineEmits, defineProps, watch } from "vue";
import SendMessage from "../../SendMessage.vue";
import Chat from "../../chat/Chat.vue";
import ChatMessage from "../../chat/ChatMessage.vue";
import MessageInput from "../../form/MessageInput.vue";

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  messages: {
    type: Array,
    default: () => [],
  },
  isSending: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["update:modelValue", "close", "send"]);

const isOpen = ref(props.modelValue);
const message = ref("");

const closeModal = () => {
  isOpen.value = false;
  emit("update:modelValue", false);
  emit("close");
};

const sendMessage = async () => {
  if (message.value.trim() && !props.isSending) {
    console.log("Sending message:", message.value);

    emit("send", message.value);

    message.value = "";
  }
};

watch(
  () => props.modelValue,
  (newValue) => {
    isOpen.value = newValue;
  }
);
</script>

<style scoped lang="scss">
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1000;
  pointer-events: none;
}

.nitra-modal {
  width: 780px;
  max-width: 100vw;
  border-radius: 12px;
  overflow: hidden;
  position: fixed;
  bottom: 80px;
  right: 16px;
  z-index: 1001;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  pointer-events: auto;
}

@media (max-width: 768px) {
  .nitra-modal {
    width: 100vw;
    height: 100vh;
    bottom: 0;
    right: 0;
    border-radius: 0;
    max-width: 100vw;
  }
}

.modal-header {
  background: $primary;
  color: white;
  position: relative;
}

.edit-icon {
  color: white;
  font-size: 16px;
  opacity: 0.8;
}

.close-btn {
  font-size: 18px;
  position: absolute;
  top: 0;
  right: 0;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.logo-svg {
  width: 46px;
  height: 24px;
  opacity: 0.9;
  transition: opacity 0.2s ease;
}

.logo:hover .logo-svg {
  opacity: 1;
}

.modal-content {
  padding: 20px;
  min-height: 200px;
  background: white;
}

.modal-input {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px 20px;
  background: white;
  border-top: 1px solid $gray-200;
}

.message-input {
  flex: 1;
}

.attach-btn {
  color: $gray-500;
  margin-right: 4px;
}
</style>
