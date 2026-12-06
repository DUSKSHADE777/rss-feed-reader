import { GetHoursAgo } from "./GetHoursAgo";

export function Forming(
  array: NodeListOf<Element>,
  sourceName?: string,
  Categoryname?: string,
) {
  const article = Array.from(array).map((item) => {
    const rawDescription =
      item.querySelector("description, summary")?.textContent || "";
    const descDoc = new DOMParser().parseFromString(
      rawDescription,
      "text/html",
    );

    const firstParagraph = descDoc.body?.textContent?.trim() || "";

    const image = descDoc.querySelector("img,url");
    const imageSrc = image?.getAttribute("src") || "";
    const imageAlt = image?.getAttribute("alt") || "";

    const date = item.querySelector("pubDate, published")?.textContent || "";

    return {
      title: item.querySelector("title")?.textContent || "",
      link: item.querySelector("link")?.textContent || "",
      date: date,
      Time_ago: GetHoursAgo(date),
      author: item.querySelector("creator, author")?.textContent || "",
      guid: item.querySelector("guid")?.textContent || "",
      description: firstParagraph,
      sourceName:item.querySelector("credit")?.textContent  || sourceName || "",
      imageSrc: imageSrc,
      imageAlt: imageAlt,
      Categoryname:
      Categoryname || item.querySelector("category")?.textContent || "",
    };
  });
  return article;
}
