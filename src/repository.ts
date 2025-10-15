import { Task } from './types'

const tasks: Task[] = []

export const taskRepository = {
  all: () => tasks,
  byId: (id: number) => tasks.find((task) => task.id === id),
  update: (id: number, updatedTask: Task) => {
    const index = tasks.findIndex((task) => task.id === id)
    if (index !== -1) {
      tasks[index] = updatedTask
    }
  },
  create: (task: Task) => {
    tasks.push({ ...task, id: tasks.length + 1 })
  },
}