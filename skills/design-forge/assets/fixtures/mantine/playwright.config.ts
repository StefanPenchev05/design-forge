import { defineConfig } from "@playwright/test";

const port = Number(process.env.PLAYWRIGHT_TEST_PORT ?? 4295);
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testMatch: "service.spec.ts",
  use: { baseURL, browserName: "chromium", locale: "en-GB", reducedMotion: "reduce" },
  webServer: {
    command: `npm run build && npm exec -- vite preview --host 127.0.0.1 --port ${port} --strictPort`,
    url: baseURL,
  },
});
