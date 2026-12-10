import type { FeedGroup, feeds } from "../types/types";
import { RecountingNew } from "./IsNew";
export function MarkAllRead(FeedMark: feeds[], groupRecount: FeedGroup[]) {

  const links = new Set(FeedMark.map((a) => a.link));


  FeedMark.forEach((a) => {
    a.Modernity = "Old";
  });
    groupRecount.forEach((g) =>
    g.sections.forEach((s) =>
      s.feeds.forEach((f) => {
        if (links.has(f.link)) f.Modernity = "Old";
      })
    )
  );
  const result = RecountingNew(groupRecount);

  return { result, FeedMark };
}
