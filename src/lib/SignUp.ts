
import type { AuthResponse } from "../types/types";
export async function SignUp(email:string,password:string)
{
    const res=await fetch ("/api/signup",{
        method:"POST",
        headers :{"Content-Type": "application/json"},
        body :JSON.stringify({email,password})
    })
    const data:AuthResponse=await res.json();

    return {status: res.status,data}
}