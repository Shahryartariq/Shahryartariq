// Rebuilds the project tables in README.md from the repositories themselves.
//
// A public repository is listed when it has the `portfolio` topic. Everything shown comes from
// the repository's own details on GitHub:
//   - Project name and "What it does": the description
//   - "live" link: the website field
//   - Section and "Stack": the topics
// To add a project, add the `portfolio` topic to its repository. To remove one, remove the topic.
// A repository that README.md already links outside the generated block (the Featured project)
// is left out of the tables so it is not shown twice.
//
// Run locally:  node scripts/build-projects.mjs          (rewrites README.md)
//               node scripts/build-projects.mjs --check  (exits 1 if README.md is out of date)

import { readFileSync, writeFileSync } from "node:fs";

const OWNER = process.env.GITHUB_REPOSITORY_OWNER || "Shahryartariq";
const TOPIC = "portfolio";
const README = new URL("../README.md", import.meta.url);
const START = "<!-- projects:start -->";
const END = "<!-- projects:end -->";

// The first section whose topics match wins. The last one catches everything else.
const SECTIONS = [
  { title: "Blockchain", topics: ["bitcoin", "blockchain", "crypto", "cryptocurrency", "web3"] },
  { title: "Developer tools", topics: ["developer-tools", "starter-template", "file-search", "desktop-search"] },
  { title: "Real-time and social", topics: ["realtime", "webrtc", "real-time-communication", "social-network"] },
  { title: "AI", topics: ["ai", "ai-news", "artificial-intelligence", "llm", "machine-learning", "transformers-js"] },
  { title: "Everyday tools", topics: [] },
];
const SECTION_ORDER = ["AI", "Blockchain", "Real-time and social", "Everyday tools", "Developer tools"];

// Topics that name a technology, in the order they are shown.
const STACK = [
  ["nextjs", "Next.js"], ["react", "React"], ["vite", "Vite"], ["django", "Django"],
  ["electron", "Electron"], ["tauri", "Tauri"], ["rust", "Rust"], ["typescript", "TypeScript"],
  ["javascript", "JavaScript"], ["python", "Python"], ["csharp", "C#"], ["powershell", "PowerShell"],
  ["tailwindcss", "Tailwind CSS"], ["vercel-ai-sdk", "Vercel AI SDK"], ["gemini", "Google Gemini"],
  ["transformers-js", "Transformers.js"], ["better-auth", "Better Auth"], ["drizzle-orm", "Drizzle"],
  ["postgresql", "PostgreSQL"], ["supabase", "Supabase"], ["firebase", "Firebase"], ["livekit", "LiveKit"],
  ["webrtc", "WebRTC"], ["coingecko", "CoinGecko API"], ["youtube-data-api", "YouTube Data API"],
  ["openweathermap", "OpenWeather"], ["lasereyes", "LaserEyes"], ["web-crypto", "Web Crypto"],
  ["web-worker", "Web Workers"], ["docker", "Docker"], ["vitest", "Vitest"], ["playwright", "Playwright"],
];
const MAX_STACK = 7;

async function fetchRepos() {
  // The repository list, not search: search results can lag behind a changed description or topic.
  const headers = { Accept: "application/vnd.github+json", "User-Agent": "profile-readme-builder" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const repos = [];
  for (let page = 1; ; page++) {
    const res = await fetch(`https://api.github.com/users/${OWNER}/repos?type=owner&per_page=100&page=${page}`, { headers });
    if (!res.ok) throw new Error(`GitHub answered ${res.status}: ${await res.text()}`);
    const items = await res.json();
    repos.push(...items);
    if (items.length < 100) break;
  }
  return repos.filter((r) => !r.private && !r.archived && !r.fork && (r.topics || []).includes(TOPIC));
}

function nameAndSummary(repo) {
  const slug = repo.name.replace(/-dev$/, "");
  const description = (repo.description || "").trim();
  // "Listzero: a free to-do list" gives the name its own spelling and the rest as the summary.
  const match = description.match(/^([A-Za-z0-9]+): (.+)$/s);
  if (match && match[1].toLowerCase() === slug.toLowerCase()) {
    return { name: match[1], summary: match[2][0].toUpperCase() + match[2].slice(1) };
  }
  return { name: slug[0].toUpperCase() + slug.slice(1), summary: description };
}

function sectionOf(topics) {
  return SECTIONS.find((s) => s.topics.length === 0 || s.topics.some((t) => topics.includes(t))).title;
}

function stackOf(topics) {
  const labels = STACK.filter(([topic]) => topics.includes(topic)).map(([, label]) => label);
  // Next.js already means React.
  const shown = labels.includes("Next.js") ? labels.filter((l) => l !== "React") : labels;
  return shown.slice(0, MAX_STACK).join(", ");
}

const cell = (text) => text.replace(/\|/g, "\\|").replace(/\s+/g, " ");

function render(repos, readme) {
  const outside = readme.slice(0, readme.indexOf(START)) + readme.slice(readme.indexOf(END));
  const listed = repos
    .filter((r) => !outside.includes(`github.com/${OWNER}/${r.name})`))
    .map((r) => ({ ...r, ...nameAndSummary(r), section: sectionOf(r.topics) }))
    .sort((a, b) => a.name.localeCompare(b.name));

  const blocks = [];
  for (const title of SECTION_ORDER) {
    const rows = listed.filter((r) => r.section === title);
    if (rows.length === 0) continue;
    blocks.push(
      `### ${title}`,
      "",
      "| Project | What it does | Stack |",
      "|---|---|---|",
      ...rows.map((r) => {
        const live = r.homepage ? ` · [live](${r.homepage})` : "";
        return `| **[${r.name}](${r.html_url})**${live} | ${cell(r.summary)} | ${stackOf(r.topics)} |`;
      }),
      "",
    );
  }
  return blocks.join("\n").trimEnd();
}

// Windows checkouts may hold CRLF line endings; compare and write with LF.
const readme = readFileSync(README, "utf8").replace(/\r\n/g, "\n");
if (!readme.includes(START) || !readme.includes(END)) {
  throw new Error(`README.md needs a ${START} line and a ${END} line around the project tables.`);
}
const repos = await fetchRepos();
if (repos.length === 0) throw new Error(`No public repository has the "${TOPIC}" topic. Refusing to empty the list.`);

const before = readme.slice(0, readme.indexOf(START) + START.length);
const after = readme.slice(readme.indexOf(END));
const next = `${before}\n\n${render(repos, readme)}\n\n${after}`;

if (process.argv.includes("--check")) {
  if (next !== readme) {
    console.error("README.md is out of date. Run: node scripts/build-projects.mjs");
    process.exit(1);
  }
  console.log("README.md is up to date.");
} else if (next === readme) {
  console.log(`No change (${repos.length} repositories with the "${TOPIC}" topic).`);
} else {
  writeFileSync(README, next);
  console.log(`README.md updated from ${repos.length} repositories with the "${TOPIC}" topic.`);
}
