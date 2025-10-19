
import { NextFunction, Request, Response } from "express"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"

dotenv.config()

import { JWT_SECRET } from "@repo/backend-common/config"


if (!JWT_SECRET) {
    throw new Error('JWT_SECRET is not defined in environment variables');
}

export function userMiddleware(req: Request,res: Response,next: NextFunction){

    const token = req.headers.token as string
    if (!token) {

         res.send({
            message:"token is required...."
        })

        return
    }

    try {
        const decodedInformation = jwt.verify(token,JWT_SECRET as string)
        // @ts-ignore
        req.userId = decodedInformation.id 

        next()
    } catch (error: any) {

        res.status(401).send({
            message:"Invalid or expired token",
            error: error.message
        })

        return
    }

}
