import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: {
    modulePreload: false,
    rollupOptions: {output: {format: "iife", inlineDynamicImports: true}},
  },
  plugins: [{
    name: "portable-html",
    enforce: "post",
    transformIndexHtml: {
      order: "post",
      handler(html) {
        return html.replace(/<script type="module" crossorigin/g, "<script defer")
                   .replace(/rel="stylesheet" crossorigin/g, 'rel="stylesheet"');
      }
    }
  }]
});
