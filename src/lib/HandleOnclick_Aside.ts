
import type { feeds } from "../types/types";
import { FetchAdditions } from "./FetchAdditions";
import { sorting } from "./Sorting";
 export async function handleOnclickGategroy(categoryName:string,url:string) {
    const request:feeds[]=await FetchAdditions(url);
    if (Array.isArray(request)) 
    {
        const item:feeds[]=request.filter((item)=>{
            return item.Categoryname===categoryName
        })  

        return sorting([...item])
    }


   


  console.log("failed request")
  return
  }

 export async function handleOnclickGroup(url:string) {
    const request:feeds[]=await FetchAdditions(url);
    if (Array.isArray(request)) 
    {
        return sorting([...request])
    }
  console.log("failed request")
  return
  }
