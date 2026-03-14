import express from 'express'
import { connectDb } from './config/index.js'
import routes from './routes.js'

const app = express()
const port = 3000

app.use(express.json())

app.get('/', (req, res) => {
    res.send('Welcome to the notes app!')
})

app.listen(port, ()=> { 
    console.log('server started successfully')
    connectDb()
})

routes.init(app)