import express, { type Request, type Response } from 'express'
import {prisma} from '@repo/db'
import dotenv from 'dotenv'

dotenv.config()
const app= express();

console.log(process.env.DATABASE_URL)

app.use(express.json())

app.get('/', (req: Request,res: Response)=>{
    res.send("hello kuttu")
})

app.post('/signup', async(req:Request, res:Response)=>{
    const email=req.body.email;
    const password= req.body.password;
    console.log(email + password)

    const user = await prisma.user.create({
        data: {
            email: email,
            password: password
        }
    })

    res.status(200).json(user)
})

app.listen(3001, ()=>{
    console.log("server is running on 3001")
})


