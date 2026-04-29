import { defineConfig } from 'vite';

export default defineConfig({
  base: './', // これにより、ビルド時のパスが相対パスになり、サブディレクトリへのデプロイでも動くようになります
});
