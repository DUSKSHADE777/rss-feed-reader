
  const key4="authPromptSeen"
export function markAuthPromptSeen() {
  try { localStorage.setItem(key4, String(Date.now())) }
  catch {  }
}

export function hasAuthPromptSeen() {
  try { return localStorage.getItem(key4) !== null }
  catch { return true } 
}