export async function UnsaveFeedSQL(link:string)
{
const result=await fetch ("/api/saved-feeds",{
    method:"DELETE",
    headers :{"Content-Type":"application/json"},
    body :JSON.stringify({link})
})
    
const data=await result.json()
return { status: result.status, data }
}