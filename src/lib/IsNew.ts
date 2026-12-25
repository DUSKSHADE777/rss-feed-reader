import type { FeedGroup, feeds } from "../types/types";
import { GetFeedGroupSQL } from "./GetFeedGroupSQL";
import { GetReadFeedsSQL } from "./GetReadFeedsSQL";
export function IsNew(Feed:feeds[],lastVisit:Date|null )
{
    console.log(lastVisit)
    if(lastVisit===null)
        {
          Feed.forEach((item) => { item.Modernity = "Old"; });
          return { Feed };
        }
    const Visit=lastVisit.getTime()
Feed.forEach((item)=>{
const itemDate=new Date(item.date).getTime()
    if(itemDate>Visit)
    {
        item.Modernity="New"
    }
    else{
        item.Modernity="Old"
    }
})

return {Feed}
}
export async function RecountingNew(Group:FeedGroup[])
{
const data=await GetReadFeedsSQL()
let totalNew=0
Group.forEach((element )=> {
let newInGroup=0
element.sections.forEach((section)=>{
    let newInSection=0
    section.feeds.forEach((f)=>{
      const check=data.some((item)=>item.link===f.link)
        if(f.Modernity==="New"&&!check)
        {
            newInSection++
        }
    })
  section.newNumber=newInSection
  newInGroup+=newInSection
})
element.newNumber=newInGroup
totalNew+=newInGroup
})
return {Group,totalNew}
}