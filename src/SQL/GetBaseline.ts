let pending: Promise<Date | null> | null = null;

async function load(): Promise<Date | null> 
{
  const cached = sessionStorage.getItem("baseline");
  if (cached) return new Date(cached);
  try {
  const res = await fetch("/api/last-visit", { method: "POST" });
  if (!res.ok) return null;

  const { previousVisit } = await res.json();

  if (previousVisit) sessionStorage.setItem("baseline", previousVisit);
  return previousVisit ? new Date(previousVisit) : null; 
  } catch (error) {
    console.error(error);
    pending = null;
    return null
  }

}

export function GetBaseline() {
  pending ??= load();
  return pending;
}

export function ResetBaseline() {
  pending = null;
  sessionStorage.removeItem("baseline");
}