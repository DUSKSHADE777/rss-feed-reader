import { useState, useEffect } from "react";
import { getColorByName } from "../lib/getColorByName";
import type { Items, feeds, FeedGroup } from "../types/types";
import { Pin } from "../SQL/Pin";
import { RenameComponent } from "./Rename";
import { sorting } from "../lib/Sorting";
import { GetSavedFeedSQL } from "../SQL/GetSavedFeedSQL";
import { DeleteFeedGroupSQL } from "../SQL/DeleteFeedGroupSQL";
type AsideProps = {
  setFeed: React.Dispatch<React.SetStateAction<feeds[]>>;
  setItems: React.Dispatch<React.SetStateAction<Items>>;
  Items: Items;
  selected: FeedGroup[];
  setSelected: React.Dispatch<React.SetStateAction<FeedGroup[]>>;
};

export function Aside({
  setFeed,
  setItems,
  Items,
  selected,
  setSelected,
}: AsideProps) {
  const [openCategories, setOpenCategories] = useState<boolean[]>(() =>
    new Array(selected.length).fill(false),
  );
  const [MoreOptions, setMoreOptions] = useState<boolean[]>(() =>
    new Array(selected.length).fill(false),
  );
  const [ErrorConnection, setErrorConnection] = useState<string>("");
  const [OpenRename, setOpenRename] = useState<boolean>(false);
  const anyMenuOpen = MoreOptions.some(Boolean);
  const [selectedGroupUrl, setSelectedGroupUrl] = useState<string>("");
  useEffect(() => {
    setOpenCategories(() => new Array(selected.length).fill(false));
    setMoreOptions(() => new Array(selected.length).fill(false));
  }, [selected.length]);

  useEffect(() => {
    function handler(e: MouseEvent) {
      const target = e.target as Element;
      if (target.closest(".options-list, .more-Option-onclick")) return;
      setMoreOptions((prev) => prev.map(() => false));
      setOpenRename(false);
    }

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  async function handleSaved() {
    const current = await GetSavedFeedSQL();
    if (current.status === 200) {
      setFeed(sorting(current.data));
      setErrorConnection("");
    } else {
      setErrorConnection("Network error");
    }
    
    // for selection css
    setItems("Saved");
    // to close all lists
    setSelectedGroupUrl("");
    setOpenCategories((prev) => prev.map(() => false));
  }

  return (
    <aside>
      <button
        type="button"
        onClick={() => {
          setItems("All");
          setFeed(
            sorting(
              selected.flatMap((g) => g.sections.flatMap((s) => s.feeds)),
            ),
          );
          setSelectedGroupUrl("");
          setOpenCategories((prev) => prev.map(() => false));
        }}
        className={`aside-btn ${Items === "All" ? "Selected" : ""}`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke={Items === "All" ? "#58a6ff" : "#8b949e"}
          strokeLinejoin="round"
          className="lucide lucide-book-text preview-icon"
        >
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
          <path d="M8 11h8" />
          <path d="M8 7h6" />
        </svg>{" "}
        <span className="All-saved">
          <p>All Items</p>
          <p>{}</p>
        </span>
      </button>
      <button
        type="button"
        onClick={async() => {
         await handleSaved();
        }}
        className={`aside-btn ${Items === "Saved" ? "Selected" : ""}`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke={Items === "Saved" ? "#58a6ff" : "#8b949e"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-bookmark preview-icon"
        >
          <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
        </svg>{" "}
        <span className="All-saved">
          <p>Saved Items</p>
        </span>
      </button>
      <hr />
      <p className="CATEGORIES">CATEGORIES</p>
      <div className="aside-scroll">
        <nav>
          {selected.map((group: FeedGroup, groupIndex: number) => (
            <div
              key={group.name}
              className={`category-group ${selectedGroupUrl === group.url ? "Selected" : ""}`}
              onClick={(e) => {
                setFeed(sorting(group.sections.flatMap((s) => s.feeds)));
                e.stopPropagation();
                setSelectedGroupUrl(group.url);
                setItems("Other");
              }}
            >
              <div className="category-title-div">
                <p className="category-title">
                  <span
                    className="category-dot"
                    style={{ backgroundColor: getColorByName(group.name) }}
                  />
                  {group.name}
                </p>
                <div className={`more-options-div`}>
                  {selected[groupIndex].newNumber > 0 && (
                    <p>{selected[groupIndex].newNumber}</p>
                  )}
                  {group.pinned && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`pin-svg`}
                    >
                      <path d="M12 17v5" />
                      <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
                    </svg>
                  )}
                  <button
                    onClick={() => {
                      setOpenCategories((prev) =>
                        prev.map((isOpen, idx) =>
                          idx === groupIndex ? !isOpen : isOpen,
                        ),
                      );
                    }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`drop-menu-onclick ${openCategories[groupIndex] ? "flip" : ""}`}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>

                  <button
                    type="button"
                    className={"more-Option-onclick"}
                    disabled={anyMenuOpen && !MoreOptions[groupIndex]}
                    onClick={() => {
                      setMoreOptions((prev) =>
                        prev.map((_, idx) =>
                          idx === groupIndex ? true : false,
                        ),
                      );
                    }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="1" />
                      <circle cx="19" cy="12" r="1" />
                      <circle cx="5" cy="12" r="1" />
                    </svg>
                  </button>

                  <div
                    className={`options-list ${MoreOptions[groupIndex] ? "Open" : ""}`}
                  >
                    {OpenRename ? (
                      <RenameComponent
                        OpenRename={OpenRename}
                        setOpenRename={setOpenRename}
                        setSelected={setSelected}
                        setMoreOptions={setMoreOptions}
                        url={group.url}
                      />
                    ) : (
                      <div>
                        <button
                          type="button"
                          className={`options-list-btn`}
                          onClick={async () => {
                            const { status } = await Pin(
                              group.pinned,
                              group.url,
                            );

                            if (status === 200) {
                              setSelected((prev) =>
                                prev
                                  .map((item) =>
                                    item.url === group.url
                                      ? { ...item, pinned: !item.pinned }
                                      : item,
                                  )
                                  .sort(
                                    (a, b) =>
                                      Number(b.pinned) - Number(a.pinned),
                                  ),
                              );
                            }

                            setMoreOptions((item) => item.map(() => false));
                          }}
                        >
                          <p>{!group.pinned ? "Pin" : "Pin-off"}</p>
                          {!group.pinned ? (
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M12 17v5" />
                              <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
                            </svg>
                          ) : (
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="#ffffff"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M12 17v5" />
                              <path d="M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89" />
                              <path d="m2 2 20 20" />
                              <path d="M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11" />
                            </svg>
                          )}
                        </button>
                        <button
                          type="button"
                          className={`options-list-btn`}
                          onClick={() => {
                            setOpenRename(true);
                          }}
                        >
                          <p>Rename</p>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M13 21h8" />
                            <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
                          </svg>
                        </button>
                        <hr />
                        <button
                          type="button"
                          className={`options-list-Delete`}
                          onClick={async () => {
                            const rect = await DeleteFeedGroupSQL(group.url);
                            if (rect.status === 200) {
                              setSelected((prev) =>
                                prev.filter((item) => item.url !== group.url),
                              );
                              setFeed((prev) =>
                                prev.filter(
                                  (item) => item.sourceName !== group.name,
                                ),
                              );
                              setErrorConnection("");
                            } else {
                              setErrorConnection(
                                rect.data.error ??
                                  "Server error connection ,check your network & try again",
                              );
                            }
                          }}
                        >
                          <p>Delete</p>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#ffffff"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M10 11v6" />
                            <path d="M14 11v6" />
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                            <path d="M3 6h18" />
                            <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div
                className={`feeds-wrapper ${openCategories[groupIndex] ? "open" : ""}`}
              >
                <ul
                  className={`ul-feeds ${openCategories[groupIndex] ? "open" : ""}`}
                >
                  {group.sections.map((category) => (
                    <li
                      key={category.name}
                      className={`li-feed ${selectedGroupUrl === category.name ? "Selected" : ""}`}
                      onClick={(e) => {
                        setFeed(sorting([...category.feeds]));
                        e.stopPropagation();
                        setSelectedGroupUrl(category.name);
                      }}
                    >
                      <span
                        className="feeds-dot"
                        style={{
                          backgroundColor: getColorByName(category.name),
                        }}
                      >
                        {category.name.charAt(0).toUpperCase()}
                      </span>

                      <p className={`feed-title`}>
                        {category.name.length > 12
                          ? category.name.substring(0, 12) + "..."
                          : category.name}
                      </p>
                      {category.name.length > 12 && (
                        <p className={`feed-title-rest`}>{category.name}</p>
                      )}

                      {category.newNumber > 0 && (
                        <p className="new-items-count">{category.newNumber}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </nav>
      </div>

      <hr />
      <p className="feed-statue">{/*for feeds statue*/}</p>
    </aside>
  );
}
