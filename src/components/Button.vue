<template>
  <button
    :class="[
      'ateon-btn',
      type ? `ateon-btn--${type}` : '',
      {
        'is-loading': loading,
        'is-disabled': disabled,
        'ateon-btn--block': block,
      },
    ]"
    :disabled="disabled || loading"
    @click="$emit('click', $event)"
  >
    <span v-if="loading" class="ateon-btn__spinner"></span>
    <slot v-else />
  </button>
</template>

<script setup>
defineProps({
  type: { type: String, default: "primary" }, // 'primary' | 'secondary'
  loading: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  block: { type: Boolean, default: false },
});
defineEmits(["click"]);
</script>

<style scoped>
.ateon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 1rem;
  border-radius: 16px;
  padding: 1rem;
  border: none;
  cursor: pointer;
  transition:
    background 0.2s,
    color 0.2s,
    box-shadow 0.2s;
  box-shadow: 0 2px 8px #4251d222;
  background: var(--color-primary, #4251d2);
  color: #fff;
}

.ateon-btn--secondary {
  background: #fff;
  color: var(--color-primary, #4251d2);
  border: 2px solid var(--color-primary, #4251d2);
  box-shadow: none;
}

.ateon-btn.is-disabled,
.ateon-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.ateon-btn.is-loading {
  pointer-events: none;
}

.ateon-btn--block {
  width: 100%;
}
.ateon-btn__spinner {
  width: 1em;
  height: 1em;
  border: 2px solid #fff;
  border-top: 2px solid var(--color-primary, #4251d2);
  border-radius: 50%;
  margin-right: 0.5em;
  animation: ateon-spin 0.8s linear infinite;
  display: inline-block;
  vertical-align: middle;
}
@keyframes ateon-spin {
  100% {
    transform: rotate(360deg);
  }
}

.van-button--primary {
  background-color: #4251d2;
}
.van-button--default {
  border: 2px solid #4251d2;
  color: #4251d2;
}

/* Tablet */
@media screen and (min-width: 600px) and (max-width: 1079px) {
  .ateon-btn {
    font-size: 1.2rem;
    border-radius: 12px;
    padding: 1.2rem 2rem;
  }
}

/* Desktop */
@media screen and (min-width: 1080px) {
  .ateon-btn {
    font-size: 2rem;
    border-radius: 16px;
    padding: 1.3rem 2.5rem;
  }
  .ateon-btn__spinner {
    width: 1.2em;
    height: 1.2em;
  }
}
</style>
