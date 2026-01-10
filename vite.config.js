// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  
  // dev server settings
  server: {
    host: true, // listen on all addresses (0.0.0.0)
  },
  
  // preview build settings
  preview: {
    host: '0.0.0.0', // bind to all interfaces
    port: 4173,
    allowedHosts: [
      'admin-xtreative-wb.onrender.com',
      'admin-xtreative.vercel.app'
    ]
  },
  
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'vendor'
          }
        }
      }
    }
  },
  
  // Fix for dependency optimization
  optimizeDeps: {
    exclude: [
      'recharts',
      'framer-motion',
      'react-bootstrap-icons',
      '@mui/material',
      'react-icons'
    ]
  }
})
