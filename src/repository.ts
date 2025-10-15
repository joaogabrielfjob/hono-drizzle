import { eq } from 'drizzle-orm'
import { tasksTable } from './db/schema'
import { db } from './drizzle'
import { Task } from './types'

const tasks: Task[] = []

export const taskRepository = {
  all: async () => await db.select().from(tasksTable),
  byId: async (id: number) => {
    const [task] = await db
      .select()
      .from(tasksTable)
      .where(eq(tasksTable.id, id))
      .limit(1)

    return task
  },
  update: async (id: number, task: typeof tasksTable.$inferInsert) => {
    await db.update(tasksTable).set(task).where(eq(tasksTable.id, id))
  },
  create: async (task: typeof tasksTable.$inferInsert) => {
    await db.insert(tasksTable).values(task)
  },
}