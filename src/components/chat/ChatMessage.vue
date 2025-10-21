<template>
  <div class="chat-message" :class="messageClass" ref="rootRef">
    <div class="message-avatar" v-if="!isSelf">
      <div class="ai-avatar">N</div>
    </div>

    <div class="message-content">
      <div class="message-bubble" :class="bubbleClass">
        <div v-if="isLoading" class="typing-indicator">
          <div class="thinking-text">Thinking...</div>
        </div>
        <div v-else class="message-text">
          <div v-if="!isSelf" class="markdown-content">
            <template v-for="(part, idx) in completedHtmlParts" :key="idx">
              <div v-html="part"></div>
            </template>
            <div v-if="partialHtmlPart" v-html="partialHtmlPart"></div>
          </div>
          <span v-else>{{ displayedText }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch, onUnmounted } from "vue";

const props = defineProps({
  message: {
    type: String,
    default: "",
  },
  isSelf: {
    type: Boolean,
    default: false,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
  enableTyping: {
    type: Boolean,
    default: true,
  },
  typingSpeed: {
    type: Number,
    default: 80,
  },
});

const displayedText = ref("");
const completedHtmlParts = ref([]);
const partialHtmlPart = ref("");
let typingTimer = null;
const rootRef = ref(null);

const clearTypingTimer = () => {
  if (typingTimer) {
    clearTimeout(typingTimer);
    typingTimer = null;
  }
};

const startTyping = () => {
  clearTypingTimer();

  if (!props.enableTyping || props.isSelf || !props.message) {
    completedHtmlParts.value = [];
    partialHtmlPart.value = "";
    displayedText.value = props.message;
    return;
  }

  displayedText.value = "";
  completedHtmlParts.value = [];
  partialHtmlPart.value = "";

  let elementIndex = 0;
  let charIndex = 0;

  const buildHtmlTypingPlan = (html) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");
    const texts = [];
    const collect = (node) => {
      node.childNodes.forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          texts.push(child.textContent || "");
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          collect(child);
        }
      });
    };
    collect(doc.body);
    const total = texts.reduce((sum, t) => sum + t.length, 0);
    return { templateBody: doc.body, texts, total };
  };

  const renderHtmlUpTo = (templateBody, texts, charCount) => {
    const clone = templateBody.cloneNode(true);
    let remaining = charCount;
    let idx = 0;

    const fill = (node) => {
      node.childNodes.forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const full = texts[idx] ?? "";
          const take = Math.max(0, Math.min(full.length, remaining));
          child.textContent = full.slice(0, take);
          remaining -= take;
          idx += 1;
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          fill(child);
        }
      });
    };

    const pruneEmpty = (node, isRoot = false) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          if ((child.textContent || "").length === 0) child.remove();
        }
      });

      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === Node.ELEMENT_NODE) {
          pruneEmpty(child);
          if ((child.textContent || "").trim() === "") {
            child.remove();
          }
        }
      });

      if (isRoot) return;
    };

    fill(clone);
    pruneEmpty(clone, true);
    return clone.innerHTML;
  };

  let elementPlans = [];
  {
    const parser = new DOMParser();
    const doc = parser.parseFromString(props.message, "text/html");
    const body = doc.body;
    const plans = [];
    Array.from(body.childNodes).forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const span = doc.createElement("span");
        span.textContent = node.textContent || "";
        plans.push(buildHtmlTypingPlan(span.outerHTML));
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        plans.push(buildHtmlTypingPlan(node.outerHTML));
      }
    });
    if (plans.length === 0 && typeof props.message === "string") {
      const span = doc.createElement("span");
      span.textContent = props.message;
      plans.push(buildHtmlTypingPlan(span.outerHTML));
    }
    elementPlans = plans;
  }

  const typeNextChar = () => {
    const scrollToContainerBottom = () => {
      const root = rootRef.value;
      if (!root) return;
      const container = root.closest(".chat-container");
      if (!container) return;
      requestAnimationFrame(() => {
        container.scrollTop = container.scrollHeight;
      });
    };

    if (elementIndex >= elementPlans.length) {
      clearTypingTimer();
      return;
    }
    const plan = elementPlans[elementIndex];
    if (charIndex === 0) {
      charIndex = 1;
    }
    if (charIndex <= plan.total) {
      partialHtmlPart.value = renderHtmlUpTo(
        plan.templateBody,
        plan.texts,
        charIndex
      );
      charIndex++;
      typingTimer = setTimeout(typeNextChar, props.typingSpeed);
      scrollToContainerBottom();
    } else {
      completedHtmlParts.value.push(plan.templateBody.innerHTML);
      partialHtmlPart.value = "";
      elementIndex++;
      charIndex = 0;
      typingTimer = setTimeout(typeNextChar, props.typingSpeed);
      scrollToContainerBottom();
    }
  };

  typeNextChar();
};

watch(
  () => props.message,
  (newMessage) => {
    if (newMessage && !props.isSelf && props.enableTyping) {
      startTyping();
    } else {
      clearTypingTimer();
      displayedText.value = newMessage;
    }
  },
  { immediate: true }
);

onUnmounted(() => {
  clearTypingTimer();
});
const messageClass = computed(() => ({
  "message-self": props.isSelf,
  "message-other": !props.isSelf,
}));

const bubbleClass = computed(() => ({
  "bubble-self": props.isSelf,
  "bubble-other": !props.isSelf,
}));
</script>

<style scoped lang="scss">
.chat-message {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 16px;
}

.message-self {
  flex-direction: row-reverse;
}

.message-other {
  flex-direction: row;
}

.message-avatar {
  flex-shrink: 0;
}

.ai-avatar {
  width: 24px;
  height: 24px;
  background: $primary;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
}

.message-content {
  flex: 1;
  max-width: 80%;
}

.message-bubble {
  padding: 12px 16px;
  border-radius: 18px;
  word-wrap: break-word;
}

.bubble-self {
  background: $primary;
  color: white;
  margin-left: auto;
}

.bubble-other {
  background: $gray-100;
  color: $gray-800;
}

.message-text {
  line-height: 1.4;
}

.message-text span {
  display: inline-block;
}

.message-text span:after {
  content: "|";
  animation: blink 1s infinite;
  color: currentColor;
  opacity: 0.7;
}

.message-text span:not(:last-child):after {
  display: none;
}

@keyframes blink {
  0%,
  50% {
    opacity: 1;
  }
  51%,
  100% {
    opacity: 0;
  }
}

.typing-indicator {
  display: flex;
  align-items: center;
  height: 20px;
}

.thinking-text {
  font-size: 14px;
  color: $gray-600;
  font-style: italic;
}

.markdown-content :deep(a) {
  color: $orange-400;
  text-decoration: underline;
}

.markdown-content :deep(a:hover) {
  color: $orange-400;
  text-decoration: underline;
}
</style>
