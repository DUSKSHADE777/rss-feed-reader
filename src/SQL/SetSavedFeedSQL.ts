import type { AuthResponse, feeds } from "../types/types";
export async function SetSavedFeedSQL(feed: feeds) {
  try {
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
    const data: AuthResponse = await res.json();
    return { status: res.status, data: data };
  } catch (error) {
    console.error(error);
    return { status: 500, data: { error: "Server error" } };
  }
}
