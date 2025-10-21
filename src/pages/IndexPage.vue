<template>
  <q-page class="relative full-height">
    <!-- Main content area -->
    <div class="full-height flex flex-center">
      <div class="text-center">
        <h1 class="text-h2 text-weight-bold q-mb-md">Welcome to Nitra AI</h1>
        <p class="text-h6 text-grey-7">
          Your intelligent procurement assistant
        </p>
      </div>
    </div>

    <!-- 整合的 Nitra AI 聊天組件 -->
    <NitraAIChat />
  </q-page>
</template>

<script setup>
import { useRouter } from "vue-router";
import NitraAIChat from "components/features/NitraAIChat/index.vue";

const router = useRouter();
</script>
