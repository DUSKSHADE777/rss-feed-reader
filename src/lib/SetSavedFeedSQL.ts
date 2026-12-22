import type { feeds } from "../types/types";

export async function SetSavedFeedSQL(feed: feeds) {
  const res = await fetch("/api/saved-feeds", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: feed.title,
      link: feed.link,
      publishedAt: feed.date,
      author: feed.author,
      guid: feed.guid,
      description: feed.description,
      sourceName: feed.sourceName,
      categoryName: feed.Categoryname,
      imageSrc: feed.imageSrc,
      imageAlt: feed.imageAlt,
    }),
  });
  const data =await res.json();
  return { data };
}
