/**
 * Last known values. Used whenever a live fetch fails, so the site never breaks.
 * Update these now and then if you like; the live data normally overrides them.
 */
export const codingFallback = {
  leetcode: { solved: 177, easy: 84, medium: 77, hard: 16, ranking: 0, streak: 0, contests: 0, contestRating: 0, calendar: {} as Record<string, number> },
  // only used for the "problems solved" total; not shown on their own
  codeforcesSolved: 50,
  codechefSolved: 55,
};

export const prFallback = [
  { repo: "stdlib-js/stdlib", number: 16906, title: "docs: improve doctests for ndarray instances in `ndarray/base/from-scalar`", url: "https://github.com/stdlib-js/stdlib/pull/16906", date: "2026-11-27" },
  { repo: "stdlib-js/stdlib", number: 16905, title: "docs: improve doctests for ndarray instances in `ndarray/count-if`", url: "https://github.com/stdlib-js/stdlib/pull/16905", date: "2026-11-27" },
  { repo: "stdlib-js/stdlib", number: 16862, title: "docs: improve doctests for ndarray instances in `ndarray/count-truthy`", url: "https://github.com/stdlib-js/stdlib/pull/16862", date: "2026-11-27" },
  { repo: "stdlib-js/stdlib", number: 16861, title: "docs: improve doctests for ndarray instances in `ndarray/any`", url: "https://github.com/stdlib-js/stdlib/pull/16861", date: "2026-11-27" },
  { repo: "stdlib-js/stdlib", number: 16860, title: "docs: show complex return value in one line in `math/base/special/cceiln` README", url: "https://github.com/stdlib-js/stdlib/pull/16860", date: "2026-11-27" },
];
