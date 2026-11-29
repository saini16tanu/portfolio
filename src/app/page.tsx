import MainPage from "@/components/main-page";
import { prLabel, solvedLabel } from "@/data/portfolio";
import { getMergedPRs, getSolvedTotal } from "@/lib/live";

// Live counts are cached on the server and refreshed once a day (src/lib/live.ts).
export default async function Page() {
  const [prs, solved] = await Promise.all([getMergedPRs(), getSolvedTotal()]);
  return <MainPage prs={prs} solved={solvedLabel(solved)} prCount={prLabel(prs.count)} />;
}
