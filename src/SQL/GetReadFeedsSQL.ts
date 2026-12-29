export async function GetReadFeedsSQL()
{
    try {
         const result=await fetch("/api/read-feeds");
    if(!result.ok)
    {
        return {status:result.status,data:[]}
    }
    const data:{link:string}[]=await result.json()??[]
    return {status:result.status,data:data}   

    } catch (error) {
        console.error(error);
        return {status:500,data:[]}
    }

}