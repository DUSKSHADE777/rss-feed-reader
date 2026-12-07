
import { Forming } from "./Forming";
export const FetchAdditions = async (url:string) => {
  try {
    const res = await fetch(`/api/rss?url=${encodeURIComponent(url)}`);

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const text = await res.text();
    const doc = new DOMParser().parseFromString(text, "text/xml");

    
    const items = doc.querySelectorAll("item, entry");
    const sourceName= doc.querySelector("channel > title")?.textContent.trim()

    console.log(items)
    
    const articles= Forming(items,sourceName);
    console.log(articles)
    return articles;

  } catch (error) {
    console.log(error);
    throw error


    
  }
};
