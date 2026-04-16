/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563eb',
        'primary-foreground': '#ffffff',
        secondary: '#64748b',
        'secondary-foreground': '#ffffff',
        destructive: '#ef4444',
        'destructive-foreground': '#ffffff',
        accent: '#06b6d4',
        'accent-foreground': '#ffffff',
        background: '#ffffff',
        foreground: '#0f172a',
        input: '#e2e8f0',
        ring: '#2563eb',
        'ring-offset-background': '#ffffff',
        'muted-foreground': '#64748b',
      },
    },
  },
  plugins: [],
}