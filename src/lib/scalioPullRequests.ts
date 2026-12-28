export type ScalioPRStats = {
  total: number;
  repositories: { repository: string; count: number }[];
};

/**
 * Past work (Oct to Dec 2026), so this is a fixed record and needs no token.
 * Authored pull requests recovered 2026-12-15 from GitHub notification mail,
 * after scalio-app stopped being readable. scalio-v2 counts deploys this
 * account initiated. scalio counts the distinct pull requests that account
 * pushed, including #280. Merged and open totals were not recoverable.
 */
export const scalioPRSnapshot: ScalioPRStats = {
  total: 55,
  repositories: [
    { repository: "scalio-app/scalio-v2", count: 45 },
    { repository: "scalio-app/scalio", count: 10 },
  ],
};

const SCALIO_PR_OWNER = "harshsinha-12";

export function getScalioPRStats(username: string): ScalioPRStats | null {
  return username === SCALIO_PR_OWNER ? scalioPRSnapshot : null;
}

export function scalioContributionSummary(stats: ScalioPRStats): string {
  return `Oct 2026 – Dec 2026 · ${stats.total} PRs authored`;
}
