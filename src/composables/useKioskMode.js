import { ref, onMounted, computed } from 'vue'

export function useKioskMode() {
  const isKioskMode = ref(false)
  const screenSize = ref({ width: 0, height: 0 })
  const baseScreenSize = { width: 1080, height: 1920 } // Standard kiosk portrait resolution
  
  const detectKioskMode = () => {
    const width = window.innerWidth
    const height = window.innerHeight
    
    screenSize.value = { width, height }
    
    // More inclusive kiosk mode detection
    // Consider it kiosk mode if:
    // 1. Large screens (>= 1024px width) in portrait mode
    // 2. Very large landscape screens that should be rotated
    // 3. Specific kiosk resolutions
    isKioskMode.value = (
      (width >= 1024 && height > width) || // Large portrait screens
      (width >= 1920 && height >= 1080) || // Large landscape that should be rotated
      (width >= 1080 && height >= 1920) || // Standard kiosk portrait
      (width >= 768 && height >= 1024)     // Tablet portrait
    )
    
    return isKioskMode.value
  }
  
  // Calculate scale factor based on screen size - works for both kiosk and regular screens
  const scaleFactor = computed(() => {
    // Always calculate scale factor, but use different base for non-kiosk
    const baseWidth = isKioskMode.value ? baseScreenSize.width : 1200
    const baseHeight = isKioskMode.value ? baseScreenSize.height : 800
    
    const widthScale = screenSize.value.width / baseWidth
    const heightScale = screenSize.value.height / baseHeight
    
    // Use the smaller scale to maintain aspect ratio
    const scale = Math.min(widthScale, heightScale)
    
    // Clamp scaling for usability
    return Math.max(0.6, Math.min(3, scale))
  })
  
  // Calculate responsive font scale
  const fontScale = computed(() => {
    const scale = scaleFactor.value
    // More generous font scaling for regular screens
    return isKioskMode.value 
      ? Math.max(0.8, Math.min(2, scale))
      : Math.max(0.9, Math.min(1.5, scale))
  })
  
  // Calculate responsive spacing scale
  const spacingScale = computed(() => {
    const scale = scaleFactor.value
    // More conservative spacing scaling for regular screens
    return isKioskMode.value 
      ? Math.max(0.7, Math.min(1.8, scale))
      : Math.max(0.8, Math.min(1.3, scale))
  })
  
  // Get screen category for conditional styling
  const screenCategory = computed(() => {
    const width = screenSize.value.width
    const height = screenSize.value.height
    
    if (isKioskMode.value) {
      if (width >= 1536 && height >= 2048) return 'extra-large' // 4K portrait
      if (width >= 1200 && height >= 1920) return 'large'       // Large tablet/kiosk
      if (width >= 1080 && height >= 1920) return 'standard'    // Standard kiosk
      if (width >= 768 && height >= 1024) return 'medium'       // Tablet portrait
      return 'small'
    } else {
      // Regular screen categories
      if (width >= 1920) return 'extra-large'
      if (width >= 1440) return 'large'
      if (width >= 1024) return 'standard'
      if (width >= 768) return 'medium'
      return 'small'
    }
  })
  
  const forcePortraitMode = () => {
    // Only force portrait mode for kiosk screens in landscape
    if (isKioskMode.value && window.innerWidth > window.innerHeight && window.innerWidth >= 1920) {
      document.body.classList.add('force-portrait')
    } else {
      document.body.classList.remove('force-portrait')
    }
  }
  
  // Apply dynamic CSS variables for scaling
  const applyScaling = () => {
    if (typeof document !== 'undefined') {
      const root = document.documentElement
      root.style.setProperty('--kiosk-scale-factor', scaleFactor.value.toString())
      root.style.setProperty('--kiosk-font-scale', fontScale.value.toString())
      root.style.setProperty('--kiosk-spacing-scale', spacingScale.value.toString())
      root.style.setProperty('--kiosk-screen-width', `${screenSize.value.width}px`)
      root.style.setProperty('--kiosk-screen-height', `${screenSize.value.height}px`)
      root.style.setProperty('--is-kiosk-mode', isKioskMode.value ? '1' : '0')
    }
  }
  
  onMounted(() => {
    detectKioskMode()
    forcePortraitMode()
    applyScaling()
    
    window.addEventListener('resize', () => {
      detectKioskMode()
      forcePortraitMode()
      applyScaling()
    })
    
    window.addEventListener('orientationchange', () => {
      setTimeout(() => {
        detectKioskMode()
        forcePortraitMode()
        applyScaling()
      }, 100)
    })
  })
  
  return {
    isKioskMode,
    screenSize,
    scaleFactor,
    fontScale,
    spacingScale,
    screenCategory,
    detectKioskMode,
    forcePortraitMode
  }
}