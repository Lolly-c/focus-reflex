/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './components/**/*.{js,jsx,ts,tsx}',
    './ui/**/*.{js,jsx,ts,tsx}',
    './app/**/*.{js,jsx,ts,tsx}',
    './screens/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#E6F7FF',
          100: '#CCEFFF',
          200: '#99DFFF',
          300: '#66CFFF',
          400: '#33BFFF',
          500: '#2FB8FF',
          600: '#2693CC',
          700: '#1C6E99',
          800: '#134A66',
          900: '#092533',
        },

        accent: {
          50: '#F0FDF9',
          100: '#E1FBF3',
          200: '#C3F7E7',
          300: '#A5F3DB',
          400: '#87EFCF',
          500: '#9EECD9',
          600: '#7EBCAD',
          700: '#5E8B82',
          800: '#3F5A56',
          900: '#1F292B',
        },

        light: {
          white: '#FFFFFF',
          background: '#E9EAF0',
          surface: '#F4F5F8',
          card: '#D9DAE3',
          gray: {
            50: '#F8F9FA',
            100: '#F1F2F4',
            200: '#E4E6EB',
            300: '#D1D5DB',
            400: '#A3A8B3',
            500: '#757E95',
            600: '#5A6278',
            700: '#40465A',
            800: '#2A2F3D',
            900: '#1A1D26',
          },
          text: {
            primary: '#1A1D26',
            secondary: '#5A6278',
            tertiary: '#757E95',
            disabled: '#A3A8B3',
          },
          border: {
            light: '#E4E6EB',
            medium: '#D1D5DB',
            dark: '#A3A8B3',
          },
          shadow: {
            light: '#BDC8DFB2',
            dark: '#FFFFFFB2',
          },
          gradient: 'linear-gradient(180deg, #2FB8FF 0%, #9EECD9 100%)',
        },

        dark: {
          white: '#FFFFFF',
          black: '#000000',
          background: '#24272C',
          surface: '#2C2F36',
          card: '#191B1F',
          gray: {
            50: '#F8F9FA',
            100: '#F1F2F4',
            200: '#E4E6EB',
            300: '#D1D5DB',
            400: '#A3A8B3',
            500: '#7F8493',
            600: '#5A6278',
            700: '#40465A',
            800: '#2A2F3D',
            900: '#1A1D26',
            950: '#999999',
          },
          text: {
            primary: '#FFFFFF',
            secondary: '#A3A8B3',
            tertiary: '#7F8493',
            disabled: '#5A6278',
            link: '#6A707C',
          },
          border: {
            light: 'rgba(255, 255, 255, 0.1)',
            medium: 'rgba(255, 255, 255, 0.2)',
            dark: 'rgba(255, 255, 255, 0.3)',
          },
          shadow: {
            light: '#00000040',
            dark: '#FFFFFF20',
          },
          gradient: 'linear-gradient(180deg, #2FB8FF 20%, #9EECD9 100%)',
        },

        success: {
          50: '#F0FDF4',
          500: '#22C55E',
          600: '#16A34A',
        },

        warning: {
          50: '#FFFBEB',
          400: '#FFCC00',
          500: '#F59E0B',
          600: '#D97706',
        },

        error: {
          50: '#FEF2F2',
          500: '#EF4444',
          600: '#DC2626',
        },

        interactive: {
          primary: {
            light: '#007AFF',
            dark: '#4A9EFF',
          },
          danger: {
            light: '#FF3B30',
            dark: '#FF453A',
          },
        },
      },
    },
  },
  plugins: [],
};
