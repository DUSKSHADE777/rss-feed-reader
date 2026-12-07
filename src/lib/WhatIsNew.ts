import { getFeeds } from "./ٍSavedFeeds"
import type { feeds, FeedGroup } from "../types/types"
export function WhatIsNew(feeds: feeds[], group: FeedGroup[]) {
  const current = getFeeds();

  const newFeeds = feeds.map((item) => {
    const isSaved = current.some((savedItem) => savedItem.title === item.title);
    
    if (!isSaved) {
      item.Modernity = "New";
    } else {
      item.Modernity = "Old";
    }
    return item;
  });

  // 2. تحديث مصفوفة الـ group
  const newGroup = group.map((groupItem) => {
    let groupNewNumber = 0;

    groupItem.sections.forEach((section) => { 
      let sectionNewNumber = 0;

      section.feeds.forEach((feed) => { 
        const isSaved = current.some((savedItem) => savedItem.title === feed.title);
        
        feed.Modernity = isSaved ? "Old" : "New";

        if (!isSaved) {
          sectionNewNumber++;
        }
      });

      section.newNumber = sectionNewNumber;
      
      groupNewNumber += sectionNewNumber;
    });

    groupItem.newNumber = groupNewNumber;

    return groupItem;
  });

  return { newFeeds, newGroup };
}