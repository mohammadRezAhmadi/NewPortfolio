import { defineConfig } from 'vite';
import { resolve } from 'node:path';
export default defineConfig({
 base:'./',
 build:{outDir:'dist',emptyOutDir:true,rollupOptions:{input:{fa:resolve(import.meta.dirname,'index.html'),en:resolve(import.meta.dirname,'en/index.html')}}}
});
