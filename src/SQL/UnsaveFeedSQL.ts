export async function UnsaveFeedSQL(link:string)
{
try {
 const result=await fetch ("/api/saved-feeds",{
    method:"DELETE",
    headers :{"Content-Type":"application/json"},
    body :JSON.stringify({link})
})
    
const data=await result.json()
return { status: result.status, data:data}   
} catch (error) {
    console.error(error);
return { status:500, data:{error:"Server error"}}   
}

}