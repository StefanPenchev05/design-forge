import { defineConfig } from "vite";
import { depotDemo } from "./demo/plugin.ts";
export default defineConfig({ plugins: [depotDemo()] });
