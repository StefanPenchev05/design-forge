import { defineConfig } from "@playwright/test";

const port = Number(process.env.PLAYWRIGHT_TEST_PORT ?? 4179);
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./tests",
  use: { baseURL, browserName: "chromium", colorScheme: "light", locale: "en-GB" },
  webServer: {
    command: `npm run build && npm run preview -- --host 127.0.0.1 --port ${port} --strictPort`,
    url: baseURL,
  },
});
