import { defineConfig } from 'vite'

// Le site est un seul fichier HTML autonome (index.html) : Vite le sert et le copie tel quel.
export default defineConfig({
  build: { outDir: 'dist', chunkSizeWarningLimit: 50000 },
  server: { host: true }
})
