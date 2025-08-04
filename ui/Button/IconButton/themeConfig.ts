import type { Themes } from './types';

export const themes: Themes = {
  dark: {
    normal: {
      backgroundGradient: ['#2C2F36', '#191B1F'],
      borderGradient: ['rgba(255,255,255,0.08)', 'rgba(255,255,255,0.03)', 'rgba(0,0,0,0.15)'],
      subtleOuter: ['#2C2F36', '#191B1F'],
      subtleInner: ['rgba(255,255,255,0.02)', 'rgba(255,255,255,0.009)', 'rgba(0,0,0,0.05)'],
      subtleBorder: 'rgba(255, 255, 255, 0.1)',
      boxShadow: [
        '0px 0px 30px rgba(0,0,0,0.25)',
        '1px 1px 8px rgba(255,255,255,0.1)',
        '-2px -2px 6px rgba(255,255,255,0.09)',
      ],
    },
    pressed: {
      backgroundGradient: ['#191B1F', '#2C2F36'],
      boxShadow: [
        'inset 4px 4px 8px rgba(0,0,0,0.6)',
        'inset -2px -2px 4px rgba(255,255,255,0.1)',
      ],
    },
  },
  light: {
    normal: {
      backgroundGradient: ['#F1F2F4', '#d2d4d9'],
      borderGradient: ['rgba(255,255,255,0.2)', 'rgba(0,0,0,0.05)', 'rgba(0,0,0,0.12)'],
      subtleOuter: ['#e3e5e8', '#ffffff'],
      subtleInner: ['rgba(255,255,255,0.1)', 'rgba(0,0,0,0.1)', 'rgba(0,0,0,0.05)'],
      subtleBorder: 'rgba(0, 0, 0, 0.06)',
      boxShadow: ['4px 4px 10px rgba(0,0,0,0.1)', '-3px -3px 6px rgba(255,255,255,0.8)'],
    },
    pressed: {
      backgroundGradient: ['#D1D5DB', '#F3F4F6'],
      boxShadow: [
        'inset 3px 3px 6px rgba(0,0,0,0.2)',
        'inset -2px -2px 4px rgba(255,255,255,0.8)',
      ],
    },
  },
}; 