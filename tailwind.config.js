export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        saffron: '#E49B4F', rosewood: '#8B3A4B', blush: '#FFF1F2', clay: '#B86B4B', mint: '#DDF4E7', ink: '#2D1F2A'
      },
      boxShadow: { boutique: '0 24px 80px rgba(139,58,75,.16)' },
      fontFamily: { display: ['Playfair Display', 'Georgia', 'serif'], sans: ['Inter', 'system-ui', 'sans-serif'] }
    }
  },
  plugins: []
}
