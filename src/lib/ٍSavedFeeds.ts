import type { FeedGroup, feeds } from "../types/types";


export const key = "Links";
export function setUrlFeed(
  url: string,
  Sourcename: string,
  pinned: boolean,
  newNumber: number,
) {
  const current = getUrlFeed();
  const newItem = { url, Sourcename, pinned, newNumber };
  const update = [...current, newItem];
  localStorage.setItem(key, JSON.stringify(update));
}

export function getUrlFeed() {
  try {
    const savedLinks = localStorage.getItem(key);
    if (savedLinks !== null) {
      const TOJSON: {
        url: string;
        Sourcename: string;
        pinned: boolean;
        newNumber: number;
      }[] = JSON.parse(savedLinks);
      return TOJSON;
    } else {
      throw new Error();
    }
  } catch (error) {
    return [];
  }
}
export function RemoveUrlFeed(
  Sourcename: string,
  Aside: FeedGroup[],
  FeedCards: feeds[],
) {
  //local storage
  const current: { url: string; Sourcename: string }[] = getUrlFeed();
  localStorage.removeItem(key);
  const update = current.filter((item: { url: string; Sourcename: string }) => {
    return item.Sourcename !== Sourcename;
  });
  localStorage.setItem(key, JSON.stringify(update));
  //CATEGORIES sidebar
  const item1 = Aside.filter((item) => {
    return item.name !== Sourcename;
  });
  //Feed cards
  const item2 = FeedCards.filter((item) => {
    return item.sourceName !== Sourcename;
  });

  return { item1, item2 };
}

export const key2 = "LastVisit";

export function saveLastVisit() {
  const current: number = Date.now();
  localStorage.setItem(key2, JSON.stringify(current));
}

export function getLastVisit() {
  try {
    const savedLinks = localStorage.getItem(key2);

    if (savedLinks !== null) {
      const TOJSON: number = JSON.parse(savedLinks);
      if (typeof TOJSON === "number") {
        return TOJSON;
      }
      return null;
    }
    return null;
  } catch (error) {
    return null;
  }
}






export const key3 = "Feed";

export function saveFeed(Feed: feeds[]) {
  const current = getSavedFeed();
      const update = [...current, ...Feed];
      localStorage.setItem(key3, JSON.stringify(update));

}

export function getSavedFeed() {
  try {
    const savedFeeds = localStorage.getItem(key3);
    if (savedFeeds !== null) {
      const TOJSON: feeds[] = JSON.parse(savedFeeds);
      return TOJSON;
    } else {
      throw new Error();
    }
  } catch (error) {
    return [];
  }
}

export function Unsave(FeedCard: feeds) {
  //local storage
  const current:feeds[]= getSavedFeed();

  localStorage.removeItem(key3);
  const update = current.filter((item) => {return item.link!== FeedCard.link;})
    saveFeed(update)
    return null;
  }






  const key4="authPromptSeen"
export function markAuthPromptSeen() {
  try { localStorage.setItem(key4, String(Date.now())) }
  catch {  }
}

export function hasAuthPromptSeen() {
  try { return localStorage.getItem(key4) !== null }
  catch { return true } 
}