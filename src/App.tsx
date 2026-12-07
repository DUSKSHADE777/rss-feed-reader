import { useState, useRef, useEffect} from "react";
import "./style/App.css";
import "./style/Aside.css";
import "./style/Header.css";
import "./style/Main.css";
import "./style/Footer.css";
import "./style/AddFeedDialog.css";
import type { FeedGroup, Items, PatternType, feeds, selectedCategory } from "./types/types";
import { ValidateFeed } from "./lib/ValidateFeed";
import { Refresh } from "./lib/RefreshFeeds";
/*import { AllItem } from "./lib/FetchAllItems";*/
import { Aside } from "./components/Aside";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { FeedCard } from "./components/FeedCard";
import { Toolbar } from "./components/Toolbar";
import { UploadLink } from "./components/AddFeedDialog";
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
  const hasLoaded = useRef(false);

  useEffect(() => {
    if (!hasLoaded.current) {
      hasLoaded.current = true;
Refresh().then(({ newFeeds, newGroup }) => {
  setFeed(newFeeds);
  setSelected(newGroup);
});



    }
  }, []);
  

  return (
    <>
      <Aside
        setFeed={setFeed}
        setItems={setItems}
        Pattern={Pattern}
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
          setPattern={setPattern}
          setFeed={setFeed}
          Pattern={Pattern}
          selected={selected}
        ></Toolbar>

        <FeedCard
          Pattern={Pattern}
          UserInput={UserInput}
          Feed={Feed}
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
