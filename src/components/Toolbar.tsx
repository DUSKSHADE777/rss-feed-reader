import type { FeedGroup, PatternType, feeds } from "../types/types";
import { sorting } from "../lib/Sorting";
import { Newest } from "../lib/Newest";
import { Refresh } from "../lib/RefreshFeeds";
import { MarkAllRead } from "../SQL/MarkAllRead";
import { IsNew, RecountingNew } from "../lib/IsNew";
import { useState } from "react";
type ToolbarProps = {
  setPattern: React.Dispatch<React.SetStateAction<PatternType>>;
  setFeed: React.Dispatch<React.SetStateAction<feeds[]>>;
  setSelected: React.Dispatch<React.SetStateAction<FeedGroup[]>>;
  Pattern: PatternType;
  selected: FeedGroup[];
  totalNew: number;
  setTotalNew: React.Dispatch<React.SetStateAction<number>>;
  Feed: feeds[];
  lastVisit: Date | null;
  readOperator: boolean;
  setReadOperator: React.Dispatch<React.SetStateAction<boolean>>;
};

export function Toolbar({
  setPattern,
  setFeed,
  Pattern,
  selected,
  setSelected,
  totalNew,
  setTotalNew,
  Feed,
  lastVisit,
  readOperator,
  setReadOperator
}: ToolbarProps) {
  const [ErrorConnection, setErrorConnection] = useState<string>("");

  return (
    <section>
      <div className="M-S1-div-1">
        <p className="unread-num">
          <b>{}</b>
          {}
        </p>
        <div className="N-R-M-div">
          <div className="pattern-displaying-statue">
            <button
              type="button"
              onClick={() => {
                setFeed((prev) => [...sorting(prev, "Normal")]);
                setPattern("Normal");
              }}
              className={`pattern-displaying ${Pattern === "Normal" ? "Selected" : ""}`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke={Pattern === "Normal" ? "#58a6ff" : "#8b949e"}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-list-sort-descending preview-icon"
              >
                <path d="M15 12H3" />
                <path d="M3 5h18" />
                <path d="M9 19H3" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => {
                setFeed((prev) => [...sorting(prev, "Reversed")]);
                setPattern("Reversed");
              }}
              className={`pattern-displaying ${Pattern === "Reversed" ? "Selected" : ""}`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke={Pattern === "Reversed" ? "#58a6ff" : "#8b949e"}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-list-sort-ascending preview-icon"
              >
                <path d="M3 19h18" />
                <path d="M15 12H3" />
                <path d="M9 5H3" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => {
                setPattern("grid");
              }}
              className={`pattern-displaying ${Pattern === "grid" ? "Selected" : ""}`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke={Pattern === "grid" ? "#58a6ff" : "#8b949e"}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-layout-grid preview-icon"
              >
                <rect width="7" height="7" x="3" y="3" rx="1" />
                <rect width="7" height="7" x="14" y="3" rx="1" />
                <rect width="7" height="7" x="14" y="14" rx="1" />
                <rect width="7" height="7" x="3" y="14" rx="1" />
              </svg>
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              const rect = Newest(Pattern, Feed);
              setFeed(rect);
            }}
            className="N-R-M"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-list-filter-plus preview-icon"
            >
              <path d="M12 5H2" />
              <path d="M6 12h12" />
              <path d="M9 19h6" />
              <path d="M16 5h6" />
              <path d="M19 8V2" />
            </svg>
            Newest
          </button>
          <button
            type="button"
            onClick={() => {
              Refresh().then((current) => {
                if (current.status === 200) {
                  const result = IsNew(current.feed, lastVisit);
                  setFeed(result.Feed);

                  const rect = RecountingNew(current.aside);

                  setSelected(rect.Group);
                  setTotalNew(rect.totalNew);
                  setErrorConnection("");
                } else {
                  setErrorConnection(
                    current.status === 401 ? "Please log in" : "Network Error",
                  );
                }
              });
            }}
            className="N-R-M"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-refresh-ccw preview-icon"
            >
              <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
              <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
              <path d="M16 16h5v5" />
            </svg>
            Refresh
          </button>
          <button
            type="button"
            onClick={async () => {
              await MarkAllRead(Feed);
              setReadOperator(!readOperator)
            }}
            className="N-R-M"
          >
            Mark all read
          </button>
        </div>
      </div>

      {totalNew > 0 && (
        <div className="M-S1-div-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-move-up preview-icon"
          >
            <path d="M8 6L12 2L16 6" />
            <path d="M12 2V22" />
          </svg>
          <p>
            {" "}
            <b className="total-New">{totalNew}</b> new items since your last
            visit
          </p>
        </div>
      )}
    </section>
  );
}
