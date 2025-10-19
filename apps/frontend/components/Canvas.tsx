import { initDraw } from '@/draw'

import React, { useEffect, useRef, useState } from 'react'
import IconsButton from './Icons';
import { BrushCleaning, Circle, Pencil, RectangleHorizontal } from 'lucide-react';

type shape = "circle" | "rect" | "pencil" | "clear"

export default function Canvas({roomId,socket}:{roomId: string, socket:WebSocket}) {

        const canvasRef = useRef<HTMLCanvasElement>(null) 
        const [selectedTool, setSelectedToll] = useState<shape>("rect")

    const [size, setSize] = useState({ width: 0, height: 0 });
    
useEffect(() => {
  const handleResize = () => {
    setSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });
  };

  handleResize(); // set initial size
  window.addEventListener("resize", handleResize);

  return () => window.removeEventListener("resize", handleResize);
}, []);


        useEffect(() => {

         if (canvasRef.current) {
                 const canvas = canvasRef.current
          
            initDraw(canvas,roomId,socket)
         }

    },[canvasRef])


    useEffect(() => {
      // @ts-ignore
      window.selectedTool = selectedTool
    },[selectedTool])

  return  (
    <>
<div className='h-screen overflow-hidden '>

    <canvas  

      width={size.width}
      height={size.height}
      ref={canvasRef} className=' bg-black fixed top-0 left-0 w-screen h-screen box-border '>

      </canvas>
    
    <TopBar selectedTool={selectedTool} setSelectedToll={setSelectedToll}/>
        

</div>
    

    </>
  )  
}


function TopBar({selectedTool,setSelectedToll}:{
  selectedTool:shape,
  setSelectedToll: (s:shape) => void
}){
  return     <div className='absolute top-2 left-50 text-white px-9 py-3  rounded-lg flex gap-10 bg-[#ac7adb]'>

<IconsButton 
activated={selectedTool === "pencil"} 
icon={<Pencil/>} 
onClick={() => setSelectedToll("pencil")
}></IconsButton>

<IconsButton 
activated={selectedTool === "circle"}
icon={<Circle/>} 
onClick={() => setSelectedToll("circle")
}></IconsButton>

<IconsButton 
activated={selectedTool === "rect"}
icon={<RectangleHorizontal/>} 
onClick={() => setSelectedToll("rect")
}></IconsButton>

<IconsButton
activated={selectedTool === "clear"}
icon={<BrushCleaning/>} 
onClick={() => setSelectedToll("clear")
}></IconsButton>

            </div>
}