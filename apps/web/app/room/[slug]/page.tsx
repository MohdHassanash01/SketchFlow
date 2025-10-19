import React from 'react'
import axios from 'axios'
import { backend_URL } from '../../config'
import ChatRoom from '../../../components/ChatRoom'

async function getRoomId(slug:string) {
  const res =  await axios.get(`${backend_URL}/api/v1/room/${slug}`)

  console.log("data : ",res.data);
  
   return res.data.room.id
}


export default async function page({params}:{
    params:{
       slug:string 
    }
}) {

  const parsedParams = (await params)
  const slug = parsedParams.slug
  const roomId = await getRoomId(slug)

  return (

<>
<ChatRoom id={roomId}></ChatRoom>
</>

  )
}
