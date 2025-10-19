import { HTTP_BACKEND } from "@/config";
import axios from "axios"

type Shapes = {
    type: "rect";
    x: number;
    y: number;
    width: number;
    height: number;
} | {
    type: "circle";
    centerX: number;
    centerY: number;
    radius: number;
} | {
    type: "pencil";
    startX: number;
    startY: number;
    endX: number;
    endY: number;
}


export async  function initDraw(canvas:HTMLCanvasElement,roomId:string,socket:WebSocket){

    // eslint-disable-next-line prefer-const
    let existingShap: Shapes[] = await getExistingShapes(roomId)
      const ctx = canvas.getContext("2d")
                    if (!ctx) {
                    return 
                }

  

    socket.onmessage = (event) => {
        const message = JSON.parse(event.data)
        if (message.type == "chat") {
            const parseShape = JSON.parse(message.message)
            existingShap.push(parseShape.shape)
            clearCanvas(existingShap,canvas,ctx)
        }
    }            
       

            clearCanvas(existingShap,canvas, ctx)    

            let clicked = false
            let startX = 0
            let startY = 0


const handleMouseDown = (e: MouseEvent) => {
    clicked = true
    console.log("down", e.clientX, e.clientY);
    startX = e.clientX
    startY = e.clientY
  };
  

  const handleMouseUp = (e: MouseEvent) => {
    clicked = false
    // console.log("up", e.clientX, e.clientY);
    const width = e.clientX - startX
    const height = e.clientY - startY

    // @ts-ignore
    const selectedTool = window.selectedTool

    let shape: Shapes | null = null
    if (selectedTool === "rect") {

        shape = {
         
        type: "rect",
        x: startX,
        y: startY,
        height,
        width
    }
        
    }else if(selectedTool === "circle"){

      const radius = Math.max(width, height) / 2
       shape = {
        type: "circle",
        radius: radius,
        centerX: startX + width / 2,
        centerY: startY + height / 2,
        
    }
       

    }

    if(!shape) return 
 
    existingShap.push(shape)



    socket.send(JSON.stringify({
        type:"chat",
        message:JSON.stringify({
            shape
        }),
        roomId
    }))

  };


  const handleMouseMove = (e: MouseEvent) => {
    if (clicked) {
        console.log("move", e.clientX, e.clientY);
        const width = e.clientX - startX
        const height = e.clientY - startY

clearCanvas(existingShap,canvas, ctx)       
        ctx.strokeStyle = "rgba(255,255, 255)"
        //@ts-ignore
        const selectedTool = window.selectedTool
        if (selectedTool === "rect") {
          ctx.strokeRect(startX, startY, width, height);
        }else if (selectedTool === "circle") {
          
          const centerX = startX + width / 2
          const centerY = startY + height / 2

          const radius = Math.max(width,height) / 2
ctx.beginPath()
ctx.arc(centerX,centerY, radius,0, Math.PI * 2)
ctx.stroke()
ctx.closePath()
        }
        
      
    }
    
  };

  canvas.addEventListener("mousedown", handleMouseDown);
  canvas.addEventListener("mouseup", handleMouseUp);
  canvas.addEventListener("mousemove", handleMouseMove)
           
        }



        function clearCanvas(existingShap: Shapes[],canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D,){

           ctx.setTransform(1, 0, 0, 1, 0, 0); // reset
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "rgba(0, 0, 0)";

    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();


    existingShap.map((shape) => {
        if (shape.type === "rect") {
            ctx.strokeStyle = "rgba(255, 255, 255)"
            ctx.strokeRect(shape.x, shape.y, shape.width, shape.height);
        } else if (shape.type === "circle") {

            ctx.beginPath();
            ctx.arc(shape.centerX, shape.centerY, shape.radius, 0, Math.PI * 2);
            ctx.stroke();
            ctx.closePath();                
        }
    })

        }



        async function getExistingShapes(roomId: string) {
    const res = await axios.get(`${HTTP_BACKEND}/chat/${roomId}`);
    const messages = res.data.messages;
console.log(messages);

    const shapes = messages.map((x: {message: string}) => {
        const messageData = JSON.parse(x.message)
        return messageData.shape;
    })





    return shapes;
}