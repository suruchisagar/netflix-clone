import express, { type Request, type Response } from 'express'

const app= express();

app.get('/', (req: Request,res: Response)=>{
    res.send("hello kuttu")
})

app.listen(3001, ()=>{
    console.log("server is running on 3001")
})


