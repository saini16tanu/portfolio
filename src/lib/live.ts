import { cacheLife } from "next/cache";
import { codingFallback, prFallback } from "@/data/fallback";

/* Live data, cached on the server and refreshed every 6 hours (no redeploy needed).
   Every source falls back to the last known values in src/data/fallback.ts. */

const HANDLES = { leetcode: "Sai_nu", codeforces: "saini16tanu", codechef: "cast_image_24", github: "saini16tanu" };
const SIX_HOURS = 6 * 60 * 60;
const TIMEOUT = 8000;

async function getJSON<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, { ...init, signal: AbortSignal.timeout(TIMEOUT) });
  if (!res.ok) throw new Error(`${url} → ${res.status}`);
  return res.json() as Promise<T>;
}

/* ---------------- LeetCode (GraphQL) ---------------- */
type LcResp = {
  data?: {
    matchedUser: {
      profile: { ranking: number };
      submitStatsGlobal: { acSubmissionNum: { difficulty: string; count: number }[] };
      userCalendar: { streak: number; submissionCalendar: string } | null;
    } | null;
    userContestRanking: { rating: number; attendedContestsCount: number } | null;
  };
};

async function leetcode() {
  const query = `query($u:String!){matchedUser(username:$u){profile{ranking} submitStatsGlobal{acSubmissionNum{difficulty count}} userCalendar{streak submissionCalendar}} userContestRanking(username:$u){rating attendedContestsCount}}`;
  const j = await getJSON<LcResp>("https://leetcode.com/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json", Referer: "https://leetcode.com" },
    body: JSON.stringify({ query, variables: { u: HANDLES.leetcode } }),
  });
  const u = j.data?.matchedUser;
  if (!u) throw new Error("leetcode: no user");
  const n = (d: string) => u.submitStatsGlobal.acSubmissionNum.find((x) => x.difficulty === d)?.count ?? 0;
  return {
    solved: n("All"),
    easy: n("Easy"),
    medium: n("Medium"),
    hard: n("Hard"),
    ranking: u.profile.ranking,
    streak: u.userCalendar?.streak ?? 0,
    contests: j.data?.userContestRanking?.attendedContestsCount ?? 0,
    contestRating: Math.round(j.data?.userContestRanking?.rating ?? 0),
    calendar: JSON.parse(u.userCalendar?.submissionCalendar || "{}") as Record<string, number>,
  };
}

/* ---------------- Codeforces + CodeChef: solved counts only (added to the total) ---------------- */
type CfStatus = { result: { verdict?: string; problem: { contestId?: number; index: string } }[] };

async function codeforcesSolved() {
  const j = await getJSON<CfStatus>(`https://codeforces.com/api/user.status?handle=${HANDLES.codeforces}`);
  return new Set(j.result.filter((s) => s.verdict === "OK").map((s) => `${s.problem.contestId}-${s.problem.index}`)).size;
}

// CodeChef has no API: read the number from the public profile page
async function codechefSolved() {
  const res = await fetch(`https://www.codechef.com/users/${HANDLES.codechef}`, {
    headers: { "User-Agent": "portfolio-stats (tanusaini.online)" },
    signal: AbortSignal.timeout(TIMEOUT),
  });
  if (!res.ok) throw new Error(`codechef → ${res.status}`);
  const m = (await res.text()).match(/Total Problems Solved:\s*(\d+)/);
  if (!m) throw new Error("codechef: layout changed");
  return Number(m[1]);
}

async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<{ data: T; live: boolean }> {
  try {
    return { data: await fn(), live: true };
  } catch (e) {
    console.warn("[live stats] using fallback:", (e as Error).message);
    return { data: fallback, live: false };
  }
}

export async function getCodingStats() {
  "use cache";
  cacheLife({ stale: 3600, revalidate: SIX_HOURS, expire: 7 * 24 * 3600 });
  const [lc, cf, cc] = await Promise.all([
    safe(leetcode, codingFallback.leetcode),
    safe(codeforcesSolved, codingFallback.codeforcesSolved),
    safe(codechefSolved, codingFallback.codechefSolved),
  ]);
  return {
    total: lc.data.solved + cf.data + cc.data,
    totalLive: lc.live && cf.live && cc.live,
    leetcode: lc,
    updatedAt: new Date().toISOString(),
  };
}
export type CodingStats = Awaited<ReturnType<typeof getCodingStats>>;

/* ---------------- GitHub merged PRs ---------------- */
type GhSearch = {
  total_count: number;
  items: { number: number; title: string; html_url: string; repository_url: string; pull_request?: { merged_at?: string | null }; closed_at: string }[];
};

export async function getMergedPRs() {
  "use cache";
  cacheLife({ stale: 3600, revalidate: SIX_HOURS, expire: 7 * 24 * 3600 });
  const token = process.env.GITHUB_TOKEN;
  const r = await safe(async () => {
    const q = encodeURIComponent(`author:${HANDLES.github} is:pr is:merged`);
    const j = await getJSON<GhSearch>(`https://api.github.com/search/issues?q=${q}&sort=created&order=desc&per_page=50`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "portfolio-stats",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
    return j.items
      .map((i) => ({
        repo: i.repository_url.split("/repos/")[1],
        number: i.number,
        title: i.title,
        url: i.html_url,
        date: (i.pull_request?.merged_at ?? i.closed_at).slice(0, 10),
      }))
      .filter((p) => !p.repo.startsWith(`${HANDLES.github}/`)) // only contributions to other people's repos
      .sort((a, b) => b.date.localeCompare(a.date) || b.number - a.number);
  }, prFallback);
  return { prs: r.data, live: r.live };
}
export type MergedPRs = Awaited<ReturnType<typeof getMergedPRs>>;
