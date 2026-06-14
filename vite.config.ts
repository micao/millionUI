import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import { resolve, join } from 'path';
import { readdirSync, statSync } from 'fs';

function getEntries(dir: string, baseDir: string = dir): Record<string, string> {
  const entries: Record<string, string> = {};
  const files = readdirSync(dir);
  for (const file of files) {
    const fullPath = join(dir, file);
    if (statSync(fullPath).isDirectory()) {
      Object.assign(entries, getEntries(fullPath, baseDir));
    } else if (file.match(/\.(tsx|ts|jsx|js)$/) && !file.includes('.stories.') && !file.includes('.test.')) {
      const name = fullPath.replace(baseDir + '/', '').replace(/\.[^/.]+$/, '');
      entries[name] = fullPath;
    }
  }
  return entries;
}

export default defineConfig({
  plugins: [
    react(),
    dts({ include: ['src/webApps'] })
  ],
  build: {
    outDir: 'lib/web',
    lib: {
      entry: getEntries(resolve(__dirname, 'src/webApps/components')),
      formats: ['es', 'cjs'],
    },
    rollupOptions: {
      external: ['react', 'react-dom', '@heroui/react', 'framer-motion'],
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src/webApps/components',
      }
    }
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./test/jestsetup.js'],
  }
});
