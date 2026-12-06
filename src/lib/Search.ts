import type { feeds } from "../types/types";  
 export function Search(UserInput: string,array:feeds[]) {
    const displayedFeeds = array.filter((item) => {
      const query = UserInput.toLowerCase().trim();
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.sourceName.toLowerCase().includes(query)
      );
    });
    if (displayedFeeds.length && UserInput.length) {
      return displayedFeeds;
    } else if (!UserInput.length) {
      return array;
    } else {
      console.log("no results found");
      return displayedFeeds;
    }
  }