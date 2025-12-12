import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";
import monkey, { cdn } from "vite-plugin-monkey";

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        vue(),
        tailwindcss(),
        // monkey({
        //     entry: "src/main.ts",
        //     userscript: {
        //         icon: "https://vitejs.dev/logo.svg",
        //         namespace: "npm/vite-plugin-monkey",
        //         match: ["https://www.bps.com/*"],
        //     },
        //     build: {
        //         externalGlobals: {
        //             vue: cdn.jsdelivr("Vue", "dist/vue.global.prod.js"),
        //         },
        //     },
        // }),
    ],
});
