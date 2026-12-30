import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ command, mode }) => {
  // El número no va en el código: sale de .env.local o de una variable de GitHub
  const { VITE_WHATSAPP } = loadEnv(mode, process.cwd())
  if (command === 'build' && !/^\d{10,15}$/.test(VITE_WHATSAPP ?? '')) {
    throw new Error('Falta VITE_WHATSAPP: el número con código de país, solo dígitos.')
  }
  // Rutas relativas al construir: sirve igual en el dominio propio y en github.io/servicios
  return { base: command === 'build' ? './' : '/servicios/', plugins: [react()] }
})
