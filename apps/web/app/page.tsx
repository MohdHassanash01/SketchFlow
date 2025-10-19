"use client"
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'


export default function page() {

  const [roomId, setRoomId] = useState("")

  const router = useRouter()

  return (

    <div className='w-full h-screen bg-black flex justify-center '>


<div className='mt-20 border-2 p-10 h-fit flex gap-5 rounded-lg'>

<input 
onChange={(e) => setRoomId(e.target.value)}
type="text"placeholder='enter your room'  
className='pl-5 pr-15 py-2 border-1 rounded-lg'/>

<button
onClick={() => router.push(`/room/${roomId}`)}
className='border-1 py-2 rounded-lg px-2'>Join room</button>

</div>


    </div>
  )
}
