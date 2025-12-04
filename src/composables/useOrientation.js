import { ref, onMounted, onUnmounted } from 'vue';
import { ScreenOrientation } from '@capacitor/screen-orientation';
import { Capacitor } from '@capacitor/core';

/**
 * Composable for managing screen orientation
 * Forces portrait mode on mobile devices and provides orientation state
 */
export function useOrientation() {
  const isLandscape = ref(false);
  const isNativeMobile = Capacitor.isNativePlatform();

  // Check if device is in landscape mode
  const checkOrientation = () => {
    if (typeof window !== 'undefined') {
      isLandscape.value = window.innerWidth > window.innerHeight;
    }
  };

  // Lock orientation to portrait
  const lockToPortrait = async () => {
    try {
      if (isNativeMobile) {
        // For native mobile apps (iOS/Android)
        await ScreenOrientation.lock({ orientation: 'portrait' });
        console.log('✅ Screen orientation locked to portrait');
      } else {
        // For web, we can only suggest or show warning
        console.log('ℹ️ Running on web - orientation lock uses CSS');
      }
    } catch (error) {
      console.warn('⚠️ Could not lock screen orientation:', error);
    }
  };

  // Unlock orientation
  const unlockOrientation = async () => {
    try {
      if (isNativeMobile) {
        await ScreenOrientation.unlock();
        console.log('✅ Screen orientation unlocked');
      }
    } catch (error) {
      console.warn('⚠️ Could not unlock screen orientation:', error);
    }
  };

  // Get current orientation
  const getCurrentOrientation = async () => {
    try {
      if (isNativeMobile) {
        const orientation = await ScreenOrientation.orientation();
        return orientation.type;
      } else {
        return window.innerWidth > window.innerHeight ? 'landscape' : 'portrait';
      }
    } catch (error) {
      console.warn('⚠️ Could not get orientation:', error);
      return 'unknown';
    }
  };

  // Handle orientation change
  const handleOrientationChange = () => {
    checkOrientation();
    
    // On tablets/phones in landscape, remind to lock
    if (isLandscape.value && window.innerWidth < 1080) {
      lockToPortrait();
    }
  };

  // Setup listeners
  onMounted(() => {
    checkOrientation();
    lockToPortrait();

    // Listen for orientation changes
    window.addEventListener('orientationchange', handleOrientationChange);
    window.addEventListener('resize', handleOrientationChange);

    // Native orientation change listener
    if (isNativeMobile) {
      ScreenOrientation.addListener('screenOrientationChange', (orientation) => {
        console.log('Orientation changed:', orientation.type);
        checkOrientation();
      });
    }
  });

  // Cleanup listeners
  onUnmounted(() => {
    window.removeEventListener('orientationchange', handleOrientationChange);
    window.removeEventListener('resize', handleOrientationChange);

    if (isNativeMobile) {
      ScreenOrientation.removeAllListeners();
    }
  });

  return {
    isLandscape,
    isNativeMobile,
    lockToPortrait,
    unlockOrientation,
    getCurrentOrientation,
  };
}
