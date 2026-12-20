import { defineConfig } from 'vite'; // Vite configuration
import react from '@vitejs/plugin-react'; // React plugin
import tailwindcss from '@tailwindcss/vite'; // Tailwind plugin

export default defineConfig({
  plugins: [react(), tailwindcss()], // Enable React and Tailwind
  resolve: {
    dedupe: ['react', 'react-dom'] // Avoid duplicate React instances
  }
});