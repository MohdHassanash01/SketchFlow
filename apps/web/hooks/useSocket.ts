import { useEffect, useState } from "react"
import { ws_url } from "../app/config"

export function useSocket(){
    const [loading, setLoading] = useState(true)
    const [socket, setSocket] = useState<WebSocket>()

    useEffect(() => {

        const ws = new WebSocket(`${ws_url}?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjEiLCJpYXQiOjE3NTYyMzQ1NTR9.KSQAo49dW1X4gHvO789MjjQKn9J2AAvATvPun3YPO1w`)

        ws.onopen = () => {
            setLoading(false)
            setSocket(ws)
        }
    },[])

    return { 
    socket,
    loading
}}