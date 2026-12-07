import type { Category, feeds } from "../types/types";


export function FormingRevers(array:feeds[],SourceName:string,url:string,pinned:boolean,NewNumber:number)
{
  const Addition: Category[] = [];
   
  for (let i = 0; i < array.length; i++) {
    let exists = false;

    for (let j = 0; j < Addition.length; j++) {
      if (array[i].Categoryname === Addition[j].name) {
        exists = true;
      }
    }

    if (!exists) {
      Addition.push({ name: array[i].Categoryname, feeds: [], newNumber:NewNumber});
    }
  }
    
        for(let i=0;i<Addition.length;i++)
    {
        for(let j=0;j<array.length;j++)
        {
            if(array[j].Categoryname===Addition[i].name)
            {
             Addition[i].feeds.push(array[j])
            }
        }
    }
   console.log(Addition)
   return {
  name: SourceName || "",
  url:url,
  pinned:pinned,
  sections: Addition,
  newNumber:NewNumber,
};
}