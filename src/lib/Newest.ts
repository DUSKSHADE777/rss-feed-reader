import { sorting } from "./Sorting";
import type {PatternType,feeds} from "../types/types"
export  function Newest(orderby:PatternType,Feed:feeds[]) {

  const recentItems = Feed.filter((item) => {
    const itemTime = new Date(item.date).getTime();
    return Date.now() - itemTime <= 24 * 60 * 60 * 1000;
  });

  return sorting(recentItems, orderby);
}
