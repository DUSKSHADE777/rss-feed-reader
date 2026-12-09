import type { FeedGroup, feeds } from "../types/types";
export function IsNew(Feed:feeds[],Group:FeedGroup[],lastvisite:number|null )
: {
    Feed: feeds[];
    Group: FeedGroup[];
    totalNew: number;
}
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


return {Feed,Group,totalNew}
}