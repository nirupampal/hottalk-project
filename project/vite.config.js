import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [react()],
  resolve: {
    // alias: {
    //   "react-router-dom": fileURLToPath(new URL("./src/userRouter.jsx", import.meta.url)),
    // },
    alias: {
      "react-router-dom": fileURLToPath(
        new URL("./userRouter.jsx", import.meta.url),
      ),
    },
  },
  server: {
    port: 5173, // optional but good practice
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, "/api"), // keeps API path consistent
      },
    },
  },
});
