import { useState, useEffect } from "react";
import { GetSavedFeedSQL } from "../lib/GetSavedFeedSQL";
import { Search } from "../lib/Search";
import { SetSavedFeedSQL } from "../lib/SetSavedFeedSQL";
import { UnsaveFeedSQL } from "../lib/UnsaveFeedSQL";
import { getColorByName } from "../lib/getColorByName";
import type { FeedGroup, Items, PatternType, feeds } from "../types/types";
import { SetReadFeedsSQL } from "../lib/ SetReadFeedsSQL";
import { RecountingNew } from "../lib/IsNew";
import { GetReadFeedsSQL } from "../lib/GetReadFeedsSQL";

type FeedCardProps = {
  Pattern: PatternType;
  UserInput: string;
  Feed: feeds[];
  setFeed: React.Dispatch<React.SetStateAction<feeds[]>>;
  totalNew: number;
  Items: Items;
  selected: FeedGroup[];
  setSelected: React.Dispatch<React.SetStateAction<FeedGroup[]>>;
  setTotalNew: React.Dispatch<React.SetStateAction<number>>;
};

export function FeedCard({
  Pattern,
  UserInput,
  Feed,
  totalNew,
  Items,
  selected,
  setSelected,
  setTotalNew,
  setFeed,
}: FeedCardProps) {
  const [saveOperator, setSaveOperator] = useState<boolean>(true);
  const [savedFeeds, setSavedFeeds] = useState<feeds[]>([]);

  const [readFeeds, setReadFeeds] = useState<{ link: string }[]>([]);
  const [readOperator, setReadOperator] = useState<boolean>(true);

  useEffect(() => {
    async function load() {
      const saved = await GetSavedFeedSQL();
      setSavedFeeds(saved);
    }
    load();
  }, [saveOperator]);
  useEffect(() => {
    async function load() {
      const read = await GetReadFeedsSQL();
      setReadFeeds(read);
    }
    load();
  }, [readOperator]);

  function checkSaved(item: feeds): boolean {
    return savedFeeds.some((savedItem) => savedItem.link === item.link);
  }
  function CheckRead(link: string): boolean {
    return readFeeds.some((item) => item.link === link);
  }
  return (
    <section className={`margin-control ${totalNew > 0 ? "" : "extended"}`}>
      <div
        className={`feeds-display ${Pattern === "grid" ? "change2BY2" : ""}`}
      >
        {/*===================all feeds here==========================*/}
        {Search(UserInput, Feed).map((item: feeds, index) => (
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
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`title-Link`}
            >
              {item.title}
            </a>
            <div
              className={`displayMode ${Pattern === "grid" ? "change2BY2" : ""}`}
            >
              {item.imageSrc && (
                <div
                  className={`img-feedCard ${Pattern === "grid" ? "change2BY2" : ""}`}
                >
                  <img src={item.imageSrc} alt={item.imageAlt} />
                </div>
              )}
              <pre className={`feed-description`}>
                {item.description.length > 450
                  ? item.description.substring(
                      0,
                      item.description.substring(0, 450).lastIndexOf(" "),
                    )
                  : item.description}
              </pre>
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
          <div className="card-options-div">
            {Items !== "Saved" && (
              <button
                type="button"
                className={`save-unsave ${checkSaved(item) ? "Selected" : ""}`}
                disabled={checkSaved(item)}
                onClick={() => {
                  SetSavedFeedSQL(item);

                  setSaveOperator(!saveOperator);
                }}
              >
                {checkSaved(item) ? "Saved" : "Save"}
                {checkSaved(item) ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12.5 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10.2a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V12" />
                    <path d="M16 13H8a1 1 0 0 0-1 1v7" />
                    <path d="M19 22v-6" />
                    <path d="M22 19h-6" />
                    <path d="M7 3v4a1 1 0 0 0 1 1h7" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                  </svg>
                )}
              </button>
            )}
            {Items === "Saved" && (
              <button
                type="button"
                className="save-unsave"
                onClick={() => {
                  UnsaveFeedSQL(item.link);
                  setSaveOperator(!saveOperator);
                  setFeed((prev) =>
                    prev.filter((f) => {
                      return f.link !== item.link;
                    }),
                  );
                }}
              >
                <p>unsave</p>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 19v1a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5" />
                  <path d="m2 2 20 20" />
                  <path d="M8.656 3H17a2 2 0 0 1 2 2v8.344" />
                </svg>
              </button>
            )}
            <button
              type="button"
              className={`read-btn ${CheckRead(item.link)?"has-read" : ""}`}
              disabled={CheckRead(item.link)}
              onClick={() => {
                SetReadFeedsSQL(item.link);
                RecountingNew(selected).then((newNumbers) => {
                  setSelected(newNumbers.Group);
                  setTotalNew(newNumbers.totalNew);
                  setReadOperator(!readOperator);
                });
              }}
            >
              <span>{CheckRead(item.link) ? "has read" : "mark as read"}</span>
              {CheckRead(item.link) && (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
                  <path d="m9 9.5 2 2 4-4" />
                </svg>
              )}
            </button>

            </div>
            {item.Modernity === "New" && (
              <p className="New-FeedCard">
                {item.Modernity === "New" ? "New" : ""}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
