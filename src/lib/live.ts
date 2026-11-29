import { cacheLife } from "next/cache";
import { prFallback, prCountFallback, solvedFallback } from "@/data/fallback";
import { excludedOwners, MERGED_PRS_QUERY } from "@/data/portfolio";

/* Live data, cached on the server and refreshed once a day (no redeploy needed).
   If a source fails, the last known values in src/data/fallback.ts are used. */

const HANDLES = { leetcode: "Sai_nu", codeforces: "saini16tanu", codechef: "cast_image_24", github: "saini16tanu" };
const ONE_DAY = 24 * 60 * 60;
const TIMEOUT = 8000;

async function getJSON<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, { ...init, signal: AbortSignal.timeout(TIMEOUT) });
  if (!res.ok) throw new Error(`${url} → ${res.status}`);
  return res.json() as Promise<T>;
}

async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<{ data: T; live: boolean }> {
  try {
    return { data: await fn(), live: true };
  } catch (e) {
    console.warn("[live stats] using fallback:", (e as Error).message);
    return { data: fallback, live: false };
  }
}

/* ---------------- GitHub merged PRs ---------------- */
type GhSearch = {
  total_count: number;
  items: { number: number; title: string; html_url: string; repository_url: string; pull_request?: { merged_at?: string | null }; closed_at: string }[];
};

const excluded = new Set(excludedOwners.map((o) => o.toLowerCase()));

export async function getMergedPRs() {
  "use cache";
  cacheLife({ stale: 3600, revalidate: ONE_DAY, expire: 30 * ONE_DAY });
  const token = process.env.GITHUB_TOKEN;
  let count = prCountFallback;
  const r = await safe(async () => {
    // the query already leaves out excludedOwners; the filter below is a second safety net
    const q = encodeURIComponent(MERGED_PRS_QUERY);
    const j = await getJSON<GhSearch>(`https://api.github.com/search/issues?q=${q}&sort=created&order=desc&per_page=50`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "portfolio-stats",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
    const list = j.items
      .map((i) => ({
        repo: i.repository_url.split("/repos/")[1],
        number: i.number,
        title: i.title,
        url: i.html_url,
        date: (i.pull_request?.merged_at ?? i.closed_at).slice(0, 10),
      }))
      .filter((p) => !excluded.has(p.repo.split("/")[0].toLowerCase()))
      .sort((a, b) => b.date.localeCompare(a.date) || b.number - a.number);
    // all results fit on one page → count exactly what we kept; otherwise trust GitHub's total for the filtered query
    count = j.total_count > j.items.length ? j.total_count : list.length;
    return list;
  }, prFallback);
  const prs = r.data.filter((p) => !excluded.has(p.repo.split("/")[0].toLowerCase()));
  return {
    prs,
    live: r.live,
    count: r.live ? count : prCountFallback,
    repos: new Set(prs.map((p) => p.repo)).size,
  };
}
export type MergedPRs = Awaited<ReturnType<typeof getMergedPRs>>;

/* ---------------- Problems solved: LeetCode + Codeforces + CodeChef, only the total is used ---------------- */
async function leetcodeSolved() {
  const query = `query($u:String!){matchedUser(username:$u){submitStatsGlobal{acSubmissionNum{difficulty count}}}}`;
  const j = await getJSON<{ data?: { matchedUser: { submitStatsGlobal: { acSubmissionNum: { difficulty: string; count: number }[] } } | null } }>(
    "https://leetcode.com/graphql",
    {
      method: "POST",
      headers: { "Content-Type": "application/json", Referer: "https://leetcode.com" },
      body: JSON.stringify({ query, variables: { u: HANDLES.leetcode } }),
    },
  );
  const all = j.data?.matchedUser?.submitStatsGlobal.acSubmissionNum.find((x) => x.difficulty === "All")?.count;
  if (all === undefined) throw new Error("leetcode: no data");
  return all;
}

async function codeforcesSolved() {
  type CfStatus = { result: { verdict?: string; problem: { contestId?: number; index: string } }[] };
  const j = await getJSON<CfStatus>(`https://codeforces.com/api/user.status?handle=${HANDLES.codeforces}`);
  return new Set(j.result.filter((x) => x.verdict === "OK").map((x) => `${x.problem.contestId}-${x.problem.index}`)).size;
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

export async function getSolvedTotal() {
  "use cache";
  cacheLife({ stale: 3600, revalidate: ONE_DAY, expire: 30 * ONE_DAY });
  const [lc, cf, cc] = await Promise.all([
    safe(leetcodeSolved, solvedFallback.leetcode),
    safe(codeforcesSolved, solvedFallback.codeforces),
    safe(codechefSolved, solvedFallback.codechef),
  ]);
  return lc.data + cf.data + cc.data;
}
