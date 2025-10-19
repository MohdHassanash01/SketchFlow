"use client"

import { ws_url } from "@/config";

import { useEffect, useState } from "react";
import Canvas from "./Canvas";

export function RoomCanvas({roomId}:{roomId:string}){


    const [socket, setSocket] = useState<WebSocket>()

    useEffect(() => {

        const ws = new WebSocket(`${ws_url}?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjMiLCJpYXQiOjE3NTY1MzU3MjV9.6d7Ctbly8TdRWSR1HjQAu_wE081heeRk4z3iLOET7tc`)

        ws.onopen = () => {
            setSocket(ws)

            const data = JSON.stringify({
 type:"join",
              roomId
            })

            ws.send(data)
        }

    },[])





    if (!socket) {
        return <div>
            <p>Connecting to server.....</p>
        </div>
    }

     return (
    <>
  <Canvas roomId={roomId} socket={socket} />
     </>
  )

}