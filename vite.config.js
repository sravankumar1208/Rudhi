import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// Browsers can't resolve bare imports such as "zustand". If a package is left out
// of the bundle, every page is blank, so fail the build instead of publishing it.
const failOnUnbundledImports = () => ({
  name: 'fail-on-unbundled-imports',
  apply: 'build',
  generateBundle(_, bundle) {
    for (const chunk of Object.values(bundle)) {
      if (chunk.type !== 'chunk') continue
      const missing = [...chunk.imports, ...chunk.dynamicImports].filter(
        (id) => !(id in bundle) && !/^(https?:|data:|[./])/.test(id)
      )
      if (missing.length) {
        this.error(`${chunk.fileName} has unbundled imports: ${missing.join(', ')}. Run "npm ci" and build again.`)
      }
    }
  },
})

export default defineConfig({
  plugins: [
    react(),
    failOnUnbundledImports(),
    // Temporarily disabling PWA to clear broken service worker errors
    /*
    VitePWA({
      ... (original config)
    })
    */
  ],
})
