import type { FeedGroup, feeds } from "../types/types";
export function IsNew(Feed:feeds[],lastvisite:number|null )

{
    const lastVisit=lastvisite
Feed.forEach((item)=>{
const itemDate=new Date(item.date).getTime()

if(lastVisit!==null)
{
    if(itemDate>lastVisit)
    {
        item.Modernity="New"
    }
    else{
        item.Modernity="Old"
    }
}})

return {Feed}
}
export function RecountingNew(Group:FeedGroup[])
{
let totalNew=0
Group.forEach((element )=> {
let newInGroup=0
element.sections.forEach((section)=>{
    let newInSection=0
    section.feeds.forEach((item)=>{
        if(item.Modernity==="New")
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