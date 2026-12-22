import type { AuthResponse } from "../types/types"

async function PinFetching(value:boolean,url:string)
{
  const result = await fetch("/api/feed-group/pin",{
    method:"PUT",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      url:url,
      value:value
    })
  })
  const data:AuthResponse= await result.json()
  return {status:result.status,data}
}
export async function Pin(Pin: boolean, url: string){
  return PinFetching(!Pin,url)
}
