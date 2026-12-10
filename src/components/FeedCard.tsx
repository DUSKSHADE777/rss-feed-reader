import { Search } from "../lib/Search";
import { getColorByName } from "../lib/getColorByName";
import type { PatternType, feeds } from "../types/types";

type FeedCardProps = {
  Pattern: PatternType;
  UserInput: string;
  Feed: feeds[];
  totalNew:number
};

export function FeedCard({
  Pattern,
  UserInput,
  Feed,
  totalNew,
}: FeedCardProps) {
  return (
    <section className={`margin-control ${totalNew>0?"":"extended"}`}>
    <div
      className={`feeds-display ${Pattern ==="grid" ? "change2BY2" : ""}`}
    >
      {/*===================all feeds here==========================*/}
      {Search(UserInput,Feed).map((item: feeds, index) => (
        <div className="normal_Design" key={index}>
          <div>
            <p className="category-title">
              <span
                className="category-dot"
                style={{ backgroundColor: getColorByName(item.author) }}
              />
              {item.author !== "" && (
                <span
                  className="feeds-dot"
                  style={{ backgroundColor: getColorByName(item.author) }}
                >
                  {item.author.charAt(0).toUpperCase()}
                </span>
              )}
              {item.author} .{" "}
              {item.date !== ""
                ? new Date(item.date).toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "short",
                  }) + "  /  "
                : ""}
              {item.Time_ago !== "" ? item.Time_ago : ""}
            </p>
          </div>
          <a href={item.link} target="_blank" rel="noopener noreferrer" className={`title-Link`}>{item.title}</a>
          <div className={`displayMode ${Pattern ==="grid" ? "change2BY2" : ""}`}>
{item.imageSrc&&<div className={`img-feedCard ${Pattern ==="grid" ? "change2BY2" : ""}`}>
          <img src={item.imageSrc} alt={item.imageAlt} />
          </div>}
          <pre className={`feed-description`}>{item.description.length>450?item.description.substring(0,item.description.substring(0,450).lastIndexOf(" ")):item.description}</pre>
           </div>

          {item.guid !== "" && (
            <a
              href={item.guid}
              rel="noopener noreferrer"
              className={`guid`}
              style={{
                color: getColorByName(item.guid),
                backgroundColor: `color-mix(in srgb, ${getColorByName(item.guid)} 15%, transparent)`,
              }}
            >
              Read more
            </a>
          )}
          <p
            className="Categoryname"
            style={{
              color: getColorByName(item.Categoryname),
              backgroundColor: `color-mix(in srgb, ${getColorByName(item.Categoryname)} 15%, transparent)`,
            }}
          >
            {item.Categoryname}
          </p>
                    {item.sourceName !== "" && (
            <p
              className={`sourceName`}
              style={{
                color: getColorByName(item.sourceName),
                backgroundColor: `color-mix(in srgb, ${getColorByName(item.sourceName)} 15%, transparent)`,
              }}
            >
              {item.sourceName}
            </p>
                
          )}
          {item.Modernity==="New"&&<p className="New-FeedCard">{item.Modernity==="New"?"New":""}</p>}
        </div>
      ))}
    </div>
    </section>

  );
}
