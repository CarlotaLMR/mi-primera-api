// los datos de prueba
import type { Task } from './task.js'

export const tasks: Task[] = [
  { id: '1', title: 'Pan', done: true, createdAt: new Date ("2024-07-25")  },
  { id: '2', title: 'Trampas cucarachas', done: true, createdAt: new Date ("2025-11-10")  },
  { id: '3', title: 'Pegamento fuerte', done: false, createdAt: new Date ("2026-11-09") },
  { id: '4', title: 'Destornillador', done: false, createdAt: new Date ("2026-11-26") }
]

// lo de la fecha y hora ->  Puedes generar la fecha actual en ese formato en la consola del navegador 
// o en Node con new Date().toISOString().