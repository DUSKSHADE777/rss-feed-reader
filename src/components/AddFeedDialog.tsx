import { useState } from "react";
import { FetchAdditions } from "../lib/FetchAdditions";
import type { feeds, FeedGroup } from "../types/types";
import { FormingRevers } from "../lib/FormingRevers";
import { GetFeedGroupSQL } from "../SQL/GetFeedGroupSQL";
import { SetFeedGroupSQL } from "../SQL/SetFeedGroupSQL";
type UploadLinkProps = {
  onAdd: (url: string) => Promise<string>;
  setUploadIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  UploadIsOpen: boolean;
  setFeed: React.Dispatch<React.SetStateAction<feeds[]>>;
  setSelected: React.Dispatch<React.SetStateAction<FeedGroup[]>>;
};

export function UploadLink({
  onAdd,
  setUploadIsOpen,
  UploadIsOpen,
  setFeed,
  setSelected,
}: UploadLinkProps) {
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    let parsed: URL;
    try {
      parsed = new URL(value.trim());
    } catch {
      setStatus("error");
      setError("invalid link");
      return;
    }
    if (!["http:", "https:"].includes(parsed.protocol)) {
      setStatus("error");
      setError("should start with http:// or https://");
      return;
    }

    setStatus("loading");
    setError("");

    const ok = await onAdd(parsed.toString()); //fetching

    if (!ok.length) {
      //checking if is ok
      setStatus("error");
      setError("RSS/Atom ");
      return;
    }

    const currentFeed = await FetchAdditions(ok);
    if (currentFeed.length === 0) {
      setStatus("error");
      setError("Couldn't load any articles from this feed");
      return;
    }
    const lsArray = (await GetFeedGroupSQL()) ?? { status: 404, data: [] };
    if (lsArray.status === 200) {
      const check: boolean = lsArray.data.some((items) => items.url === ok);
      if (check) {
        setStatus("error");
        setError("This Link is already exist");
        return;
      }
      const AsideForming = FormingRevers(
        currentFeed,
        currentFeed[0].sourceName,
        ok,
        false,
      );
      const SQLstatus = await SetFeedGroupSQL(
        AsideForming.url,
        AsideForming.name,
        AsideForming.pinned,
      );
      if (SQLstatus.status === 200) {
        setUploadIsOpen(false);
        setFeed((prev) => [...prev, ...currentFeed]);
        setSelected((prev) => [...prev, AsideForming]); //sidebar
        setValue("");
        setStatus("idle");
      } else {
        setError("Server error");
        setStatus("error");
      }
    } else {
      setError("Network error");
      setStatus("error");
    }
  }

  return (
    <div className={`blur-backdrop${!UploadIsOpen ? "close" : ""}`}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Add feed"
        className={`UploadLink ${!UploadIsOpen ? "close" : ""}`}
      >
        <form onSubmit={handleSubmit} className={`Add-link-form`}>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="https://site.com/feed.xml"
            disabled={status === "loading"}
            autoFocus
          />
          <div className={`form-btns`}>
            <button
              type="submit"
              disabled={status === "loading" || !value.trim()}
            >
              {status === "loading" ? " Checking..." : "Add"}
            </button>
            <button
              type="button"
              onClick={() => {
                setUploadIsOpen(false);
                setValue("");
                setError("");
              }}
            >
              Cancel
            </button>
          </div>
          {status === "error" && (
            <p role="alert" className={`alert`}>
              {error}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
