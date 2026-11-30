// caso de uso
import type { Task } from './task.js'

export class GetTask {
    constructor(private readonly tasks: Task[]) { }

    async execute(id: string): Promise<Task> {
        const foundTask = this.tasks.find((task) => {
            if (id === task.id) {
                return task
            }

        })

        if (foundTask === undefined) {
            throw new Error(`No se ha encontrado la task con el id: ${id}`)
        }

        return foundTask;

    }
}