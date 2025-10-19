import React, { ReactNode } from 'react'

export default function IconsButton({
    icon,
    onClick,
    activated
}:{
    icon:ReactNode,
    activated: boolean
    onClick:() => void
}) {
  return (
    <div 
    onClick={onClick}
    className={`pointer rounded-xl bg-black border-white px-2 py-1  hover:bg-purple-900 border-2 hover:border-purple-500 ${activated?"text-red-500":"text-white"}`}>
      {icon}
    </div>
  )
}


