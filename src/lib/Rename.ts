import type { FeedGroup } from "../types/types";
import { getUrlFeed, key } from "./ٍSavedFeeds";
export function Rename(
  selected: FeedGroup[],
  SourceName: string,
  RenameInput: string,
) {
  let update: FeedGroup[] = selected;
  let statue: string;

  if (!RenameInput.length) {
    statue = "This field is empty.";
    return { update, statue };
  }
  if (RenameInput.length < 3) {
    statue = "Too short should be  3 characters at least.";
    return { update, statue };
  }

  const FindName = selected.find((item) => item.name === RenameInput);
  if (FindName) {
    statue = "This name is already exist in your list.";
    return { update, statue };
  }

  update = selected.map((item) =>
    item.name === SourceName ? { ...item, name: RenameInput } : item,
  );
  statue = "ok";

  const current = getUrlFeed();
  const FindNameLS = current.map((item) =>
  item.Sourcename === SourceName ? { ...item, Sourcename: RenameInput } : item,);
  localStorage.setItem(key, JSON.stringify(FindNameLS));

  return { update, statue };
}
