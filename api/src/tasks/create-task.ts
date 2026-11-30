// mi CASO DE USO para crear mi nuevo objeti tipo Task
import type { Task } from './task.js'

export class CreateTask {
  constructor(private readonly tasks: Task[]) { } // tengo que recibir mi listita tasks aquí

  async execute(title: string): Promise<Task> {
  
    const nextId = String(this.tasks.length + 1)   // Calcular el ID siguiente (como string, igual que en tasks-data.ts)

    // Crear objeto nuevo Task con los 4 campos
    const newTask: Task = {
      id: nextId,
      title: title,
      done: false,
      createdAt: new Date()
    }

    // Guardamr la tarea nueva en la lista en memoria
    this.tasks.push(newTask)

    return newTask
  }
}