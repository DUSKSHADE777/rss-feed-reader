import type { FeedGroup, feeds } from "../types/types";
import { SetReadFeedsSQL } from "./ SetReadFeedsSQL";
import { RecountingNew } from "./IsNew";
export async function MarkAllRead(FeedMark: feeds[], groupRecount: FeedGroup[]) {

  const links = new Set(FeedMark.map((a) => a.link));


  FeedMark.forEach((a) => {
    a.Modernity = "Old";
  });
    groupRecount.forEach((g) =>
    g.sections.forEach((s) =>
      s.feeds.forEach((f) => {
        if (links.has(f.link))
          {
            f.Modernity = "Old";
            SetReadFeedsSQL(f.link)
          } 
      })
    )
  );
  const result =await RecountingNew(groupRecount);

  return { result, FeedMark };
}
