import react from '@vitejs/plugin-react'
import plugin from 'eslint-plugin-react-hooks'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({command, mode, isSsrBuild, isPreview}) => {
  if(command === 'serve'){
    // dev specific config
    return {
      plugins: [react()],
      server: {
        port: 5173,
        proxy:{
          '/api': {
            target: 'http://localhost:3000',
            changeOrigin: true
          }
        },
      },
    }
  } else {
    // command === 'build'
    return {
      plugins: [react()],
    }
  }
})
