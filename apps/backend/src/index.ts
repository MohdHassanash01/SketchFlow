import dotenv from "dotenv"
import express from "express"
import cors from "cors"

import { userRouter } from "./routes/user"
import { roomRouter } from "./routes/room"
import { prismaClient } from "@repo/database/client"
import { userMiddleware } from "./middlewares/userMiddleware"

dotenv.config()

const app = express()
const PORT = 5000

app.use(cors())
app.use(express.urlencoded({extended:true}))
app.use(express.json())


app.use((req,res,next)=> {
     console.log("Incoming request:", {
        method: req.method,
        url: req.url,
        path: req.path,
        originalUrl: req.originalUrl,
        timestamp: new Date().toISOString()
    });
    next();
})

app.use("/api/v1",userRouter)
app.use("/api/v1/room",roomRouter)

app.get("/chat/:roomId", async function(req,res){

    // console.log(req);
    

    try {
        
        const roomId = Number(req.params.roomId)
        console.log(roomId);
        
        const messages = await prismaClient.chat.findMany({
            where:{
                roomId:roomId
            },
            orderBy: {
                id:"desc"
            },
            take:100
        })

        console.log(messages);
        

        res.json({
            messages
        })

    } catch (error) {
        res.json({
            messages:[]
        })
    }

})

app.delete("/shape/:roomid",userMiddleware,function(req,res){

    const roomId = Number(req.params.roomid)
console.log("rooomId : ",roomId);

    try{

        const messages = prismaClient.chat.deleteMany({
            where:{
                roomId
            }
        })

        if (!messages) {
            res.json({
message:"messages not created yet"
            })
        }

    }catch(err){

        res.status(404).send({
            error:"internal server error",
            message: "roomId is not exist"
        })

        return
    }

})


app.listen(PORT, function(){
    console.log(`server is running on ${PORT}`);
    
})