import { useState } from "react";
import { Rename } from "../lib/Rename";
import type { FeedGroup } from "../types/types";
type RenameComponentProps=
{
setOpenRename:React.Dispatch<React.SetStateAction<boolean>>
OpenRename:boolean
groupIndex:number
setSelected:React.Dispatch<React.SetStateAction<FeedGroup[]>>
selected:FeedGroup[]
setMoreOptions:React.Dispatch<React.SetStateAction<boolean[]>>
}

export function RenameComponent({setOpenRename,OpenRename,groupIndex,setSelected,selected,setMoreOptions}:RenameComponentProps)
{
  const [RenameInput, setRenameInput] = useState<string>("");
  const [RenameStatues, setRenameStatues] = useState<string>("");
    return(
                              <div className={`Rename-div ${OpenRename?"Open":""}`}>
                                <p className={`Rename-headline`}>Rename</p>
                                <input
                                  type="text"
                                  value={RenameInput}
                                  onChange={(e) => {
                                    setRenameInput(e.target.value);
                                  }}
                                />
                                {RenameStatues !== "ok" && <p className={`RenameStatues`}>{RenameStatues}</p>}
                                <div className={`Rename-div-btns`}>
                                                                      <button
                                    type="button"
                                    onClick={() => {
                                      setMoreOptions((prev) => prev.map(() => false));
                                      setOpenRename(false);
                                      setRenameInput("");
                                      setRenameStatues("");
                                    }}
                                  >
                                    Cancel
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const updateName = Rename(
                                        selected,
                                        selected[groupIndex].name,
                                        RenameInput,
                                      );
                                      if (updateName.statue === "ok") {
                                      setSelected(updateName.update);
                                      setMoreOptions((prev) => prev.map(() => false));
                                      setOpenRename(false);
                                      setRenameInput("");
                                      setRenameStatues("");
                                      } else {
                                        setRenameStatues(updateName.statue);
                                      }
        
                                    }}
                                  >
                                    Save
                                  </button>
        

                                </div>
                              </div>
                            
    )
}