type AuthResponse = { ok?: boolean; error?: string };
export async function LogIn(email:string,password:string) 
{
const res=await fetch ("/api/login",{
    method :"POST",
    headers:{"Content-Type": "application/json"},
    body :JSON.stringify({email,password})
})    
const data:AuthResponse=await  res.json()
return {status:res.status,data}
}