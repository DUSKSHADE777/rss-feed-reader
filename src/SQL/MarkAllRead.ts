import { SetReadFeedsSQL } from "./ SetReadFeedsSQL";
import type { feeds } from "../types/types";
export async function MarkAllRead(FeedMark: feeds[]) {
  const links = Array.from(new Set(FeedMark.map((a) => a.link)));
  try {
    const data = await Promise.all(links.map((l) => SetReadFeedsSQL(l)));
    if (data.some((i) => i.status !== 200)) return { status: 500 };
    return { status: 200 };
  } catch (error) {
    console.error(error);
    return { status: 500 };
  }
}
