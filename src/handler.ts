import { taskRepository } from './repository';
import { Status } from './status';
import { Task } from './types';

export const taskService = {
  getAll: () => {
    return taskRepository.all()
  },
  getById: (id: number) => {
    return taskRepository.byId(id)
  },
  update: (id: number, data: { name: string; status: Status }) => {
    const now = new Date()

    const task: Task = {
      id,
      name: data.name,
      status: data.status,
      createdAt: now,
      updatedAt: now,
    }

    if (data.status === Status.DONE) {
      task.finishedAt = now
    }

    taskRepository.update(id, task)
  },
  create: (data: { name: string; status: Status }) => {
    const now = new Date()

    const task: Task = {
      name: data.name,
      status: data.status,
      createdAt: now,
      updatedAt: now,
    }

    taskRepository.create(task)
  },
}