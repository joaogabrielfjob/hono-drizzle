import { zValidator } from '@hono/zod-validator'
import * as z from 'zod'
import { Status } from './status'

export type Task = {
  id?: number
  name: string
  status: Status
  createdAt: Date
  updatedAt: Date
  finishedAt?: Date
}

export const validateTask = zValidator(
  'json',
  z.object({
    name: z.string(),
    status: z.enum(Status),
  })
)