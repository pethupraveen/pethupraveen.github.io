import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readdirSync, existsSync } from 'node:fs'

// Resume PDFs present in public/resume/. Roles whose PDF is missing fall back
// to the default role's resume (see src/role.jsx), so no download link 404s.
const resumeDir = new URL('./public/resume/', import.meta.url)
const resumeFiles = existsSync(resumeDir)
  ? readdirSync(resumeDir).filter((f) => f.toLowerCase().endsWith('.pdf'))
  : []

// Deployed as a GitHub Pages *user site* (pethupraveen.github.io),
// which is served from the domain root, so the base path is '/'.
// If this ever moves to a project repo, change base to '/<repo-name>/'.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
  define: {
    __RESUME_FILES__: JSON.stringify(resumeFiles),
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
})
