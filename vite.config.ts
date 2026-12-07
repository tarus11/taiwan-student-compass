/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Asset path strategy: base './' produces relative asset URLs, so the same build
// works at https://USERNAME.github.io/taiwan-student-compass/ (or any other
// sub-path) without hardcoding the repository name. Routing uses HashRouter,
// so the document URL path never changes and refreshes never hit a 404.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    sourcemap: false,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/setup.ts'],
    include: ['tests/unit/**/*.test.{ts,tsx}'],
    css: false,
    // Full user-flow tests render the whole app in jsdom and can exceed the 5 s default.
    testTimeout: 15_000,
  },
})
