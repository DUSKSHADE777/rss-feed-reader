import logo_DM from "../assets/images/logo_Dark_mode.png";
import logo_LM from "../assets/images/logo_light_mode.png";
import { useTheme } from "../hooks/useTheme";
import type { feeds, selectedCategory } from "../types/types";
import { Search } from "../lib/Search";

type HeaderProps = {
  Section: selectedCategory;
  UserInput: string;
  UploadIsOpen: boolean;
  setSection: React.Dispatch<React.SetStateAction<selectedCategory>>;
  setUserInput: React.Dispatch<React.SetStateAction<string>>;
  setUploadIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  Feed: feeds[];
};

export function Header({
  Section,
  UserInput,
  UploadIsOpen,
  setSection,
  setUserInput,
  setUploadIsOpen,
  Feed,
}: HeaderProps) {
  const { DLmode, toggleTheme } = useTheme();

  return (
    <header>
      <div className="H-div-1">
        <img
          src={DLmode === "Light" ? logo_LM : logo_DM}
          onClick={() => {
            toggleTheme();
          }}
          alt="logo-icon"
          className="logo"
          width={48}
          height={48}
        />
        <h1>Frontpage</h1>
        <button
          type="button"
          onClick={() => {
            setSection("Feed");
          }}
          className={`Section-statue ${Section === "Feed" ? "Selected" : ""}`}
        >
          Feed
        </button>
        <button
          type="button"
          onClick={() => {
            setSection("Digest");
          }}
          className={`Section-statue ${Section === "Digest" ? "Selected" : ""}`}
        >
          Digest
        </button>
        <button
          type="button"
          onClick={() => {
            setSection("Discover");
          }}
          className={`Section-statue ${Section === "Discover" ? "Selected" : ""}`}
        >
          Discover
        </button>
      </div>
      <div className="H-div-2">
        <div className="Searching-div">
          <input
            type="text"
            name="Search-bar"
            id="Search"
            placeholder="Search articles"
            value={UserInput}
            onChange={(e) => {
              setUserInput(e.target.value);
              Search(e.target.value, Feed);
            }}
          />
          <label htmlFor="Search" className="Search-label">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#6e7681"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-search preview-icon"
            >
              <path d="m21 21-4.34-4.34" />
              <circle cx="11" cy="11" r="8" />
            </svg>
          </label>
        </div>
        <button
          type="button"
          onClick={() => {
            setUploadIsOpen(!UploadIsOpen);
          }}
          className="upload"
        >
          +
        </button>
        <button type="button" onClick={() => {}} className="profile">
          {"MS"}
        </button>
      </div>
    </header>
  );
}
