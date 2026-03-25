import express, {Request, Response} from 'express'
import { PrismaClient } from '@prisma/client'
const prismaClient = new PrismaClient()

const app = express()
app.use(express.json())
const port = process.env.PORT || 3000

app.get('/teste', async (req: Request, res: Response) => {
    try{
        const usuarios = await prismaClient.usuario.findMany()
        res.json(usuarios) 
    }catch (err:any){
        res.status(500).json({
            err: 'erro',
            detalhe: err
        })
    }
})

app.post('/teste', async (req:Request, res:Response) => {
    const { nome } = req.body
    try{
        const novoUsuario = await prismaClient.usuario.create({
            data: {
                nome
            }
        })
        res.status(201).json(novoUsuario)
    }catch (err: any){
        res.status(500).json({
            err: 'erro ao fazer o cadastro',
            detalhe: err.message 
        })
    }
})


app.listen(port,
    () => {
        console.log(`Servidor rodando na porta ${port}`)
    }
)