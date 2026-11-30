// mi CASO DE USO para crear mi nuevo objeto tipo Task
import type { Task } from './task.js'

export class CreateTask {
  constructor(private readonly tasks: Task[]) { }

  async execute(title: string): Promise<Task> {

    const nextId = String(this.tasks.length + 1)

    const newTask: Task = {
      id: nextId,
      title: title,
      cantidad: 1,
      done: false,
      createdAt: new Date()
    }

    this.tasks.push(newTask)

    return newTask
  }
}