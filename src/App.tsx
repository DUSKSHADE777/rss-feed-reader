import { useState, useRef, useEffect} from "react";
import "./style/App.css";
import "./style/Aside.css";
import "./style/Header.css";
import "./style/Main.css";
import "./style/Footer.css";
import "./style/AddFeedDialog.css";
import "./style/SignInUp.css"
import type { FeedGroup, Items, PatternType, feeds, selectedCategory } from "./types/types";
import { ValidateFeed } from "./lib/ValidateFeed";
import { Refresh } from "./lib/RefreshFeeds";
import{getLastVisit, saveLastVisit,hasAuthPromptSeen,markAuthPromptSeen}from"./lib/ٍSavedFeeds"
/*import { AllItem } from "./lib/FetchAllItems";*/
import { Aside } from "./components/Aside";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { FeedCard } from "./components/FeedCard";
import { Toolbar } from "./components/Toolbar";
import { UploadLink } from "./components/AddFeedDialog";
import { IsNew, RecountingNew } from "./lib/IsNew";
import { SignInUp } from "./components/SignInUp";
function App() {
  //Upload
  const [UploadIsOpen, setUploadIsOpen] = useState<boolean>(false);
  const { onAdd } = ValidateFeed();
  const [Items, setItems] = useState<Items>("All");
  const [Pattern, setPattern] = useState<PatternType>("Normal");
  const [Section, setSection] = useState<selectedCategory>("Feed");
  const [UserInput, setUserInput] = useState<string>("");
  const [selected, setSelected] = useState<FeedGroup[]>([]);
  const [Feed, setFeed] = useState<feeds[]>([]);
  const [lastVisit] = useState(() => getLastVisit())
  const [totalNew, setTotalNew] = useState<number>(0);
  const[ShowAuth,setShowAuth]=useState<boolean>(()=>!hasAuthPromptSeen())
  const hasLoaded = useRef(false);

  useEffect(() => {
    if (!hasLoaded.current) {
      hasLoaded.current = true;
Refresh().then(({ feed, aside }) => {
const result=IsNew(feed,lastVisit)
const newnumbers=RecountingNew(aside)
  setFeed(result.Feed);
  setTotalNew(newnumbers.totalNew);
  setSelected(newnumbers.Group);
});
/*localStorage.setItem("LastVisit", String(Date.now() - 3*24*60*60*1000))*/
saveLastVisit()
/*localStorage.removeItem("authPromptSeen")*/
}
    },[]);
  return (
    <>
    {ShowAuth&&<SignInUp
        onClose={() => {
      markAuthPromptSeen()
      setShowAuth(false)}}>
      </SignInUp>}
      <Aside
        setFeed={setFeed}
        setItems={setItems}
        Items={Items}
        Feed={Feed}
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
        ></Toolbar>

        <FeedCard
        Items={Items}
          Pattern={Pattern}
          UserInput={UserInput}
          Feed={Feed}
          setFeed={setFeed}
          totalNew={totalNew}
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
