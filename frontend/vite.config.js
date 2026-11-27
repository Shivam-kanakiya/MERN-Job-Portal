import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import path from "path"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  legacy: {
  inconsistentCjsInterop: true,
},
//legacy mene add kiya hai storage .js ki vaja se usme error aa raha tha is liye hamne ye add kiya hai
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
})
