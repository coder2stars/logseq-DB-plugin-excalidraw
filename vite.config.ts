import react from '@vitejs/plugin-react'
import { cpSync } from 'fs'
import { resolve } from 'path'
import { type Plugin, defineConfig } from 'vite'
import usePluginImport from 'vite-plugin-importer'

/**
 * Bundle Excalidraw's fonts so the editor works offline and makes no request to a CDN.
 * index.html points window.EXCALIDRAW_ASSET_PATH at this folder.
 */
const copyExcalidrawFonts = (): Plugin => ({
  name: 'copy-excalidraw-fonts',
  apply: 'build',
  closeBundle() {
    cpSync(
      resolve(__dirname, 'node_modules/@excalidraw/excalidraw/dist/prod/fonts'),
      resolve(__dirname, 'dist/fonts'),
      {
        recursive: true,
      },
    )
  },
})

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // eslint-disable-next-line react-hooks/rules-of-hooks
    usePluginImport({
      libraryName: 'antd',
      libraryDirectory: 'es',
      style: 'css',
    }),
    copyExcalidrawFonts(),
  ],
  base: './',
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  optimizeDeps: {
    esbuildOptions: {
      // Excalidraw 0.18 locales use "arbitrary module namespace identifier names" (es2022),
      // not supported by Vite's default dev pre-bundling target. Build target is already esnext.
      target: 'es2022',
    },
  },
  build: {
    target: 'esnext',
    // minify: "esbuild",
  },
  define: {
    // fix: https://github.com/excalidraw/excalidraw/issues/7331
    // https://docs.excalidraw.com/docs/@excalidraw/excalidraw/faq#referenceerror-process-is-not-defined
    'process.env.IS_PREACT': process.env.IS_PREACT,
  },
})
