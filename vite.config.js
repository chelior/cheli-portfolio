import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages only serves files that exist, so every route in src/App.jsx needs
// its own HTML file to open directly. Add new pages here too.
const ROUTES = [
  'case-study/user-creation',
  'case-study/dev-hub',
  'case-study/sdarim',
  'case-study/insightec',
  'design-system',
  'resume',
  'cv',
]

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  server: {
    port: 5173,
    strictPort: false,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  plugins: [
    react(),
    {
      name: 'static-routes',
      apply: 'build',
      writeBundle({ dir }) {
        const index = path.join(dir, 'index.html')
        for (const route of [...ROUTES, '404']) {
          const file = path.join(dir, `${route}.html`)
          fs.mkdirSync(path.dirname(file), { recursive: true })
          fs.copyFileSync(index, file)
        }
      },
    },
    {
      name: 'log-port',
      configureServer(server) {
        server.httpServer?.once('listening', () => {
          const addr = server.httpServer.address();
          const port = typeof addr === 'object' && addr !== null ? addr.port : 5173;
          console.log(`\n  ➜  Dev server running on http://localhost:${port}/ (HMR enabled)\n`);
        });
      },
    },
  ]
});
