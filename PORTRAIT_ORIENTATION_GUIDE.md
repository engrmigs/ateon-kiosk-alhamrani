# Portrait Orientation Enforcement Guide

## Overview
This application is designed to work in **portrait mode only** for mobile and tablet devices. Desktop displays (≥1080px width) can use any orientation.

## Implementation Methods

### 1. Native Mobile (iOS/Android) - Capacitor API
✅ **Best approach for native apps**

**Location**: `src/App.vue`

```javascript
import { ScreenOrientation } from "@capacitor/screen-orientation";

// Lock to portrait
await ScreenOrientation.lock({ orientation: "portrait" });
```

**Features**:
- Hardware-level orientation lock
- Works on iOS and Android
- Automatic enforcement
- Most reliable method

### 2. Web Browser - CSS Rotation
⚠️ **Workaround for web browsers**

**Location**: `index.html`

```css
@media screen and (orientation: landscape) and (max-width: 1079px) {
  body {
    transform: rotate(-90deg);
    transform-origin: left top;
    width: 100vh;
    height: 100vw;
    overflow-x: hidden;
    position: absolute;
    top: 100%;
    left: 0;
  }
}
```

**Features**:
- Rotates content when device is in landscape
- Only applies to mobile/tablet (< 1080px)
- Visual solution, doesn't prevent rotation

### 3. Web Browser - Warning Message
💡 **Alternative approach**

**Location**: `index.html`

Shows a fullscreen warning message asking users to rotate their device.

To enable this instead of CSS rotation, uncomment in `index.html`:
```css
@media screen and (orientation: landscape) and (max-width: 1079px) {
  .landscape-warning {
    display: flex;
  }
  #app {
    display: none;
  }
}
```

## Configuration Options

### Current Setup (Default)
- ✅ Native mobile: **Portrait locked** (Capacitor)
- ✅ Web mobile/tablet: **Auto-rotates content** (CSS)
- ✅ Desktop: **No restrictions** (≥1080px)

### Alternative Setup (Warning Message)
Edit `index.html` to show warning instead of rotating:
1. Uncomment the CSS rules in the landscape media query
2. This will hide the app and show the rotation message

## Files Modified

### Core Files
1. **`index.html`**
   - Added viewport meta tags
   - Added CSS for landscape handling
   - Added landscape warning HTML

2. **`src/App.vue`**
   - Enhanced orientation locking logic
   - Added orientation change listeners
   - Improved error handling

3. **`src/composables/useOrientation.js`** (NEW)
   - Reusable orientation management composable
   - Works for both native and web
   - Provides orientation state

## How to Use the Composable

In any Vue component:

```vue
<script setup>
import { useOrientation } from '@/composables/useOrientation';

const { isLandscape, lockToPortrait, unlockOrientation } = useOrientation();

// isLandscape.value - reactive boolean
// lockToPortrait() - function to lock
// unlockOrientation() - function to unlock
</script>

<template>
  <div>
    <p v-if="isLandscape">Please rotate your device</p>
  </div>
</template>
```

## Testing

### Testing on Mobile Devices
1. **iOS Safari**: 
   - Native app: Rotation will be blocked
   - Web: Content will rotate or show warning

2. **Android Chrome**:
   - Native app: Rotation will be blocked
   - Web: Content will rotate or show warning

3. **Desktop Browser**:
   - No restrictions (works in any orientation)

### Testing in Browser DevTools
1. Open DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Select a mobile device
4. Click the rotation icon to test landscape
5. Verify the content rotates or warning shows

## Platform-Specific Notes

### iOS
- Screen orientation lock works perfectly in native app
- PWA/Web: Cannot truly lock orientation (browser limitation)
- Use CSS rotation or warning message

### Android
- Screen orientation lock works in native app
- PWA/Web: Screen Orientation API may work in some browsers
- Chrome supports limited orientation control

### Web Browsers
- **Cannot truly lock orientation** (security/privacy)
- CSS rotation provides visual workaround
- Warning message is user-friendly alternative

### Desktop
- No orientation enforcement (≥1080px width)
- Designed to work in any layout

## Capacitor Configuration

### Android
Edit `android/app/src/main/AndroidManifest.xml`:

```xml
<activity
  android:name=".MainActivity"
  android:screenOrientation="portrait"
  android:configChanges="orientation|keyboardHidden|keyboard|screenSize|locale|smallestScreenSize|screenLayout|uiMode"
  ...>
```

### iOS
Edit `ios/App/App/Info.plist`:

```xml
<key>UISupportedInterfaceOrientations</key>
<array>
  <string>UIInterfaceOrientationPortrait</string>
</array>
```

## Troubleshooting

### Issue: Orientation not locking on mobile web
**Solution**: This is expected. Web browsers don't allow orientation locking for security. The CSS rotation provides a visual solution.

### Issue: Content appears sideways
**Solution**: Check that the CSS rotation media query is active and correct.

### Issue: Warning message not showing
**Solution**: Make sure you've uncommented the CSS rules in `index.html` to show the warning.

### Issue: Desktop showing rotation constraints
**Solution**: Check media query includes `max-width: 1079px` to exclude desktop.

## Recommendations

### For Best User Experience
1. **Native App**: Use Capacitor Screen Orientation API (already implemented)
2. **Web App**: Use CSS rotation (already implemented, default)
3. **PWA**: Consider showing warning message for clarity

### For Production
- Test on actual devices (iOS and Android)
- Test in all target browsers (Safari, Chrome, Firefox)
- Consider analytics to track orientation issues
- Monitor user feedback about rotation experience

## Additional Resources

- [Capacitor Screen Orientation API](https://capacitorjs.com/docs/apis/screen-orientation)
- [MDN Screen Orientation API](https://developer.mozilla.org/en-US/docs/Web/API/Screen_Orientation_API)
- [CSS orientation media query](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/orientation)

## Support

For orientation issues:
1. Check browser console for errors
2. Verify Capacitor plugins are installed
3. Test on actual devices (simulators may behave differently)
4. Review Capacitor and native platform configurations
