// Theme utility functions for dynamic color management

/**
 * Available themes for the application
 */
export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
  HIGH_CONTRAST: 'high-contrast'
};

/**
 * Apply a theme to the document
 * @param {string} theme - Theme name from THEMES constant
 */
export function applyTheme(theme) {
  const root = document.documentElement;
  
  // Remove existing theme classes
  Object.values(THEMES).forEach(t => {
    root.removeAttribute(`data-theme`);
  });
  
  // Apply new theme
  if (theme !== THEMES.LIGHT) {
    root.setAttribute('data-theme', theme);
  }
  
  // Store theme preference
  localStorage.setItem('preferred-theme', theme);
}

/**
 * Get the current theme from localStorage or system preference
 * @returns {string} Current theme
 */
export function getCurrentTheme() {
  // Check localStorage first
  const stored = localStorage.getItem('preferred-theme');
  if (stored && Object.values(THEMES).includes(stored)) {
    return stored;
  }
  
  // Check system preference
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return THEMES.DARK;
  }
  
  // Default to light theme
  return THEMES.LIGHT;
}

/**
 * Initialize theme on app startup
 */
export function initializeTheme() {
  const theme = getCurrentTheme();
  applyTheme(theme);
  
  // Listen for system theme changes
  if (window.matchMedia) {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addListener((e) => {
      // Only apply system theme if user hasn't manually selected one
      if (!localStorage.getItem('preferred-theme')) {
        applyTheme(e.matches ? THEMES.DARK : THEMES.LIGHT);
      }
    });
  }
}

/**
 * Toggle between light and dark theme
 */
export function toggleTheme() {
  const current = getCurrentTheme();
  const newTheme = current === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT;
  applyTheme(newTheme);
  return newTheme;
}

/**
 * Get CSS variable value
 * @param {string} variableName - CSS variable name (without --)
 * @returns {string} CSS variable value
 */
export function getCSSVariable(variableName) {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(`--${variableName}`)
    .trim();
}

/**
 * Set CSS variable value
 * @param {string} variableName - CSS variable name (without --)
 * @param {string} value - New value for the variable
 */
export function setCSSVariable(variableName, value) {
  document.documentElement.style.setProperty(`--${variableName}`, value);
}

/**
 * Create a custom color palette
 * @param {Object} colors - Object with color variable names and values
 */
export function createCustomPalette(colors) {
  Object.entries(colors).forEach(([key, value]) => {
    setCSSVariable(key, value);
  });
}

/**
 * Reset all custom color variables to default
 */
export function resetToDefaultColors() {
  // Remove any custom properties that might have been set
  const style = document.documentElement.style;
  const properties = Array.from(style).filter(prop => prop.startsWith('--color-'));
  
  properties.forEach(prop => {
    style.removeProperty(prop);
  });
}

/**
 * Export current theme colors as an object
 * @returns {Object} Current color values
 */
export function exportCurrentColors() {
  const colors = {};
  const computedStyles = getComputedStyle(document.documentElement);
  
  // Get all CSS custom properties that start with --color-
  const properties = Array.from(document.styleSheets)
    .flatMap(sheet => {
      try {
        return Array.from(sheet.cssRules);
      } catch (e) {
        return [];
      }
    })
    .filter(rule => rule.type === CSSRule.STYLE_RULE)
    .flatMap(rule => Array.from(rule.style))
    .filter(prop => prop.startsWith('--color-'));
  
  properties.forEach(prop => {
    colors[prop] = computedStyles.getPropertyValue(prop).trim();
  });
  
  return colors;
}
