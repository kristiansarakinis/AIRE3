module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./styles/globals.css",
  ],
  theme: {
    extend: {
      colors: {
        // AIRES - Apple-inspired minimalist colors
        'aires-black': '#1d1d1f',
        'aires-gray': '#86868b',
        'aires-light-gray': '#f5f5f7',
        'aires-blue': '#0071e3',
        'aires-dark-blue': '#0077ED',
        'aires-white': '#ffffff',
        'aires-border': '#d2d2d7',
        'aires-text': '#1d1d1f',
        'aires-text-secondary': '#6e6e73',
        'aires-hover': '#f5f5f7',
      },
      fontFamily: {
        'sans': ['-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        'display': ['-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'sans-serif'],
      },
      fontSize: {
        'display-large': ['80px', { lineHeight: '1.05', fontWeight: '600', letterSpacing: '-0.015em' }],
        'display': ['56px', { lineHeight: '1.07', fontWeight: '600', letterSpacing: '-0.005em' }],
        'h1': ['48px', { lineHeight: '1.08', fontWeight: '600', letterSpacing: '-0.003em' }],
        'h2': ['40px', { lineHeight: '1.1', fontWeight: '600', letterSpacing: '-0.002em' }],
        'h3': ['32px', { lineHeight: '1.125', fontWeight: '600' }],
        'h4': ['24px', { lineHeight: '1.17', fontWeight: '600' }],
        'body-large': ['21px', { lineHeight: '1.38', fontWeight: '400' }],
        'body': ['17px', { lineHeight: '1.47', fontWeight: '400' }],
        'body-small': ['14px', { lineHeight: '1.43', fontWeight: '400' }],
        'caption': ['12px', { lineHeight: '1.33', fontWeight: '400' }],
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        'xxl': '48px',
      },
      backgroundImage: {
        'aires-gradient': "linear-gradient(135deg, #0071e3 0%, #0077ED 100%)",
      },
      animation: {
        opacity: "opacity 0.25s ease-in-out",
        appearFromRight: "appearFromRight 300ms ease-in-out",
        wiggle: "wiggle 1.5s ease-in-out infinite",
        popup: "popup 0.25s ease-in-out",
        shimmer: "shimmer 3s ease-out infinite alternate",
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.8s ease-out',
        'pulse-gentle': 'pulseGentle 2s ease-in-out infinite',
      },
      keyframes: {
        opacity: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        appearFromRight: {
          "0%": { opacity: 0.3, transform: "translate(15%, 0px);" },
          "100%": { opacity: 1, transform: "translate(0);" },
        },
        wiggle: {
          "0%, 20%, 80%, 100%": {
            transform: "rotate(0deg)",
          },
          "30%, 60%": {
            transform: "rotate(-2deg)",
          },
          "40%, 70%": {
            transform: "rotate(2deg)",
          },
          "45%": {
            transform: "rotate(-4deg)",
          },
          "55%": {
            transform: "rotate(4deg)",
          },
        },
        popup: {
          "0%": { transform: "scale(0.8)", opacity: 0.8 },
          "50%": { transform: "scale(1.1)", opacity: 1 },
          "100%": { transform: "scale(1)", opacity: 1 },
        },
        shimmer: {
          "0%": { backgroundPosition: "0 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGentle: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
        },
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        aires: {
          "primary": "#0071e3",
          "secondary": "#86868b",
          "accent": "#0077ED",
          "neutral": "#1d1d1f",
          "base-100": "#ffffff",
          "base-200": "#f5f5f7",
          "base-300": "#d2d2d7",
          "info": "#0071e3",
          "success": "#34c759",
          "warning": "#ff9500",
          "error": "#ff3b30",
        },
      },
    ],
  },
};
