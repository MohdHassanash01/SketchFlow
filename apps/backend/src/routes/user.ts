import dotenv from "dotenv";
dotenv.config(); 

import express from "express"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import {prismaClient} from  "@repo/database/client"
import {JWT_SECRET } from "@repo/backend-common/config"
import {requiredSignupObject, requiredSigninObject} from "@repo/common/types"

console.log("secret : ",JWT_SECRET);

export const userRouter = express.Router()


userRouter.post("/signup", async function(req,res){

    console.log("req : ",req.body);
    
    const result = requiredSignupObject.safeParse(req.body)

    if (!result.success) {
        res.send({
            error:"Incorrect Format",
            message: result.error.issues[0]?.message
        })
        return
    }

    const {email, password} = result.data

        try {

       const existuser = await prismaClient.user.findFirst({
           where: { email }
        })

        if (existuser) {
              res.status(403).send({
                message:"user is already exists in our database",
                success: false
            })

            return
        }

        const hashedPassword = await bcrypt.hash(password,10)

        const user = await  prismaClient.user.create({
          data: {  email,
            password:hashedPassword
          }
        })


const token = jwt.sign({ id: user.id.toString() }, JWT_SECRET as string, {
    expiresIn: "7d"
  })


        if (user) {
             res.status(200).send({
                message:"signed up successfully...",
                token,
                success: true
            })

            return
        }
        
    } catch (error:any) {
        
        console.error(error);  // Log the error for debugging

       res.status(500).send({
        error:`Internal server error `,
        message: error.message,
        success: false
       }) 

    }
})



userRouter.post("/signin", async function(req,res){
  
    console.log(req.method, req.url);

    const result = requiredSigninObject.safeParse(req.body)
    
    if (!result.success) {
         res.status(411).send({
            error:"Validation Format", 
            message:result.error.issues[0]?.message 
        })

        return
    }

    const { email, password} = result.data

    try {

       const user = await prismaClient.user.findFirst({
           where: { email }
        })

        if (!user) {
         res.status(403).send({
                message:"User does not exist. Please sign up first"
            })

            return
        }

        const passwordMatch = await bcrypt.compare(password, user.password)

        if (passwordMatch) {

            const token = jwt.sign({
                id: user.id.toString()
            },JWT_SECRET as string)

             res.status(200).send({
                message:"successflly sign in....",
                user,
                token,
                success:true
            })

            
        }else{

             res.status(500).send({
                message:"your credentials is incorrect...",
                success: false
            })

            return

        }
        
    } catch (error:any) {
        
        console.error(error);  // Log the error for debugging

       res.status(500).send({
        error:`Internal server error `,
        message: error.message,
        success: false
       }) 
       
    }
    
})