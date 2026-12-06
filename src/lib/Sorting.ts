import type { feeds } from "../types/types";
import type {PatternType} from "../types/types"
export function sorting(array:feeds[], orderby: PatternType="Normal") {
    if (orderby === "Normal"||orderby==="grid") {
      const sortedFeeds1 = [...array].sort((a, b) => {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      });
      return sortedFeeds1;
    } else {
      const sortedFeeds2 = [...array].sort((a, b) => {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      });
      return sortedFeeds2;
    }
  }