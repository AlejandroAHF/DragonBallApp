import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  //agregamos las direcciones de los archivos que usaras y despues te vas a tsconfig.app.json 
  /* pero antes de agregar las direccciones neceitamos ejecutar el siguiente comando en la terminal: npm install @types/node --save-dev */ 
  resolve:{
    alias:{
      '@Componentes':path.resolve(__dirname,'./src/Componentes'),
      '@Interfaces':path.resolve(__dirname,'./src/Interfaces')
    }
  }
})
