
import type { AuthResponse } from "../types/types";
export async function SignUp(email:string,password:string)
{try {
        const res=await fetch ("/api/signup",{
        method:"POST",
        headers :{"Content-Type": "application/json"},
        body :JSON.stringify({email,password})
    })
    const data:AuthResponse=await res.json();

    return {status: res.status,data:data}
} catch (error) {
    console.error(error)
    return {status:500,data:{error:"Server error"}}
}
}