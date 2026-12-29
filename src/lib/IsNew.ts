import type { FeedGroup, feeds } from "../types/types";
export function IsNew(Feed: feeds[], lastVisit: Date | null) {
  console.log(lastVisit);
  if (lastVisit === null) {
    Feed.forEach((item) => {
      item.Modernity = "Old";
    });
    return { Feed };
  }
  const Visit = lastVisit.getTime();
  Feed.forEach((item) => {
    const itemDate = new Date(item.date).getTime();
    if (itemDate > Visit) {
      item.Modernity = "New";
    } else {
      item.Modernity = "Old";
    }
  });

  return { Feed };
}
export  function RecountingNew(Group: FeedGroup[]) {
  let totalNew = 0;
  Group.forEach((element) => {
    let newInGroup = 0;
    element.sections.forEach((section) => {
      let newInSection = 0;
      section.feeds.forEach((f) => {
        if (f.Modernity === "New") newInSection++;    
      });
      section.newNumber = newInSection;
      newInGroup += newInSection;
    });
    element.newNumber = newInGroup;
    totalNew += newInGroup;
  });
  return { Group, totalNew,};
}
