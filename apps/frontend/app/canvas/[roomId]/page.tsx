
"use client"

import { RoomCanvas } from '@/components/RoomCanvas';
import { useParams } from 'next/navigation';




export default   function Page() {

 const params = useParams(); // ✅ works in client components
  const roomId = params.roomId as string; // typecast

  console.log("roomid", roomId);


return <RoomCanvas roomId={roomId}/>

 
}
