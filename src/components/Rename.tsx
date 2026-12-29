import { useState } from "react";
import { Rename } from "../SQL/Rename";
import type { AuthResponse, FeedGroup } from "../types/types";
type RenameComponentProps = {
  setOpenRename: React.Dispatch<React.SetStateAction<boolean>>;
  OpenRename: boolean;
  url: string;
  setSelected: React.Dispatch<React.SetStateAction<FeedGroup[]>>;
  setMoreOptions: React.Dispatch<React.SetStateAction<boolean[]>>;
};

export function RenameComponent({
  setOpenRename,
  OpenRename,
  url,
  setSelected,
  setMoreOptions,
}: RenameComponentProps) {
  const [RenameInput, setRenameInput] = useState<string>("");
  const [RenameStatues, setRenameStatues] = useState<AuthResponse>({
    ok: undefined,
    error: undefined,
  });
  return (
    <div className={`Rename-div ${OpenRename ? "Open" : ""}`}>
      <p className={`Rename-headline`}>Rename</p>
      <input
        type="text"
        value={RenameInput}
        onChange={(e) => {
          setRenameInput(e.target.value);
        }}
      />
      {RenameStatues.ok !== true && RenameStatues.error !== undefined && (
        <p className={`RenameStatues`}>{RenameStatues.error}</p>
      )}
      <div className={`Rename-div-btns`}>
        <button
          type="button"
          onClick={() => {
            setMoreOptions((prev) => prev.map(() => false));
            setOpenRename(false);
            setRenameInput("");
            setRenameStatues({ ok: undefined, error: undefined });
          }}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={async () => {
            const updateName = await Rename(RenameInput, url);
            setRenameStatues(updateName.data);
            if (updateName.status === 200) {
              setSelected((prev) =>
                prev.map((i) =>
                  i.url === url ? { ...i, name: RenameInput } : i,
                ),
              );
              setMoreOptions((prev) => prev.map(() => false));
              setOpenRename(false);
              setRenameInput("");
            }
            else{
              setRenameStatues(updateName.data)
            }
          }}
        >
          Save
        </button>
      </div>
    </div>
  );
}
