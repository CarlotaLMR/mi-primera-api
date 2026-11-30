// los datos de prueba
import type { Task } from './task.js'

export const tasks: Task[] = [
  { id: '1', title: 'Pan', cantidad: 1, done: true, createdAt: new Date ("2024-07-25")  },
  { id: '2', title: 'Trampas cucarachas', cantidad: 1, done: true, createdAt: new Date ("2025-11-10")  },
  { id: '3', title: 'Pegamento fuerte', cantidad: 1, done: false, createdAt: new Date ("2026-11-09") },
  { id: '4', title: 'Destornillador', cantidad: 1, done: false, createdAt: new Date ("2026-11-26") }
]