import type { FeedGroup } from "../types/types";
import { getUrlFeed, key } from "./ٍSavedFeeds";
export function Pin(Pin: boolean, Sourcename: string, Aside: FeedGroup[]):FeedGroup[]{
  const oldLS = getUrlFeed();
  console.log("Pin called:", Sourcename, Aside.map(i => i.name))
  if (!Pin) {
    const firstItemLS = oldLS.find((n) => Sourcename === n.Sourcename);
    const restItemsLS = oldLS.filter((n) => {
      return Sourcename !== n.Sourcename;
    });
    console.log(localStorage.getItem(key))
    if (firstItemLS) {

      const newLS = [{ ...firstItemLS, pinned: true }, ...restItemsLS];
      localStorage.setItem(key, JSON.stringify(newLS));
    }
console.log(localStorage.getItem(key))
    const firstItem = Aside.find((i) => Sourcename === i.name);
    const restItems = Aside.filter((i) => {
      return Sourcename !== i.name;
    });
    if (firstItem) {
      
      const newItems = [{ ...firstItem, pinned: true }, ...restItems];
      return newItems;
    }
  } else {
    const lastItemLS = oldLS.find((n) => Sourcename === n.Sourcename);
    const restItemsLS = oldLS.filter((n) => {
      return Sourcename !== n.Sourcename;
    });
    if (lastItemLS) {
      const newLS = [...restItemsLS, { ...lastItemLS, pinned:false}];
      localStorage.setItem(key, JSON.stringify(newLS));
    }

    const lastItem = Aside.find((i) => Sourcename === i.name);
    const restItems = Aside.filter((i) => {
      return Sourcename !== i.name;
    });

    if (lastItem) {
        
      const newItems = [...restItems, { ...lastItem, pinned: false }];
      return newItems;
    }
  }
  return Aside
}
