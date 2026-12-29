import type { AuthResponse } from "../types/types";
async function RenameFetching(RenameInput: string, url: string) {

  try {
     const result = await fetch("/api/feed-group/Rename", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      url: url,
      name: RenameInput,
    }),
  });
  const data: AuthResponse = await result.json();
  return { status: result.status, data :data};
 
  } catch (error) {
    console.error(error);
  return { status:500,data:{error:"Server error"} };
  }



}
export async function Rename(
  input: string,
  url: string,
): Promise<{ status: number; data: AuthResponse }> {
  const name = input.trim();
  if (!name) return { status: 400, data: { error: "This field is empty." } };
  if (name.length < 3)
    return {
      status: 422,
      data: { error: "Name must be at least 3 characters." },
    };
  return RenameFetching(name, url);
}
