import { AllItem } from "./FetchAllItems";
import { sorting } from "./Sorting";
import type {PatternType,FeedGroup} from "../types/types"
export async function Newest(orderby:PatternType,currentFeeds:FeedGroup[]) {

  const items =await AllItem(orderby,currentFeeds)

  const recentItems = items.filter((item) => {
    const itemTime = new Date(item.date).getTime();
    return Date.now() - itemTime <= 24 * 60 * 60 * 1000;
  });

  return sorting(recentItems, orderby);
}
