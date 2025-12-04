<template>
  <div class="theme-selector">
    <button
      v-for="theme in themes"
      :key="theme.value"
      :class="['theme-btn', { active: currentTheme === theme.value }]"
      @click="selectTheme(theme.value)"
      :title="`Switch to ${theme.label} theme`"
    >
      <span class="theme-icon">{{ theme.icon }}</span>
      <span class="theme-label">{{ theme.label }}</span>
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { THEMES, applyTheme, getCurrentTheme } from '@/utils/theme.js'

const currentTheme = ref(THEMES.LIGHT)

const themes = [
  {
    value: THEMES.LIGHT,
    label: 'Light',
    icon: '☀️'
  },
  {
    value: THEMES.DARK,
    label: 'Dark',
    icon: '🌙'
  },
  {
    value: THEMES.HIGH_CONTRAST,
    label: 'High Contrast',
    icon: '🔍'
  }
]

const selectTheme = (theme) => {
  currentTheme.value = theme
  applyTheme(theme)
}

onMounted(() => {
  currentTheme.value = getCurrentTheme()
})
</script>

<style scoped>
.theme-selector {
  display: flex;
  gap: 0.5rem;
  padding: 1rem;
  background: var(--color-bg-card);
  border-radius: 8px;
  border: 1px solid var(--color-border-light);
  box-shadow: 0 2px 4px var(--color-shadow-light);
}

.theme-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  padding: 0.75rem;
  border: 1px solid var(--color-border-light);
  border-radius: 6px;
  background: var(--color-bg-card);
  color: var(--color-text-primary);
  cursor: pointer;
  transition: all 0.2s ease;
  min-width: 80px;
}

.theme-btn:hover {
  border-color: var(--color-primary);
  background: var(--color-primary-hover);
}

.theme-btn.active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-text-white);
}

.theme-icon {
  font-size: 1.25rem;
}

.theme-label {
  font-size: 0.75rem;
  font-weight: 500;
}

/* Responsive design */
@media (max-width: 768px) {
  .theme-selector {
    justify-content: center;
  }
  
  .theme-btn {
    min-width: 60px;
    padding: 0.5rem;
  }
  
  .theme-label {
    font-size: 0.625rem;
  }
}
</style>
