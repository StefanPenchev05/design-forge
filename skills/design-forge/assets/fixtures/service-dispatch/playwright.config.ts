import { defineConfig } from "@playwright/test";
const port = Number(process.env.PLAYWRIGHT_TEST_PORT ?? 4297);
const baseURL = `http://127.0.0.1:${port}`;
export default defineConfig({
  testMatch: "dispatch.spec.ts",
  workers: 1,
  use: { baseURL, browserName: "chromium", locale: "en-GB", timezoneId: "UTC", colorScheme: "light" },
  webServer: {
    command: `npm run build && npm exec -- vite preview --host 127.0.0.1 --port ${port} --strictPort`,
    url: baseURL,
  },
});
