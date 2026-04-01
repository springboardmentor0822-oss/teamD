const POLLS_KEY = "civix_polls";
const VOTES_KEY_PREFIX = "civix_pollvotes_";

export const DEFAULT_POLLS = [
  {
    id: 1,
    question: "Should the city build more public parks?",
    description: "Parks improve community health and provide green spaces.",
    options: [
      { id: "yes", text: "Yes", votes: 12 },
      { id: "no", text: "No", votes: 3 },
      { id: "unsure", text: "Not sure", votes: 2 },
    ],
    location: "San Diego, CA",
    closeDate: new Date(Date.now() + 7 * 24 * 3600 * 1000).toISOString(),
    status: "Active",
    createdBy: "Civix Citizen",
    createdAt: new Date().toISOString(),
  },
];

function ensureInitialized() {
  const existing = localStorage.getItem(POLLS_KEY);
  if (!existing) {
    localStorage.setItem(POLLS_KEY, JSON.stringify(DEFAULT_POLLS));
  }
}

export function loadPolls() {
  ensureInitialized();
  let changed = false;
  let polls;
  try {
    polls = JSON.parse(localStorage.getItem(POLLS_KEY)) || [];
  } catch {
    polls = [...DEFAULT_POLLS];
  }
  const now = Date.now();
  polls.forEach((p) => {
    if (p.status !== "Closed" && p.closeDate && now > new Date(p.closeDate).getTime()) {
      p.status = "Closed";
      changed = true;
    }
  });
  if (changed) {
    savePolls(polls);
  }
  return polls;
}

export function savePolls(polls) {
  localStorage.setItem(POLLS_KEY, JSON.stringify(polls));
}

export function addPoll(poll) {
  const polls = loadPolls();
  const nextId = polls.length ? Math.max(...polls.map((p) => p.id)) + 1 : 1;
  const withId = { ...poll, id: nextId, createdAt: new Date().toISOString(), status: "Active" };
  polls.unshift(withId);
  savePolls(polls);
  return withId;
}

export function getPollById(id) {
  const polls = loadPolls();
  return polls.find((p) => String(p.id) === String(id));
}

function votesKey(userFullName = "Guest") {
  return VOTES_KEY_PREFIX + userFullName;
}

export function getUserVotes(userFullName = "Guest") {
  try {
    return JSON.parse(localStorage.getItem(votesKey(userFullName))) || {};
  } catch {
    return {};
  }
}

export function setUserVotes(userFullName, map) {
  localStorage.setItem(votesKey(userFullName), JSON.stringify(map));
}

export function votePoll(pollId, optionId, userFullName = "Guest") {
  const polls = loadPolls();
  const poll = polls.find((p) => p.id === pollId);
  if (!poll || poll.status === "Closed") return { poll, voted: false };
  const userVotes = getUserVotes(userFullName);
  if (userVotes[pollId]) {
    return { poll, voted: false }; // already voted
  }
  const opt = poll.options.find((o) => o.id === optionId);
  if (!opt) return { poll, voted: false };
  opt.votes = (opt.votes || 0) + 1;
  // auto close if all votes reach some condition isn't defined; keep status logic only on date
  savePolls(polls);
  userVotes[pollId] = optionId;
  setUserVotes(userFullName, userVotes);
  return { poll, voted: true };
}

export function pollTotals(poll) {
  const total = poll.options.reduce((sum, o) => sum + (o.votes || 0), 0);
  const pct = poll.options.map((o) => ({
    id: o.id,
    text: o.text,
    votes: o.votes || 0,
    pct: total ? Math.round(((o.votes || 0) / total) * 100) : 0,
  }));
  return { total, breakdown: pct };
}

