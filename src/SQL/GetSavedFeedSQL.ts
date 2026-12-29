import type { feeds } from "../types/types";
import { GetHoursAgo } from "../lib/GetHoursAgo";
export async function GetSavedFeedSQL() {
  try {
      const res = await fetch("/api/saved-feeds");
  if (!res.ok) return {status:res.status,data:[]};
  const data = (await res.json()) ?? [];
  const result: feeds[] = [];
  for (let i = 0; i < data.length; i++) {
    let current: feeds = {
      title: data[i].title,
      link: data[i].link,
      date: data[i].publishedAt||"",
      author: data[i].author||"",
      guid: data[i].guid||"",
      description: data[i].description||"",
      sourceName: data[i].sourceName,
      Categoryname: data[i].categoryName||"",
      imageSrc: data[i].imageSrc||"",
      imageAlt: data[i].imageAlt||"",
      Modernity: "Old",
      saved: true,
      Time_ago: GetHoursAgo(data[i].publishedAt),
    };
    result.push(current);
  }

  return {status:res.status,data:result};
  } catch (error) {
    console.error(error);
    return {status:500,data:[]};
  }

}
