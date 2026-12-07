import {getUrlFeed} from "./ٍSavedFeeds"
import { FetchAdditions } from "./FetchAdditions"
import type { FeedGroup, feeds } from "../types/types"
import { sorting } from "./Sorting"
import { FormingRevers } from "./FormingRevers"
import { WhatIsNew } from "./WhatIsNew"
export async function  Refresh()
{   


    const requests: Promise<feeds[] | undefined>[] = []
    const savedLinks=getUrlFeed()
    for(let i=0;i<savedLinks.length;i++)
    {
      requests.push(FetchAdditions(savedLinks[i].url))
    }
    
    const results = await Promise.all(requests);


    const aside:FeedGroup[]=[]
    for(let i=0;i<savedLinks.length;i++)
    {
      const articles = results[i];
      if(articles){
        aside.push(FormingRevers(articles,savedLinks[i].Sourcename,savedLinks[i].url,savedLinks[i].pinned,savedLinks[i].newNumber))
      }
    }


  const items= results.flatMap((result) => result ?? []);
  const feeds:feeds[]=sorting(items)
   const { newFeeds, newGroup }=WhatIsNew(feeds,aside)
  return { newFeeds, newGroup }
}