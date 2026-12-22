import type { FeedGroupSQL } from "../types/types";

export async function GetFeedGroupSQL(): Promise<FeedGroupSQL[]| undefined> {
  const result = await fetch("/api/feed-group");
  if (!result.ok) {
    return []
  }
  const data = await result.json();
  return data;
}
