import express from "express"
import { userMiddleware } from "../middlewares/userMiddleware"

import {RoomSchema} from "@repo/common/types"
import { prismaClient } from "@repo/database/client"
export const roomRouter = express.Router()


roomRouter.post("/",userMiddleware, async function(req,res){

    const parsedData = RoomSchema.safeParse(req.body)

    if (!parsedData.success) {
        res.send({
            error:"Incorrect Format",
            message: parsedData.error.issues[0]?.message
        })
        return
    }



    //@ts-ignore
    const userId = parseInt(req.userId)

    try {
        
            const room = await  prismaClient.room.create({
        data:{
            slug: parsedData.data.name,
            adminId:userId
        }
    })

    console.log(room);
    
    res.send({
        message: {
            roomName : room.slug,
            adminId : (room.adminId)
        }
    })

    return

    } catch (error) {
        
        res.status(404).send({
            error:"internal server error",
            message: "room already exist"
        })

        return
    }


})




roomRouter.get("/:slug",userMiddleware, async (req, res) => {
    const slug = req.params.slug;
    const room = await prismaClient.room.findFirst({
        where: {
            slug
        }
    });

    if (!room) {
       res.send({
        message:"room not found"
       }) 
    }

    res.json({
        room
    })
})



