"use client"
import  { useEffect, useState } from 'react'
import { useSocket } from '../hooks/useSocket'

export default function ChatRoomClient({
    messages,
    id
}:{
    messages:{message: string[]}[],
    id: string
}) {

    const [chats, setchat] = useState(messages)
    const {socket, loading} = useSocket()
        const [currentMessage, setCurrentMessage] = useState("");

    useEffect(() => {

        if (socket && !loading) {

            socket.send(JSON.stringify({
                type:"join",
                roomId:id
            }))

    socket.onmessage = (event) => {
    const parseData = JSON.parse(event.data)

        if (parseData.type === "chat") {
                  setchat(c => [...c, {message: parseData.message}])  
                }
            }
        }

    },[socket, loading, id])

    return <div>


     <div className="flex flex-col justify-center items-center gap-5 bg-black w-full h-screen ">
      
   
<div className="w-[70%] h-[90vh] lg:w-[40%] border-2 rounded-lg p-5 flex flex-col gap-5 border-green-500">

  <div className="bg-slate-900 flex justify-between py-2 px-5 rounded-md">
    <h1 className="text-2xl font-semibold text-center text-green-500">
      roomID : <span className="text-red-400">{}</span>
    </h1>

    <button 
      className="bg-red-400 px-4 rounded-md text-white font-semibold"
    >
      Exit
    </button>
  </div>

  {/* Chat Messages - Improved container */}
  <div className="flex-1 overflow-y-auto pr-1 flex flex-col py-5">
   
{chats.map((m,i) => <div key={i}>{m.message}</div>)}


  </div>

  <div className="w-full flex">
 <input 
 className='flex-1 border-1 pl-5 pr-4 py-1 rounded '
 type="text" value={currentMessage} onChange={e => {
            setCurrentMessage(e.target.value);
        }}></input>

        
        <button
        className='px-2 border rounded'
        onClick={() => {
            socket?.send(JSON.stringify({
                type: "chat",
                roomId: id,
                message: currentMessage
            }))

            setCurrentMessage("");
        }}>Send message</button>
  </div>
</div>



    </div>

    </div>
}
