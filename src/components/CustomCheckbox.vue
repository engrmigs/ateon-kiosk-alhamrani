<template>
  <div
    class="custom-checkbox"
    :class="{ checked: isChecked, disabled: props.disabled }"
    @click="toggle"
  >
    <img
      v-if="isChecked"
      :src="activeCheckboxIcon"
      alt="Selected"
      class="checkbox-icon"
    />
    <img
      v-else
      :src="inactiveCheckboxIcon"
      alt="Not selected"
      class="checkbox-icon"
    />

    <!-- Optional label slot -->
    <div v-if="$slots.default" class="checkbox-label">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useKioskMode } from "@/composables/useKioskMode";
import activeCheckboxIcon from "@/assets/icons/active-checkbox.png";
import inactiveCheckboxIcon from "@/assets/icons/inactive-checkbox.png";

// Props
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  size: {
    type: String,
    default: "medium", // small, medium, large
    validator: (value) => ["small", "medium", "large"].includes(value),
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});

// Emits
const emit = defineEmits(["update:modelValue", "change"]);

// Composables
const { scaleFactor } = useKioskMode();

// Computed
const isChecked = computed(() => props.modelValue);

// Methods
const toggle = () => {
  if (props.disabled) return;

  const newValue = !props.modelValue;
  emit("update:modelValue", newValue);
  emit("change", newValue);
};
</script>

<style scoped lang="scss">
.custom-checkbox {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  user-select: none;
  transition: all 0.2s ease;

  &.disabled {
    cursor: not-allowed;
    opacity: 0.6;
    filter: grayscale(1) brightness(1.2);
    pointer-events: none;
  }

  .checkbox-icon {
    width: calc(55px * var(--kiosk-scale-factor, 1));
    height: calc(55px * var(--kiosk-scale-factor, 1));
    transition: all 0.2s ease;
    border-radius: calc(8px * var(--kiosk-scale-factor, 1));

    // Size variants
    .custom-checkbox.size-small & {
      width: calc(45px * var(--kiosk-scale-factor, 1));
      height: calc(45px * var(--kiosk-scale-factor, 1));
    }

    .custom-checkbox.size-large & {
      width: calc(65px * var(--kiosk-scale-factor, 1));
      height: calc(65px * var(--kiosk-scale-factor, 1));
    }
  }

  .checkbox-label {
    margin-left: calc(12px * var(--kiosk-spacing-scale, 1));
    font-size: calc(1rem * var(--kiosk-font-scale, 1));
    color: #333;
    line-height: 1.4;
  }

  // Hover effect
  &:hover:not(.disabled) {
    .checkbox-icon {
      transform: scale(1.05);
    }
  }

  // Active/pressed effect
  &:active:not(.disabled) {
    .checkbox-icon {
      transform: scale(0.95);
    }
  }
}

// Kiosk mode adjustments
.kiosk-mode .custom-checkbox {
  .checkbox-icon {
    width: calc(65px * var(--kiosk-scale-factor, 1));
    height: calc(65px * var(--kiosk-scale-factor, 1));

    // Size variants for kiosk mode
    .custom-checkbox.size-small & {
      width: calc(55px * var(--kiosk-scale-factor, 1));
      height: calc(55px * var(--kiosk-scale-factor, 1));
    }

    .custom-checkbox.size-large & {
      width: calc(75px * var(--kiosk-scale-factor, 1));
      height: calc(75px * var(--kiosk-scale-factor, 1));
    }
  }

  .checkbox-label {
    margin-left: calc(16px * var(--kiosk-spacing-scale, 1));
    font-size: calc(1.2rem * var(--kiosk-font-scale, 1));
  }
}

.custom-checkbox.disabled .checkbox-icon {
  filter: grayscale(1) brightness(1.2);
  opacity: 0.7;
}
// Mobile responsive adjustments
@media screen and (max-width: 768px) {
  .custom-checkbox {
    .checkbox-icon {
      width: calc(50px * var(--kiosk-scale-factor, 1));
      height: calc(50px * var(--kiosk-scale-factor, 1));
    }

    .checkbox-label {
      margin-left: calc(10px * var(--kiosk-spacing-scale, 1));
      font-size: calc(0.9rem * var(--kiosk-font-scale, 1));
    }
  }
}
</style>
