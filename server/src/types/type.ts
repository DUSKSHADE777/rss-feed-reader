
export interface FeedSQL {
  title: string;
  link: string;
  publishedAt: string;
  author: string;
  guid: string;
  description: string;
  sourceName: string;
  categoryName: string;
  imageSrc: string;
  imageAlt: string;

}
export type FeedGroupSQL = {
  sourcename:string;
  url: string;
  pinned: boolean;
};

