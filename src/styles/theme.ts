export const lightTheme = {
  colors: {
    primary: {
      blue: '#1e3a8a',
      dark: '#0f172a',
      accent: '#f59e0b'
    },
    neutral: {
      white: '#ffffff',
      gray100: '#f3f4f6',
      gray300: '#d1d5db',
      gray600: '#4b5563',
      gray800: '#1f2937'
    },
    background: '#ffffff',
    text: {
      primary: '#ffffffff',
      secondary: '#4b5563'
    }
  },
  spacing: {
    xs: '0.5rem',
    sm: '1rem',
    md: '1.5rem',
    lg: '2rem',
    xl: '3rem'
  },
  breakpoints: {
    mobile: '768px',
    tablet: '1024px',
    desktop: '1200px'
  }
};

export type Theme = typeof lightTheme;