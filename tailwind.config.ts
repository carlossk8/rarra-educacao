import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        rarra: {
          50: '#effcf4',
          100: '#d8f6e3',
          200: '#b4ebca',
          300: '#80d8a6',
          400: '#48bd7d',
          500: '#249f5f',
          600: '#13804a',
          700: '#0f663d',
          800: '#0e5133',
          900: '#0c432c'
        }
      },
      boxShadow: {
        soft: '0 18px 50px rgba(10, 74, 43, 0.10)'
      }
    }
  }
}
