<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'

const QUIZ_KEY = 'graphics-notes-quiz-mode'
const enabled = ref(false)

// Persist across reloads so the user's preference sticks during a study session.
onMounted(() => {
  enabled.value = localStorage.getItem(QUIZ_KEY) === 'true'
  applyClass()
})

watch(enabled, () => {
  localStorage.setItem(QUIZ_KEY, String(enabled.value))
  applyClass()
})

function applyClass() {
  if (typeof document === 'undefined') return
  document.documentElement.classList.toggle('quiz-mode', enabled.value)
}
</script>

<template>
  <label class="quiz-toggle" :title="enabled ? 'Quiz mode ON — answers hidden' : 'Quiz mode OFF — answers visible'">
    <input type="checkbox" v-model="enabled" />
    <span class="quiz-toggle-label">Quiz</span>
  </label>
</template>

<style scoped>
.quiz-toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  margin-right: 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  font-size: 13px;
  cursor: pointer;
  user-select: none;
  background: var(--vp-c-bg-soft);
  transition: background-color 0.15s, border-color 0.15s;
}
.quiz-toggle:hover {
  background: var(--vp-c-bg-mute);
  border-color: var(--vp-c-brand-1);
}
.quiz-toggle input {
  cursor: pointer;
  accent-color: var(--vp-c-brand-1);
}
.quiz-toggle-label {
  font-weight: 500;
  color: var(--vp-c-text-1);
}
</style>
