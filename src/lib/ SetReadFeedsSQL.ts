import type { AuthResponse } from "../types/types";

export async function SetReadFeedsSQL(link: string) {
  const result = await fetch("/api/read-Feeds", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ link:link}),
  });
  const data:AuthResponse=await result.json()
  return {status:result.status,data}
}
