import type { AuthResponse } from "../types/types";
export async function SetFeedGroupSQL(url: string, name: string, pinned: boolean) {
  try {
      const result =await fetch("/api/feed-group", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      url: url,
      sourcename: name,
      pinned: pinned,
    }),
  });
  const data:AuthResponse= await result.json()
  return {status:result.status,data:data}
  } catch (error) {
    console.error(error);
    return {status:500,data:{error:"Server"}}
  }
}
