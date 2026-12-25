export async function GetReadFeedsSQL()
{
    const result=await fetch("/api/read-Feeds");

    const data:{link:string}[]=await result.json()??[]
    return data
}