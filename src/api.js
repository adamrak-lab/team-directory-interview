// ---------------------------------------------------------------
// Fake backend. This file is NOT part of the review.
// Set SIMULATE_ERROR to true to make the users request fail.
// ---------------------------------------------------------------
export const SIMULATE_ERROR = false;

const USERS = [
  {
    id: 1,
    name: "Olivia Martin",
    email: "olivia@acme.dev",
    role: "admin",
    joined: "2021-03-14",
    tags: ["frontend", "design systems"],
    bio: "Leads the <b>design system</b> team.",
  },
  {
    id: 2,
    name: "Liam Chen",
    email: "liam@acme.dev",
    role: "developer",
    joined: "2022-07-01",
    tags: ["backend", "go"],
    bio: "Writes Go services and <i>excellent</i> coffee.",
  },
  {
    id: 3,
    name: "Emma Kowalski",
    email: "emma@acme.dev",
    role: "developer",
    joined: "2020-11-23",
    tags: ["frontend", "react", "a11y"],
    bio: "Accessibility champion.",
  },
  {
    id: 4,
    name: "Noah Fischer",
    email: "noah@acme.dev",
    role: "admin",
    joined: "2019-01-09",
    tags: ["devops"],
    bio: "Keeps the lights on.",
  },
  {
    id: 5,
    name: "Ava Rossi",
    email: "ava@acme.dev",
    role: "designer",
    joined: "2023-02-17",
    tags: ["ux", "research"],
    bio: "Nice to meet you!<img src=x onerror=\"console.warn('XSS: this script came from a user bio')\">",
  },
  {
    id: 6,
    name: "Ben Novak",
    email: "ben@acme.dev",
    role: "developer",
    joined: "2024-05-30",
    tags: ["mobile"],
    bio: "React Native and cycling.",
  },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getUsers() {
  await sleep(800);
  if (SIMULATE_ERROR) throw new Error("Failed to load users");
  return USERS.map(({ id, name, email, role }) => ({
    id,
    name,
    email,
    role,
    avatar: `https://i.pravatar.cc/80?u=${id}`,
    fav: false,
  }));
}

// Random latency on purpose (300ms to 2s)
export async function getUserDetails(id) {
  await sleep(300 + Math.random() * 1700);
  const user = USERS.find((u) => u.id === id);
  return {
    bio: user.bio,
    tags: user.tags,
    joined: user.joined,
    posts: id * 7,
  };
}
