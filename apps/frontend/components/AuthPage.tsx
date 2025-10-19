import React from 'react'
import {Card} from "@repo/ui/card"

export function AuthPage({isSignin}:{
    isSignin: boolean
}) {
  return (
    <div className='w-full h-screen flex justify-center items-center'>

        <div className='p-6 m-2 bg-slate-500 rounded'>

            <div className='p-2'>
                <input type="text" placeholder='enter your email...' />
            </div>

               <div className='p-2'>
                <input type="password" placeholder='enter your password...' />
            </div>

            <div className='pt-2'>
            <button 
            onClick={() => {

            }}
            className='bg-green-200 rounded p-2'>{isSignin ? "Sign in":"Sign up"}</button>
            </div>

        </div>


        
      
    </div>
  )
}

