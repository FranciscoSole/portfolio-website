import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Temporary backport of https://github.com/colinhacks/zod/pull/6729 for Zod 4.6.7.
// Reword only the two prose comments that Rollup mistakes for purity annotations.
const zodCommentFix: Plugin = {
  name: 'zod-comment-fix',
  apply: 'build',
  transform(code, id) {
    if (!/\/node_modules\/zod\/v4\/core\/(util|regexes)\.js$/.test(id)) return;

    const corrected = code
      .replace('// Wrapped in a `@__PURE__` IIFE:', '// Wrapped in a pure IIFE:')
      .replace('* esbuild will not drop a `@__PURE__` call', '* esbuild will not drop a pure call');

    if (corrected !== code) return { code: corrected, map: null };
  },
};

export default defineConfig({
  plugins: [react(), zodCommentFix],
  server: { proxy: { '/api': 'http://localhost:3000' } },
});
