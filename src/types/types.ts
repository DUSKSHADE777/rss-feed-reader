export type Items = "All" | "Saved";
export type PatternType = "Normal" | "Reversed" | "grid";
export type selectedCategory = "Feed" | "Digest" | "Discover";
export type Theme = "Dark" | "Light";
export interface feeds {
  title: string;
  link: string;
  date: string;
  Time_ago: string;
  author: string;
  guid: string;
  description: string;
  sourceName: string;
  Categoryname: string;
  imageSrc: string;
  imageAlt: string;
}

export interface Category {
  name: string;
  feeds: feeds[];
}
export type FeedGroup = {
  name: string;
  url: string;
  pinned: boolean;
  sections: Category[];
};
