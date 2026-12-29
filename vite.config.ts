// @ts-ignore Node built-in used during Vite config evaluation
import { existsSync } from "node:fs";
// @ts-ignore Node built-in used during Vite config evaluation
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Auto-detect optional cloth-physics curtain video without causing 404 console errors when absent
const hasCurtainVideo = existsSync(
  // @ts-ignore process.cwd() available in Vite config Node runtime
  path.resolve(process.cwd(), "public/videos/curtain-open.mp4"),
);

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __HAS_CURTAIN_VIDEO__: JSON.stringify(hasCurtainVideo),
  },
});
