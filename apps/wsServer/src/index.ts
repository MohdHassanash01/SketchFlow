import dotenv from "dotenv";
dotenv.config();

import { WebSocket, WebSocketServer } from "ws";
import jwt from "jsonwebtoken"
import {prismaClient} from  "@repo/database/client"
import {JWT_SECRET} from "@repo/backend-common/config"

console.log("JWT_SECRET : ",JWT_SECRET);


const PORT = Number(process.env.PORT)


const wss = new WebSocketServer({port:PORT});

console.log("web socket server is running on PORT ",PORT);

interface UserI {
    ws: WebSocket,
    rooms : string[]
    userId : string
}

const users:UserI[] = []

function checkUser(token: string): string | null {

    console.log("token :",token);
    
  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    console.log("decoded information : ", decoded);
    

    if (typeof decoded == "string") {
      return null;
    }

    if (!decoded || !decoded.id) {
      return null;
    }

    return decoded.id;
  } catch(e) {
    return null;
  }
}


wss.on("connection",function(socket, req){

    const url = req.url 
// ws://localhost:3000?token=122jencjdnc
// ["ws://localhost:3000","token=122jencjdnc"]
    if (!url) {
        return
    }

    const queryParams = new URLSearchParams(url.split("?")[1])
    const token = queryParams.get("token") || ""
    if (!token) {
        socket.send("token is required")
        
    }


     const userId = checkUser(token)
    console.log("userId : ", userId);
    
     if (userId == null) {
        socket.send("Invalid token");
        socket.close()
        return
     }

    socket.send("hello from server")
    console.log("user connected successfully...");

users.push({
    userId,
    rooms: [],
    ws : socket
})

    socket.on("message", async function(data){
        const parseData = JSON.parse(data as unknown as string) // {type: "join",roomId: 1}

console.log("parsedata : ",parseData);

        // join schema....

//     {
//     "type":"join",
//     "roomId":"red"
//      }

if (parseData.type === "join") {
    
    const user = users.find(x => x.ws === socket)
    user?.rooms.push(parseData.roomId)
}



if (parseData.type === "leave") {
    
    const user = users.find(x => x.ws === socket)
    if (!user) {
        return
    }

    user.rooms = user?.rooms.filter(x => x === parseData.room)

}


// chat schema 

// {
//     "type":"chat",
//     "roomId":"red",
//     "message":"hii there"
// }

if (parseData.type === "chat") {
 
    const roomId = parseData.roomId
    const message = parseData.message

        await prismaClient.chat.create({
        data:{
           roomId: Number(roomId),
           message,
           userId: parseInt(userId)
        }
    })

    users.forEach(user => {
        if (user.rooms.includes(roomId)) {
            user.ws.send(JSON.stringify({
                type:"chat",
                message : message,
                roomId
            }))
        }
    })
   


}


    })

})