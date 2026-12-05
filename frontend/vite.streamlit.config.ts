import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    minify: 'oxc',
    outDir: '../streamlit-component/aurum_desk_component/frontend/build',
    emptyOutDir: true,
    lib: {
      entry: './src/streamlit.tsx',
      formats: ['es'],
      fileName: () => 'rangea.js',
      cssFileName: 'aurum',
    },
  },
});
