// caso de uso para actualizar lista con PATCH
import type { Task } from './task.js'

export class UpdateTask {
    constructor(private readonly tasks: Task[]) { }

    async execute(id: string, cantidad: number): Promise<Task> {
        const foundTask = this.tasks.find((task) => task.id === id)

        if (foundTask === undefined) {
            throw new Error(`No se ha encontrado la task con el id: ${id}`)
        }

        foundTask.cantidad = cantidad

        return foundTask
    }
}