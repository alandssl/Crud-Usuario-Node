import express, { Router, type Request, type Response } from 'express'
import cors from 'cors'
import { UsuarioController } from './controller/usuario.js'

const app = express()

app.use(cors())
app.use(express.json())
app.use(Router)
app.use(UsuarioController)


app.get('/', (req: Request, res: Response) => {
    res.send('hfuahrsf')
})

app.listen(3000, () => {
    console.log('app running')
})