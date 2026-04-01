const STORAGE_KEY = "civix_petitions";
const SIGNED_KEY_PREFIX = "civix_signed_";

export const DEFAULT_PETITIONS = [
  {
    id: 1,
    title: "Increase Green Parks in City",
    description:
      "Request to allocate budget for developing and maintaining more green parks in residential areas to promote community health.",
    category: "Environment",
    location: "San Diego, CA",
    signatures: 23,
    goal: 100,
    status: "Active",
    createdBy: "Shivani Bande",
    createdAt: "2026-01-15T09:00:00.000Z",
  },
  {
    id: 2,
    title: "Dedicated Bicycle Lanes",
    description:
      "Petition to build protected bicycle lanes on major roads to improve safety and reduce traffic congestion.",
    category: "Transportation",
    location: "Portland, OR",
    signatures: 75,
    goal: 200,
    status: "Under Review",
    createdBy: "Civix Citizen",
    createdAt: "2026-01-20T10:30:00.000Z",
  },
  {
    id: 3,
    title: "Upgrade Primary School Facilities",
    description:
      "Call for renovating classrooms, improving sanitation, and providing modern learning equipment at government primary schools.",
    category: "Education",
    location: "Mumbai, MH",
    signatures: 120,
    goal: 150,
    status: "Active",
    createdBy: "Sri",
    createdAt: "2026-01-28T12:00:00.000Z",
  },
  {
    id: 4,
    title: "24x7 Clinic in Neighborhood",
    description:
      "Proposal to open a 24x7 community health clinic for basic healthcare and emergency first aid.",
    category: "Healthcare",
    location: "Bengaluru, KA",
    signatures: 150,
    goal: 150,
    status: "Closed",
    createdBy: "Civix Citizen",
    createdAt: "2026-02-02T08:15:00.000Z",
  },
];

function ensureInitialized() {
  const existing = localStorage.getItem(STORAGE_KEY);
  if (!existing) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PETITIONS));
  }
}

export function loadPetitions() {
  ensureInitialized();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return JSON.parse(raw) || [];
  } catch {
    return [...DEFAULT_PETITIONS];
  }
}

export function savePetitions(petitions) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(petitions));
}

export function addPetition(petition) {
  const petitions = loadPetitions();
  const nextId = petitions.length ? Math.max(...petitions.map((p) => p.id)) + 1 : 1;
  const withId = { ...petition, id: nextId, createdAt: new Date().toISOString() };
  petitions.unshift(withId);
  savePetitions(petitions);
  return withId;
}

export function getPetitionById(id) {
  const petitions = loadPetitions();
  return petitions.find((p) => String(p.id) === String(id));
}

export function updatePetition(updated) {
  const petitions = loadPetitions();
  const idx = petitions.findIndex((p) => p.id === updated.id);
  if (idx !== -1) {
    petitions[idx] = { ...petitions[idx], ...updated };
    savePetitions(petitions);
  }
  return petitions[idx];
}

export function deletePetition(id) {
  const petitions = loadPetitions();
  const idx = petitions.findIndex((p) => p.id === id);
  if (idx !== -1) {
    petitions.splice(idx, 1);
    savePetitions(petitions);
    return true;
  }
  return false;
}

export function getUserSignedIds(userFullName = "Guest") {
  const key = SIGNED_KEY_PREFIX + userFullName;
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

export function setUserSignedIds(userFullName, ids) {
  const key = SIGNED_KEY_PREFIX + userFullName;
  localStorage.setItem(key, JSON.stringify(ids));
}

export function signPetition(id, userFullName = "Guest") {
  const petitions = loadPetitions();
  const p = petitions.find((x) => x.id === id);
  if (!p) return null;
  const signedIds = new Set(getUserSignedIds(userFullName));
  if (!signedIds.has(id) && p.signatures < p.goal && p.status === "Active") {
    p.signatures += 1;
    if (p.signatures >= p.goal) {
      p.status = "Closed";
    }
    savePetitions(petitions);
    signedIds.add(id);
    setUserSignedIds(userFullName, Array.from(signedIds));
  }
  return p;
}

export const CATEGORIES = [
  "Environment",
  "Infrastructure",
  "Education",
  "Public Safety",
  "Transportation",
  "Healthcare",
  "Housing",
];

export const STATUSES = ["All", "Active", "Closed", "Under Review"];
