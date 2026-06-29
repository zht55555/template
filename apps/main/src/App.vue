<template>
  <main style="font-family: 'Segoe UI', sans-serif; padding: 24px">
    <h1>Main App: Vue + Webpack</h1>
    <p>Current path: {{ pathname }}</p>
    <div style="display: flex; gap: 12px; margin-bottom: 20px">
      <button @click="goto('/')">Home</button>
      <button @click="goto('/micro')">Open Micro App</button>
    </div>
    <div
      id="subapp-container"
      style="min-height: 240px; border: 1px solid #ccc; padding: 16px"
    ></div>
  </main>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';

const pathname = ref(window.location.pathname);

function syncPath() {
  pathname.value = window.location.pathname;
}

function goto(path: string) {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

onMounted(() => window.addEventListener('popstate', syncPath));
onUnmounted(() => window.removeEventListener('popstate', syncPath));
</script>
