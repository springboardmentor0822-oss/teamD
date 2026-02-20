export function setAuthUser({ role, fullName, email = "", governmentId = "", department = "" }) {
  const authUser = { role, fullName, email, governmentId, department };
  try {
    localStorage.setItem("authUser", JSON.stringify(authUser));
  } catch {}
  const names = (fullName || "").trim().split(/\s+/);
  const firstName = names[0] || "";
  const lastName = names.slice(1).join(" ") || "";
  const compat = {
    firstName: firstName || (role === "official" ? "Official" : "Citizen"),
    lastName: lastName || "User",
    role: role === "official" ? "Official" : "Citizen",
  };
  try {
    localStorage.setItem("user", JSON.stringify(compat));
  } catch {}
  return authUser;
}

export function getAuthUser() {
  try {
    const raw = localStorage.getItem("authUser");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearAuth() {
  try {
    localStorage.clear();
  } catch {}
}
