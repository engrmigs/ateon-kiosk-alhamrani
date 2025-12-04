<template>
  <h1 class="page-header">
    <slot />
  </h1>
</template>

<script>
export default {
  name: 'PageHeader'
}
</script>

<style scoped>
.page-header {
  font-size: calc(4.5rem * var(--kiosk-font-scale, 1));
  font-weight: bold;
  line-height: 1.2;
  margin-bottom: calc(0.5rem * var(--kiosk-spacing-scale, 1));
  color: #333;
  text-align: center;
}

/* Kiosk Mode Adjustments */
.kiosk-mode .page-header {
  font-size: calc(4.5rem * var(--kiosk-font-scale, 1));
  margin-bottom: calc(1rem * var(--kiosk-spacing-scale, 1));
}

/* Screen Size Specific Adjustments */
.screen-small .page-header {
  font-size: calc(3rem * var(--kiosk-font-scale, 1)); /* Proportional to 4.5rem */
}

.screen-medium .page-header {
  font-size: calc(4rem * var(--kiosk-font-scale, 1)); /* Proportional to 4.5rem */
}

.screen-large .page-header,
.screen-extra-large .page-header {
  font-size: calc(4.5rem * var(--kiosk-font-scale, 1)); /* Target size for large screens */
}

/* Mobile Responsive */
@media screen and (max-width: 599px) {
  .page-header {
    font-size: calc(2.5rem * var(--kiosk-font-scale, 1)); /* Smaller for mobile */
  }
}

/* Tablet Responsive */
@media screen and (min-width: 600px) and (max-width: 1079px) {
  .page-header {
    font-size: calc(3.5rem * var(--kiosk-font-scale, 1)); /* Optimized for tablets */
  }
}

/* Desktop Responsive */
@media screen and (min-width: 1080px) {
  .page-header {
    font-size: calc(4.5rem * var(--kiosk-font-scale, 1)); /* Full size for desktop */
  }
}
</style>
