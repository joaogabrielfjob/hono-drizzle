import { Hono } from 'hono'
import { taskRoutes } from './routes'

const app = new Hono()

app.route('/task', taskRoutes)

export default app