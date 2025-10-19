
import {z} from "zod"

   export const requiredSignupObject = z.object({
        email: z.string()
        .nonempty({message:"Email is required"})
        .min(6, { message: "Email must be at least 6 characters long" })
        .max(50, { message: "Email must be less than 320 characters" })
        .email({ message: "Please enter a valid email address" }),

        
             password: z.string()
             .nonempty({ message: "Password is required"})
        .min(5, { message: "Password must be at least 5 characters long"})
        .max(20, { message: "Password must be less than 20 characters" }) 
        .refine(
            (value) => /[A-Z]/.test(value), 
            { message: "Password must contain at least one uppercase letter" }
          )
          .refine(
            (value) => /[a-z]/.test(value), 
            { message: "Password must contain at least one lowercase letter" }
          )
          .refine((value) => /[0-9]/.test(value), {
            message: "Password must contain at least one number"
        })

    })


       export const requiredSigninObject = z.object({
   
    email:z.string()
    .nonempty({ message: "Email is required" })
        .min(6, { message: "Email must be at least 6 characters long" })
        .max(320, { message: "Email must be less than 320 characters" })
        .email({ message: "Please enter a valid email address" }),

        password: z.string()
             .nonempty({ message: "Password is required" })
        .min(5, { message: "Password must be at least 5 characters long"})
        .max(20, { message: "Password must be less than 20 characters" }) 
     

    })


    export const RoomSchema = z.object({
        name:z.string().min(3).max(10)
    })