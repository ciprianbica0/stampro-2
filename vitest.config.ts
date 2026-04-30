import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    test: {
      // Expose .env vars to the test process
      env,
      globals: true,
    },
    define: {
      // React Native checks __DEV__ at module level — define it for Node
      __DEV__: false,
    },
  };
});
