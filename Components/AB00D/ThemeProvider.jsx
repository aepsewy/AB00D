import React from 'react';

export const ThemeContext = React.createContext();

export function useTheme() {
  return React.useContext(ThemeContext);
}

const hexToRgba = (hex, alpha) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

export function applyCustomColors(preferences) {
  const root = document.documentElement;
  
  const primaryColor = preferences.primaryColor || '#00ffff';
  const secondaryColor = preferences.secondaryColor || '#0ff';
  const textColor = preferences.textColor || '#ffffff';
  
  // Solid colors
  root.style.setProperty('--color-primary', primaryColor);
  root.style.setProperty('--color-secondary', secondaryColor);
  root.style.setProperty('--color-text', textColor);
  root.style.setProperty('--color-text-secondary', adjustColor(textColor, -30));
  root.style.setProperty('--color-surface', 'rgba(26, 35, 50, 0.8)');
  root.style.setProperty('--color-surface-light', adjustColor(primaryColor, -80) + '33');
  root.style.setProperty('--color-border', adjustColor(primaryColor, -50) + '4d');
  
  // Animated background
  const bgElement = document.querySelector('.animated-bg');
  if (bgElement) {
    if (preferences.animatedBackground) {
      bgElement.classList.add('animate');
    } else {
      bgElement.classList.remove('animate');
    }
  }
  
  // Text gradient
  if (preferences.useTextGradient) {
      const opacity = (preferences.textGradientOpacity || 100) / 100;
      const startColor = hexToRgba(preferences.textGradientStart || '#00ffff', opacity);
      const endColor = hexToRgba(preferences.textGradientEnd || '#0ff', opacity);
      const direction = preferences.textGradientDirection || 'to right';
      root.style.setProperty('--text-gradient', `linear-gradient(${direction}, ${startColor}, ${endColor})`);
      root.style.setProperty('--use-text-gradient', '1');
  } else {
      root.style.setProperty('--use-text-gradient', '0');
  }
  
  // Background gradient
  if (preferences.useBackgroundGradient !== false) {
      const opacity = (preferences.backgroundGradientOpacity || 100) / 100;
      const startColor = hexToRgba(preferences.backgroundGradientStart || '#0f1724', opacity);
      const middleColor = hexToRgba(preferences.backgroundGradientMiddle || '#1a2332', opacity);
      const endColor = hexToRgba(preferences.backgroundGradientEnd || '#0f1724', opacity);
      const direction = preferences.backgroundGradientDirection || 'to bottom right';
      
      if (direction === 'radial') {
          root.style.setProperty('--background-gradient', `radial-gradient(circle at center, ${startColor}, ${middleColor}, ${endColor})`);
      } else {
          root.style.setProperty('--background-gradient', `linear-gradient(${direction}, ${startColor}, ${middleColor}, ${endColor})`);
      }
      root.style.setProperty('--use-background-gradient', '1');
  } else {
      root.style.setProperty('--color-background', primaryColor);
      root.style.setProperty('--use-background-gradient', '0');
  }
}

function adjustColor(color, percent) {
  const num = parseInt(color.replace('#', ''), 16);
  const amt = Math.round(2.55 * percent);
  const R = Math.max(0, Math.min(255, (num >> 16) + amt));
  const G = Math.max(0, Math.min(255, (num >> 8 & 0x00FF) + amt));
  const B = Math.max(0, Math.min(255, (num & 0x0000FF) + amt));
  return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
}