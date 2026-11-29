import MainPage from "@/components/main-page";
import { getCodingStats, getMergedPRs } from "@/lib/live";

// Live stats + merged PRs are cached on the server and refreshed every 6 hours (src/lib/live.ts).
export default async function Page() {
  const [coding, prs] = await Promise.all([getCodingStats(), getMergedPRs()]);
  return <MainPage coding={coding} prs={prs} />;
}
