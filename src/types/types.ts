export type Items = "All" | "Saved"| "Other";
export type PatternType = "Normal" | "Reversed" | "grid";
export type selectedCategory = "Feed" | "Digest" | "Discover";
export type Theme = "Dark" | "Light";
export type   modernity="New" | "Old";
export type AuthResponse = { ok?: boolean; error?: string };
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
  Modernity:modernity;
  saved:boolean;

}

export interface Category {
  name: string;
  newNumber:number;
  feeds: feeds[];
}
export type FeedGroup = {
  name: string;
  url: string;
  pinned: boolean;
  sections: Category[];
  newNumber:number;

};

export type FeedGroupSQL = {
    sourcename:string;

  url: string;
  pinned: boolean;
};