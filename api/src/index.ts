// NOTA para Carlos: borraré todos los comentarios en próximas PRs

import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { GetQuoteOfTheDay } from './quotes/get-quote-of-the-day.js' // NUEVO
import { quotes } from './quotes/quotes-data.js' // NUEVO
import { tasks } from './tasks/tasks-data.js'
import { GetTask } from './tasks/list-tasks.js'
import { CreateTask } from './tasks/create-task.js'



const app = new Hono()

const getQuoteOfTheDay = new GetQuoteOfTheDay(quotes) // NUEVO (5*)

const getTask = new GetTask(tasks) // NUEVO 26-11-26

const createTask = new CreateTask(tasks) // NUEVO 27-11-26 <----------------------------------------------------------------------HOY----------AQUÍ-------------------LA INSTANCIA QUE NOS OCUPA

// Hay un (1) HANDLER por cada ENDPOINT

// En el primer endpoint (/): empieza exactamente en (c) => { y termina en }

app.get('/', (c) => { // <-- Empieza aquí
  return c.text('Hello Hono!') // <-- Termina aquí
})

app.get('/quote-of-the-day', async (c) => { // NUEVO (6*)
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

// Aquí NO tengo que GET nada, tengo que POST <-----------------------------------------------MIRA AQUÍ
app.post('/tasks', async (c) => {
  const body = await c.req.json()  // Lee el JSON que nos envían en el body y sacamos el title (con request-req-)
  console.log(body)
  const task = await createTask.execute(body.title)  // Llama al caso de uso pasándole ese title
  return c.json(task, 201)   // Devolver la tarea creada en formato JSON (con código 201 de "Creado"). Gracias apuntes por el código 201 y a Yeminai por decirme cómo escribirlo 
})
// -----------------------------------------------------------------SOBRE EL BODY: EXPLICACIÓN abajo en comentarios----------------------------------------------------------------------------------------------------------------------
serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})


// 5* Se crea una sola vez. El caso de uso se instancia fuera del handler, al arrancar, y se le 
// pasan los datos. El handler reutiliza esa misma instancia en cada petición.

// 6* El handler solo traduce. Es async porque espera (await) al caso de uso. No decide qué frase 
// toca: llama a execute() y responde con c.json(). Tres líneas y ningún if.


//SOBRE EL BODY: 

// Imagina una petición HTTP como una carta por correo postal que alguien (el frontend en React, o tú desde Postman) le envía a tu servidor.Esa carta tiene dos partes:El sobre (la URL y el método): 
// Dice adónde va (POST /tasks) o trae un dato pegado fuera (GET /tasks/3, donde el 3 va visible en la propia dirección, como hiciste antes con c.req.param("id")). 
// La hoja de papel de dentro (el body): Cuando quieres crear una tarea nueva, no metes el título en la URL; lo escribes dentro de la carta. Ese contenido interno oculto en la petición es el body (el cuerpo del mensaje).
// ¿Dónde está ese body? No existe en tu código de servidor todavía; te lo envía quien llama a tu endpoint desde fuera (por ejemplo, un formulario en React cuando el usuario escribe una tarea y pulsa "Guardar", o tú cuando
//  pruebas la API).El que te llama mete dentro del body un texto en formato JSON así:
// JSON { "title": "Comprar pan"}
//Línea por línea: qué hace tu código con esa carta(c): Es el contexto de Hono. Es una caja donde Hono guarda toda la información de la petición que acaba de llegar (c.req = request / petición) y las herramientas para responder (c.json = responder en JSON).const body = await c.req.json():c.req es la carta que ha llegado..json() significa: "Abre el sobre, saca el papel de dentro (body) y tradúcelo de texto JSON a un objeto de JavaScript para que yo pueda usarlo".Lleva await porque leer y traducir ese paquete de datos tarda unas milésimas de segundo y JavaScript tiene que esperar a que termine antes de pasar a la siguiente línea.Resultado: ahora la variable body vale { title: "Comprar pan" }.const task = await createTask.execute(body.title):Como body ya es un objeto normal, entras a su propiedad con un punto (body.title), que vale "Comprar pan".Se lo entregas a tu caso de uso (createTask.execute(...)) para que él haga toda la lógica (calcular el '5', poner done: false, poner la fecha y guardarlo).return c.json(task, 201):Le respondes al que te envió la carta devolviéndole la tarea completa ya fabricada en formato JSON. El 201 es simplemente el código estándar de internet que significa "Todo bien, recurso creado" (igual que 404 significa "No encontrado").