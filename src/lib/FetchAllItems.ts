import  {sorting} from "./Sorting";
import type { FeedGroup, feeds } from "../types/types";
import type {PatternType} from "../types/types"
export async function AllItem (orderby:PatternType,currentFeeds:FeedGroup[]){
    const requests: feeds[] = [];
    for (let i = 0; i < currentFeeds.length; i++) {
      for (let j = 0; j < currentFeeds[i].sections.length; j++) {   
        for(let k=0;k<currentFeeds[i].sections[j].feeds.length;k++)    
          requests.push(currentFeeds[i].sections[j].feeds[k])
      }
    }

  return sorting(requests,orderby)
  };