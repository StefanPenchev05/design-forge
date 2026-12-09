import { defineConfig } from "@playwright/test";
const port = Number(process.env.PLAYWRIGHT_TEST_PORT ?? 4791);
export default defineConfig({
  use: { baseURL: `http://127.0.0.1:${port}` },
  webServer: { command: `npm run preview -- --host 127.0.0.1 --port ${port} --strictPort`, port },
});
