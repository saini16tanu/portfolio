/**
 * Last known values. Used whenever a live fetch fails, so the site never breaks.
 * Update these now and then if you like; the live data normally overrides them.
 */
export const prFallback = [
  { repo: "stdlib-js/stdlib", number: 16906, title: "docs: improve doctests for ndarray instances in `ndarray/base/from-scalar`", url: "https://github.com/stdlib-js/stdlib/pull/16906", date: "2026-11-27" },
  { repo: "stdlib-js/stdlib", number: 16905, title: "docs: improve doctests for ndarray instances in `ndarray/count-if`", url: "https://github.com/stdlib-js/stdlib/pull/16905", date: "2026-11-27" },
  { repo: "stdlib-js/stdlib", number: 16862, title: "docs: improve doctests for ndarray instances in `ndarray/count-truthy`", url: "https://github.com/stdlib-js/stdlib/pull/16862", date: "2026-11-27" },
  { repo: "stdlib-js/stdlib", number: 16861, title: "docs: improve doctests for ndarray instances in `ndarray/any`", url: "https://github.com/stdlib-js/stdlib/pull/16861", date: "2026-11-27" },
  { repo: "stdlib-js/stdlib", number: 16860, title: "docs: show complex return value in one line in `math/base/special/cceiln` README", url: "https://github.com/stdlib-js/stdlib/pull/16860", date: "2026-11-27" },
];

/** Last known count of real open-source merged PRs (excludedOwners left out). */
export const prCountFallback = 10;

/** Last known solved counts; only their sum is ever shown. */
export const solvedFallback = { leetcode: 178, codeforces: 40, codechef: 55 };
