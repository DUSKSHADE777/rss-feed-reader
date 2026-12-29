import type {  FeedGroupSQL } from "../types/types";

export async function GetFeedGroupSQL(){

  try {
      const result = await fetch("/api/feed-group");
  if (!result.ok) {
    return {status:result.status,data:[]}
  }
  const data :FeedGroupSQL[]= await result.json();
  return {status:result.status,data:data};
  } catch (error) {
    console.error(error);
    return {status:500,data:[]}
  }

}
