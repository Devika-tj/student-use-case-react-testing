import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test:{
    environment:"jsdom",//to DOM testing
    globals:true,//so we don't need to import describe/tesst/react everywhere
    setupFiles:'./src/setupTests.js'
  }



})
