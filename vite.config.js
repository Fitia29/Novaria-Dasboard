import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Le navigateur appelle /api sur la même adresse que la page ; Vite transmet au serveur de test
const proxy = { '/api': 'http://localhost:3001' }

export default defineConfig({
  plugins: [react()],
  server: { proxy },
  preview: { proxy },
})
