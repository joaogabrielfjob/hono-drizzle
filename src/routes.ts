import { Hono } from 'hono'
import { taskService } from './handler'
import { validateTask } from './types'

export const taskRoutes = new Hono()

taskRoutes.get('/', async (ctx) => {
  const tasks = taskService.getAll()
  return ctx.json(tasks)
})

taskRoutes.get('/:id', async (ctx) => {
  const id = Number(ctx.req.param('id'))
  const task = taskService.getById(id)
  return ctx.json(task)
})

taskRoutes.put('/:id', validateTask, async (ctx) => {
  const id = Number(ctx.req.param('id'))
  const body = ctx.req.valid('json')

  taskService.update(id, body)

  ctx.status(200)
  return ctx.text('Task updated successfully')
})

taskRoutes.post('/', validateTask, async (ctx) => {
  const body = ctx.req.valid('json')
  taskService.create(body)

  ctx.status(201)
  return ctx.text('Task created successfully')
})