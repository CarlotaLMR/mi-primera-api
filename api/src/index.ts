import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { GetQuoteOfTheDay } from './quotes/get-quote-of-the-day.js'
import { quotes } from './quotes/quotes-data.js'
import { tasks } from './tasks/tasks-data.js'
import { GetTask } from './tasks/list-tasks.js'
import { CreateTask } from './tasks/create-task.js'
import { UpdateTask } from './tasks/update-task.js'



const app = new Hono()

const getQuoteOfTheDay = new GetQuoteOfTheDay(quotes)
const getTask = new GetTask(tasks)

const createTask = new CreateTask(tasks)

const updateTask = new UpdateTask(tasks)



app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.get('/quote-of-the-day', async (c) => {
  const quote = await getQuoteOfTheDay.execute()
  return c.json(quote)
})

app.get('/tasks/:id', async (c) => {
  const id = c.req.param("id")
  const task = await getTask.execute(id)
  return c.json(task)
})

app.get('/health', (c) => {
  return c.json({ "status": "ok" })
})

app.post('/tasks', async (c) => {
  const body = await c.req.json()
  console.log(body)
  const task = await createTask.execute(body.title)
  return c.json(task, 201)
})

app.patch('/tasks/:id', async (c) => {
  const id = c.req.param('id')
  const body = await c.req.json()
  const updatedTask = await updateTask.execute(id, body.cantidad)
  return c.json(updatedTask)
})


serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
