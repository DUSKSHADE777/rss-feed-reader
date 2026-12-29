import { useState, useEffect } from "react";
import "./style/App.css";
import "./style/Aside.css";
import "./style/Header.css";
import "./style/Main.css";
import "./style/Footer.css";
import "./style/AddFeedDialog.css";
import "./style/SignInUp.css";

import type {
  FeedGroup,
  Items,
  PatternType,
  feeds,
  selectedCategory,
} from "./types/types";

import { ValidateFeed } from "./lib/ValidateFeed";
import { Refresh } from "./lib/RefreshFeeds";
import { hasAuthPromptSeen, markAuthPromptSeen } from "./lib/ٍSavedFeeds";
import { IsNew, RecountingNew } from "./lib/IsNew";
import { LogOut } from "./SQL/LogOut";
import { Aside } from "./components/Aside";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { FeedCard } from "./components/FeedCard";
import { Toolbar } from "./components/Toolbar";
import { UploadLink } from "./components/AddFeedDialog";
import { SignInUp } from "./components/SignInUp";
import { GetBaseline } from "./SQL/GetBaseline";

function App() {
  const [UploadIsOpen, setUploadIsOpen] = useState<boolean>(false);
  const { onAdd } = ValidateFeed();
  const [Items, setItems] = useState<Items>("All");
  const [Pattern, setPattern] = useState<PatternType>("Normal");
  const [Section, setSection] = useState<selectedCategory>("Feed");
  const [UserInput, setUserInput] = useState<string>("");
  const [selected, setSelected] = useState<FeedGroup[]>([]);
  const [Feed, setFeed] = useState<feeds[]>([]);
  const [lastVisit, setLastVisit] = useState<Date | null>(null);
  const [totalNew, setTotalNew] = useState<number>(0);
  const [ShowAuth, setShowAuth] = useState<boolean>(() => !hasAuthPromptSeen());
  const [RefreshError, setRefreshError] = useState<string>("");
  const [readOperator, setReadOperator] = useState<boolean>(true);
  const [refreshOperator, setRefreshOperator] = useState<boolean>(true);
  async function HnadleLogOut() {
    await LogOut();
    setFeed([]);
    setSelected([]);
    setLastVisit(null);
    localStorage.removeItem("authPromptSeen");
    sessionStorage.removeItem("baseline");
  }

  useEffect(() => {
    GetBaseline().then((Visit) => {
      setLastVisit(Visit);
      Refresh().then((current) => {
        if (current.status === 200) {
          setRefreshError("");
          const result = IsNew(current.feed, Visit);
          setFeed(result.Feed);
          const rect = RecountingNew(current.aside);
          setTotalNew(rect.totalNew);
          setSelected(rect.Group);
        } else {
          setRefreshError(
            current.status === 401 ? "Please log in" : "Network Error",
          );
        }
      });
    });
  }, [refreshOperator]);

  return (
    <>
      {ShowAuth && (
        <SignInUp
          onClose={() => {
            markAuthPromptSeen();
            setShowAuth(false);

          }}

            setRefreshOperator={setRefreshOperator}
            refreshOperator={refreshOperator} 
        ></SignInUp>
      )}
      <Aside
        setFeed={setFeed}
        setItems={setItems}
        Items={Items}
        selected={selected}
        setSelected={setSelected}
      ></Aside>
      <Header
        Section={Section}
        UserInput={UserInput}
        UploadIsOpen={UploadIsOpen}
        setSection={setSection}
        setUserInput={setUserInput}
        setUploadIsOpen={setUploadIsOpen}
        Feed={Feed}
      ></Header>

      <main>
        <Toolbar
          lastVisit={lastVisit}
          setSelected={setSelected}
          setFeed={setFeed}
          setPattern={setPattern}
          Pattern={Pattern}
          selected={selected}
          totalNew={totalNew}
          setTotalNew={setTotalNew}
          Feed={Feed}
          readOperator={readOperator}
          setReadOperator={setReadOperator}
        ></Toolbar>

        <FeedCard
          Items={Items}
          Pattern={Pattern}
          UserInput={UserInput}
          Feed={Feed}
          setFeed={setFeed}
          totalNew={totalNew}
          selected={selected}
          setSelected={setSelected}
          setTotalNew={setTotalNew}
                    readOperator={readOperator}
          setReadOperator={setReadOperator}
        ></FeedCard>
      </main>
      <Footer></Footer>

      <UploadLink
        onAdd={onAdd}
        setUploadIsOpen={setUploadIsOpen}
        UploadIsOpen={UploadIsOpen}
        setFeed={setFeed}
        setSelected={setSelected}
      />
    </>
  );
}

export default App;
