import daisyui from 'daisyui'

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 18px 60px rgba(15, 23, 42, 0.10)',
        code: '0 22px 80px rgba(15, 23, 42, 0.18)',
      },
    },
  },
  daisyui: {
    themes: ['light', 'dark', 'cupcake', 'synthwave', 'cyberpunk', 'luxury', 'forest'],
  },
  plugins: [daisyui],
}
