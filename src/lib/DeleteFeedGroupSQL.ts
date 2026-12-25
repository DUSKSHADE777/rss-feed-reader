import type { AuthResponse } from "../types/types";

export async function DeleteFeedGroupSQL(url: string) {
  const result = await fetch("/api/feed-group", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url: url }),
  });
  const data:AuthResponse=await result.json()
  return {status:result.status,data}
}
