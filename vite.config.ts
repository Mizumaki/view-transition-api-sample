import { defineConfig } from 'vite'
import tsConfigPaths from 'vite-tsconfig-paths'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'

export default defineConfig({
  server: {
    port: 3000,
  },
  plugins: [
    tsConfigPaths(),
    tanstackStart({
      // prerender: {
      //   enabled: true,
      //   crawlLinks: true,
      // },
      pages: [
        {
          path: '/',
          prerender: { enabled: true, outputPath: '/index.html' },
        },
        {
          path: '/posts',
          prerender: { enabled: true, outputPath: '/posts.html' },
        },
        {
          path: '/posts/XXX',
          prerender: { enabled: true, outputPath: '/posts/XXX.html' },
        },
        {
          path: '/posts/YYY',
          prerender: { enabled: true, outputPath: '/posts/YYY.html' },
        },
      ],
    }),
    // react's vite plugin must come after start's vite plugin
    viteReact(),
  ],
})
