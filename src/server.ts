import express, {Request, Response} from 'express'

const app = express()
const port = process.env.PORT || 3000

app.get('/teste', (req: Request, res: Response) => {
    res.json({message: 'Servidor on'})
})

app.listen(port,
    () => {
        console.log(`Servidor rodando na porta ${port}`)
    }
)