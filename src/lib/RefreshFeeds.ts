import { FetchAdditions } from "./FetchAdditions"
import type { FeedGroup, FeedGroupSQL, feeds } from "../types/types"
import { sorting } from "./Sorting"
import { FormingRevers } from "./FormingRevers"
import { GetFeedGroupSQL } from "../SQL/GetFeedGroupSQL"
export async function  Refresh()
{   


    const requests: Promise<feeds[] | undefined>[] = []
    const rect= await GetFeedGroupSQL();
    if(rect.status!==200)
     return {feed:[],aside:[], status:rect.status}
    const savedLinks:FeedGroupSQL[]=rect.data??[]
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
        aside.push(FormingRevers(articles,savedLinks[i].sourcename,savedLinks[i].url,savedLinks[i].pinned))
      }
    }


  const items= results.flatMap((result) => result ?? []);
  const feed:feeds[]=sorting(items)
  return {feed:feed,aside:aside,status:rect.status}
}