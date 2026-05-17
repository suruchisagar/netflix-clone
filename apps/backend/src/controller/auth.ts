import type { Request, Response } from "express";
import { prisma } from "@repo/db";

import bcrypt from 'bcrypt'
import { authRoutes } from "../routes/auth.js";

import dotenv from 'dotenv'
dotenv.config()

import jwt from 'jsonwebtoken'

export const  signup = async(req:Request, res:Response) => {
    
    try{
        const email= req.body.email;
        const password= req.body.password;

        if(!email || !password){
            res.status(400).json({
                error: "Email and password are required"
            })
            return
        }

        const userFound = await prisma.user.findFirst({
            where:{
                email
            }
        })
        if(userFound){
            res.status(409).json({
                message: "user already exist"
            })
            return
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await prisma.user.create({
            data:{
                email: email,
                password: hashedPassword
            }
        })

        res.status(201).json({
            message: "user created successfully"
        })

    }catch(e){
        console.log("something went wrong")
    }
}

//signin
export const signin= async(req:Request, res:Response) => {

    try{
        const email= req.body.email;
        const password = req.body.password;

        if(!email || !password){
            res.status(400).json({
                error: "Email and passwords are required"
            })
            return
        }

        const userFound= await prisma.user.findFirst({
            where: {
                email
            }
        })

        if(!userFound){
            res.status(404).json({
                message: "user does not exist. Please signup first"
            })
            return
        }

        const isMatch = await bcrypt.compare(password, userFound.password);
        if(!isMatch){
            res.status(401).json({
                message: "invalid credentials"
            })
            return
        }

        const token = jwt.sign(
            {
                email: userFound.email,
                userId: userFound.id
            }, process.env.JWT_SECRET!
        )

        res.status(200).json({
            token
        })
    }catch(e){
        console.log("something went wrong")
    }
}
