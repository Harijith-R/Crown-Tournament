import type { MatchResult } from '../types/tournament';

/**
 * Official completed match results. Group standings and category statistics update automatically.
 * Scores are aligned to fixture pair order (pair1Score vs pair2Score).
 */
export const OFFICIAL_RESULTS: MatchResult[] = [
  // 28-Nov-2026 (Saturday) — Yellow Group B: Vicky / Abishek def. Vishnu Krishnan / Jeevan (21–18)
  {
    fixtureId: 'fix-01',
    pair1Score: 21,
    pair2Score: 18,
    winnerPairId: 'Y04',
  },
  // 28-Nov-2026 (Saturday) — Orange Group A: Alex / Sinoy def. Prasanth / Manoj (21–13)
  {
    fixtureId: 'fix-02',
    pair1Score: 13,
    pair2Score: 21,
    winnerPairId: 'O17',
  },
  // 28-Nov-2026 (Saturday) — Orange Group D: Rajesh / Santosh def. Jibin / Shafeek (21–15)
  {
    fixtureId: 'fix-04',
    pair1Score: 21,
    pair2Score: 15,
    winnerPairId: 'O08',
  },
  // 28-Nov-2026 (Saturday) — Orange Group C: Antony David / Lakshmi Suchith def. Ajas / Akash (23–21)
  {
    fixtureId: 'fix-05',
    pair1Score: 21,
    pair2Score: 23,
    winnerPairId: 'O15',
  },
];
