import { ResetBaseline } from "./GetBaseline";
export async function LogOut() {
  await fetch("/api/logout", { method: "POST" });
  ResetBaseline();   
}