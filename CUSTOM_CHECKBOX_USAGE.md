# CustomCheckbox Component

A reusable checkbox component with custom icons and responsive design for the Ateon Kiosk application.

## Features

- ✅ Custom checkbox icons (active/inactive states)
- ✅ Responsive scaling with kiosk mode support
- ✅ Three size variants (small, medium, large)
- ✅ Vue 3 Composition API with v-model support
- ✅ Optional label slot
- ✅ Hover and active state animations
- ✅ Disabled state support

## Usage

### Basic Usage

```vue
<template>
  <CustomCheckbox v-model="isChecked" />
</template>

<script setup>
import { ref } from 'vue'
import CustomCheckbox from '@/components/CustomCheckbox.vue'

const isChecked = ref(false)
</script>
```

### With Label

```vue
<template>
  <CustomCheckbox v-model="isChecked">
    Accept Terms and Conditions
  </CustomCheckbox>
</template>
```

### Size Variants

```vue
<template>
  <div>
    <CustomCheckbox v-model="small" size="small">Small</CustomCheckbox>
    <CustomCheckbox v-model="medium" size="medium">Medium</CustomCheckbox>
    <CustomCheckbox v-model="large" size="large">Large</CustomCheckbox>
  </div>
</template>
```

### Disabled State

```vue
<template>
  <CustomCheckbox v-model="isChecked" disabled>
    Disabled Checkbox
  </CustomCheckbox>
</template>
```

### Event Handling

```vue
<template>
  <CustomCheckbox 
    v-model="isChecked" 
    @change="handleChange"
  >
    Custom Event Handler
  </CustomCheckbox>
</template>

<script setup>
import { ref } from 'vue'
import CustomCheckbox from '@/components/CustomCheckbox.vue'

const isChecked = ref(false)

const handleChange = (value) => {
  console.log('Checkbox changed:', value)
}
</script>
```

### Advanced Usage (Product Variants)

```vue
<template>
  <div class="variant-options">
    <div 
      v-for="variant in variants"
      :key="variant.id"
      class="variant-option"
      @click="selectVariant(variant.id)"
    >
      <CustomCheckbox 
        :model-value="selectedVariant === variant.id"
        size="large"
        @update:model-value="() => selectVariant(variant.id)"
      />
      <div class="variant-info">
        <span class="variant-name">{{ variant.name }}</span>
        <span class="variant-price">+ {{ variant.price.toFixed(2) }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import CustomCheckbox from '@/components/CustomCheckbox.vue'

const selectedVariant = ref('small')
const variants = ref([
  { id: 'small', name: 'Small', price: 0.0 },
  { id: 'medium', name: 'Medium', price: 2.0 },
  { id: 'large', name: 'Large', price: 4.0 }
])

const selectVariant = (variantId) => {
  selectedVariant.value = variantId
}
</script>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `Boolean` | `false` | The checked state of the checkbox |
| `size` | `String` | `'medium'` | Size variant: `'small'`, `'medium'`, or `'large'` |
| `disabled` | `Boolean` | `false` | Whether the checkbox is disabled |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `Boolean` | Emitted when the checked state changes |
| `change` | `Boolean` | Emitted when the checked state changes (alias for update:modelValue) |

## Slots

| Slot | Description |
|------|-------------|
| `default` | Optional label content displayed next to the checkbox |

## Styling

The component is fully responsive and includes:

- **Kiosk Mode**: Larger sizes for touch-friendly interaction
- **Mobile Responsive**: Optimized for smaller screens
- **Hover Effects**: Scale animations on hover
- **Active States**: Press feedback animations
- **Custom Icons**: Uses project-specific checkbox icons from `/src/assets/icons/`

## Icon Assets

The component uses these icon files:
- `src/assets/icons/active-checkbox.png` - Checked state icon
- `src/assets/icons/inactive-checkbox.png` - Unchecked state icon

## CSS Custom Properties

The component respects the following CSS custom properties:
- `--kiosk-scale-factor` - Overall scaling factor
- `--kiosk-font-scale` - Font scaling factor  
- `--kiosk-spacing-scale` - Spacing scaling factor

## Integration Notes

- **Vue 3 Compatible**: Uses Composition API
- **TypeScript Ready**: Fully typed props and events
- **Vant UI Compatible**: Can be used alongside other Vant components
- **Build Optimized**: ES6 imports for optimal bundling

## Migration from Manual Implementation

If you're replacing manual checkbox implementations:

### Before (Manual)
```vue
<div class="variant-checkbox">
  <img 
    v-if="isSelected" 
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
</div>
```

### After (CustomCheckbox)
```vue
<CustomCheckbox 
  :model-value="isSelected"
  size="large"
  @update:model-value="handleSelection"
/>
```

The CustomCheckbox component provides better:
- Code reusability
- Consistent behavior
- Accessibility features
- Maintenance efficiency
