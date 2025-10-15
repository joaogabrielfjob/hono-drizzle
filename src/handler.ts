import { tasksTable } from './db/schema';
import { taskRepository } from './repository';
import { Status } from './status';

export const taskService = {
  getAll: async () => {
    return await taskRepository.all()
  },
  getById: async (id: number) => {
    return await taskRepository.byId(id)
  },
  update: async (id: number, data: { name: string; status: Status }) => {
    const now = new Date()

    const task: typeof tasksTable.$inferInsert = {
      name: data.name,
      status: data.status,
      updatedAt: now
    }

    if (data.status === Status.DONE) {
      task.finishedAt = now
    }

    await taskRepository.update(id, task)
  },
  create: async (data: { name: string; status: Status }) => {
    const now = new Date()

    const task: typeof tasksTable.$inferInsert = {
      name: data.name,
      status: data.status,
      createdAt: now,
      updatedAt: now
    }

    await taskRepository.create(task)
  },
}