import type { MatchResult } from '../types/tournament';

/**
 * Global Last Updated timestamp for official match results and standings (IST, UTC+05:30).
 * Update this timestamp in the same Git commit whenever scorecard or standings-affecting data changes.
 */
export const RESULTS_LAST_UPDATED_ISO = '2026-12-13T20:51:59+05:30';

/**
 * Formats an ISO timestamp deterministically in Indian Standard Time (IST):
 * e.g. "01 Dec 2026, 10:26 PM IST". Does not depend on the visitor's browser clock or timezone.
 */
export function formatResultsLastUpdatedIst(isoTimestamp: string): string {
  const date = new Date(isoTimestamp);
  if (Number.isNaN(date.getTime())) return isoTimestamp;

  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).formatToParts(date);

  const getPart = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? '';

  const day = getPart('day');
  const month = getPart('month');
  const year = getPart('year');
  const hour = getPart('hour');
  const minute = getPart('minute');
  const period = getPart('dayPeriod').toUpperCase();

  return `${day} ${month} ${year}, ${hour}:${minute} ${period} IST`;
}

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
  // 29-Nov-2026 (Sunday) — Yellow Group A: Jenson / Jolly def. Goutham / Ullas (21–8)
  {
    fixtureId: 'fix-09',
    pair1Score: 21,
    pair2Score: 8,
    winnerPairId: 'Y07',
  },
  // 29-Nov-2026 (Sunday) — Orange Group A: Younus / Ajith TS def. Sajith / Vishnu Ullas (21–19)
  {
    fixtureId: 'fix-10',
    pair1Score: 19,
    pair2Score: 21,
    winnerPairId: 'O13',
  },
  // 29-Nov-2026 (Sunday) — Orange Group A: Anand John / Mahipal def. Sajith / Vishnu Ullas (21–14)
  {
    fixtureId: 'fix-11',
    pair1Score: 14,
    pair2Score: 21,
    winnerPairId: 'O05',
  },
  // 29-Nov-2026 (Sunday) — Orange Group C: Ajas / Akash def. Ajith Mathew / Balu (21–13)
  {
    fixtureId: 'fix-12',
    pair1Score: 13,
    pair2Score: 21,
    winnerPairId: 'O07',
  },
  // 29-Nov-2026 (Sunday) — Blue Group B: Pramod / Vishnu def. Jinil / Harijith (21–14)
  {
    fixtureId: 'fix-13',
    pair1Score: 14,
    pair2Score: 21,
    winnerPairId: 'B06',
  },
  // 29-Nov-2026 (Sunday) — Orange Group A: Anand John / Mahipal def. Alex / Sinoy (21–17)
  {
    fixtureId: 'fix-14',
    pair1Score: 21,
    pair2Score: 17,
    winnerPairId: 'O05',
  },
  // 29-Nov-2026 (Sunday) — Orange Group A: Younus / Ajith TS def. Prasanth / Manoj (21–12)
  {
    fixtureId: 'fix-15',
    pair1Score: 12,
    pair2Score: 21,
    winnerPairId: 'O13',
  },
  // 30-Nov-2026 (Monday) — Orange Group B: Vinu / Dinoop def. Mansoor / Jithesh (21–11)
  {
    fixtureId: 'fix-16',
    pair1Score: 21,
    pair2Score: 11,
    winnerPairId: 'O10',
  },
  // 30-Nov-2026 (Monday) — Orange Group A: Sajith / Vishnu Ullas def. Prasanth / Manoj (23–21)
  {
    fixtureId: 'fix-18',
    pair1Score: 23,
    pair2Score: 21,
    winnerPairId: 'O01',
  },
  // 01-Dec-2026 (Tuesday) — Orange Group B: Mansoor / Jithesh def. Nandakumar / Jinosh (21–18)
  {
    fixtureId: 'fix-20',
    pair1Score: 18,
    pair2Score: 21,
    winnerPairId: 'O14',
  },
  // 01-Dec-2026 (Tuesday) — Orange Group D: Arun Kumar / Unni def. Jibin / Shafeek (21–18)
  {
    fixtureId: 'fix-21',
    pair1Score: 21,
    pair2Score: 18,
    winnerPairId: 'O04',
  },
  // 01-Dec-2026 (Tuesday) — Yellow Group A: Jenson / Jolly def. Manoj / Pradeep (21–14)
  {
    fixtureId: 'fix-23',
    pair1Score: 14,
    pair2Score: 21,
    winnerPairId: 'Y07',
  },
  // 01-Dec-2026 (Tuesday) — Blue Group B: Jinil / Harijith def. Siyad / Ajay (21–11)
  {
    fixtureId: 'fix-24',
    pair1Score: 21,
    pair2Score: 11,
    winnerPairId: 'B04',
  },
  // 02-Dec-2026 (Wednesday) — Yellow Group B: Vishnu Krishnan / Jeevan def. Akhil George / Arul A (21–13)
  {
    fixtureId: 'fix-25',
    pair1Score: 21,
    pair2Score: 13,
    winnerPairId: 'Y06',
  },
  // 02-Dec-2026 (Wednesday) — Orange Group D: Rajesh / Santosh def. Arun Kumar / Unni (Walkover, 21–0)
  {
    fixtureId: 'fix-26',
    pair1Score: 0,
    pair2Score: 21,
    winnerPairId: 'O08',
    notes: 'Walkover',
  },
  // 02-Dec-2026 (Wednesday) — Orange Group C: Ajith Mathew / Balu def. Deepesh / Dinesh (21–18)
  {
    fixtureId: 'fix-27',
    pair1Score: 21,
    pair2Score: 18,
    winnerPairId: 'O03',
  },
  // 02-Dec-2026 (Wednesday) — Orange Group C: Ajas / Akash def. Deepesh / Dinesh (21–12)
  {
    fixtureId: 'fix-28',
    pair1Score: 21,
    pair2Score: 12,
    winnerPairId: 'O07',
  },
  // 03-Dec-2026 (Thursday) — Orange Group A: Prasanth / Manoj def. Anand John / Mahipal (21–19)
  {
    fixtureId: 'fix-19',
    pair1Score: 19,
    pair2Score: 21,
    winnerPairId: 'O09',
  },
  // 03-Dec-2026 (Thursday) — Yellow Group A: Jenson / Jolly def. Jayan / Sam Jerry (21–6)
  {
    fixtureId: 'fix-32',
    pair1Score: 6,
    pair2Score: 21,
    winnerPairId: 'Y07',
  },
  // 03-Dec-2026 (Thursday) — Yellow Group B: Vicky / Abishek def. Akhil George / Arul A (21–18)
  {
    fixtureId: 'fix-46',
    pair1Score: 21,
    pair2Score: 18,
    winnerPairId: 'Y04',
  },
  // 04-Dec-2026 (Friday) — Orange Group D: Binu / Ashim def. Jibin / Shafeek (21–13)
  {
    fixtureId: 'fix-17',
    pair1Score: 13,
    pair2Score: 21,
    winnerPairId: 'O16',
  },
  // 04-Dec-2026 (Friday) — Orange Group B: Vinod / Gautham def. Mansoor / Jithesh (21–10)
  {
    fixtureId: 'fix-33',
    pair1Score: 21,
    pair2Score: 10,
    winnerPairId: 'O06',
  },
  // 04-Dec-2026 (Friday) — Yellow Group A: Jibin Mathew / Upendra def. Jayan / Sam Jerry (21–5)
  {
    fixtureId: 'fix-41',
    pair1Score: 21,
    pair2Score: 5,
    winnerPairId: 'Y01',
  },
  // 04-Dec-2026 (Friday) — Yellow Group A: Manoj / Pradeep def. Jayan / Sam Jerry (21–17)
  {
    fixtureId: 'fix-42',
    pair1Score: 21,
    pair2Score: 17,
    winnerPairId: 'Y03',
  },
  // 04-Dec-2026 (Friday) — Yellow Group B: Bibu / Vismaya def. Akhil George / Arul A (21–19)
  {
    fixtureId: 'fix-43',
    pair1Score: 21,
    pair2Score: 19,
    winnerPairId: 'Y02',
  },
  // 04-Dec-2026 (Friday) — Blue Group A: Rajiv / Nibin def. Manoj / Vivek (21–19)
  {
    fixtureId: 'fix-48',
    pair1Score: 19,
    pair2Score: 21,
    winnerPairId: 'B07',
  },
  // 04-Dec-2026 (Friday) — Orange Group A: Alex / Sinoy def. Younus / Ajith TS (22–20)
  {
    fixtureId: 'fix-50',
    pair1Score: 20,
    pair2Score: 22,
    winnerPairId: 'O17',
  },
  // 05-Dec-2026 (Saturday) — Blue Group A: Denny / Suchith def. Manoj / Vivek (21–17)
  {
    fixtureId: 'fix-47',
    pair1Score: 21,
    pair2Score: 17,
    winnerPairId: 'B01',
  },
  // 05-Dec-2026 (Saturday) — Blue Group B: Anush / Ajmal def. Pramod / Vishnu (21–16)
  {
    fixtureId: 'fix-35',
    pair1Score: 21,
    pair2Score: 16,
    winnerPairId: 'B02',
  },
  // 05-Dec-2026 (Saturday) — Orange Group B: Vinod / Gautham def. Vinu / Dinoop (22–20)
  {
    fixtureId: 'fix-38',
    pair1Score: 22,
    pair2Score: 20,
    winnerPairId: 'O06',
  },
  // 05-Dec-2026 (Saturday) — Yellow Group B: Vishnu Krishnan / Jeevan def. Bibu / Vismaya (21–15)
  {
    fixtureId: 'fix-40',
    pair1Score: 15,
    pair2Score: 21,
    winnerPairId: 'Y06',
  },
  // 05-Dec-2026 (Saturday) — Orange Group D: Rajesh / Santosh def. Binu / Ashim (21–13)
  {
    fixtureId: 'fix-51',
    pair1Score: 21,
    pair2Score: 13,
    winnerPairId: 'O08',
  },
  // Blue Group A — Alan / Ganesh Withdrawn (21–0): Denny / Suchith awarded win
  {
    fixtureId: 'fix-03',
    pair1Score: 21,
    pair2Score: 0,
    winnerPairId: 'B01',
    notes: 'Withdrawn',
  },
  // Blue Group A — Alan / Ganesh Withdrawn (21–0): Rajiv / Nibin awarded win
  {
    fixtureId: 'fix-08',
    pair1Score: 0,
    pair2Score: 21,
    winnerPairId: 'B07',
    notes: 'Withdrawn',
  },
  // Blue Group A — Alan / Ganesh Withdrawn (21–0): Manoj / Vivek awarded win
  {
    fixtureId: 'fix-49',
    pair1Score: 21,
    pair2Score: 0,
    winnerPairId: 'B03',
    notes: 'Withdrawn',
  },
  // 06-Dec-2026 (Sunday) — Yellow Group A: Jayan / Sam Jerry def. Goutham / Ullas (Walkover, 21–0)
  {
    fixtureId: 'fix-31',
    pair1Score: 21,
    pair2Score: 0,
    winnerPairId: 'Y05',
    notes: 'Walkover',
  },
  // 06-Dec-2026 (Sunday) — Orange Group D: Binu / Ashim def. Arun Kumar / Unni (21–14)
  {
    fixtureId: 'fix-36',
    pair1Score: 14,
    pair2Score: 21,
    winnerPairId: 'O16',
  },
  // 07-Dec-2026 (Monday) — Blue Group B: Jinil / Harijith def. Anush / Ajmal (21–17)
  {
    fixtureId: 'fix-55',
    pair1Score: 17,
    pair2Score: 21,
    winnerPairId: 'B04',
  },
  // 07-Dec-2026 (Monday) — Orange Group B: Vinu / Dinoop def. Nandakumar / Jinosh (21–17)
  {
    fixtureId: 'fix-44',
    pair1Score: 17,
    pair2Score: 21,
    winnerPairId: 'O10',
  },
  // 07-Dec-2026 (Monday) — Orange Group C: Deepesh / Dinesh def. Antony David / Lakshmi Suchith (21–17)
  {
    fixtureId: 'fix-56',
    pair1Score: 21,
    pair2Score: 17,
    winnerPairId: 'O11',
  },
  // 07-Dec-2026 (Monday) — Orange Group C: Ajith Mathew / Balu def. Antony David / Lakshmi Suchith (21–13)
  {
    fixtureId: 'fix-06',
    pair1Score: 21,
    pair2Score: 13,
    winnerPairId: 'O03',
  },
  // 28-Nov-2026 (Saturday) — Blue Group B: Siyad / Ajay Withdrawn (21–0): Anush / Ajmal awarded win
  {
    fixtureId: 'fix-07',
    pair1Score: 21,
    pair2Score: 0,
    winnerPairId: 'B02',
    notes: 'Withdrawn',
  },
  // 04-Dec-2026 (Friday) — Blue Group B: Siyad / Ajay Withdrawn (21–0): Pramod / Vishnu awarded win
  {
    fixtureId: 'fix-45',
    pair1Score: 21,
    pair2Score: 0,
    winnerPairId: 'B06',
    notes: 'Withdrawn',
  },
  // 01-Dec-2026 (Tuesday) — Yellow Group A: Manoj / Pradeep def. Goutham / Ullas (Walkover, 21–0)
  {
    fixtureId: 'fix-22',
    pair1Score: 21,
    pair2Score: 0,
    winnerPairId: 'Y03',
    notes: 'Walkover',
  },
  // 08-Dec-2026 (Tuesday) — Orange Group A: Alex / Sinoy def. Sajith / Vishnu Ullas (21–13)
  {
    fixtureId: 'fix-34',
    pair1Score: 13,
    pair2Score: 21,
    winnerPairId: 'O17',
  },
  // 08-Dec-2026 (Tuesday) — Orange Group A: Younus / Ajith TS def. Anand John / Mahipal (21–18)
  {
    fixtureId: 'fix-54',
    pair1Score: 18,
    pair2Score: 21,
    winnerPairId: 'O13',
  },
  // 08-Dec-2026 (Tuesday) — Yellow Group A: Jibin Mathew / Upendra def. Manoj / Pradeep (21–19)
  {
    fixtureId: 'fix-29',
    pair1Score: 21,
    pair2Score: 19,
    winnerPairId: 'Y01',
  },
  // 08-Dec-2026 (Tuesday) — Yellow Group A: Jibin Mathew / Upendra def. Jenson / Jolly (21–14)
  {
    fixtureId: 'fix-37',
    pair1Score: 21,
    pair2Score: 14,
    winnerPairId: 'Y01',
  },
  // 08-Dec-2026 (Tuesday) — Yellow Group A: Jibin Mathew / Upendra def. Goutham / Ullas (Walkover, 21–0)
  {
    fixtureId: 'fix-39',
    pair1Score: 21,
    pair2Score: 0,
    winnerPairId: 'Y01',
    notes: 'Walkover',
  },
  // 08-Dec-2026 (Tuesday) — Yellow Group B: Vicky / Abishek def. Bibu / Vismaya (Walkover, 21–0)
  {
    fixtureId: 'fix-52',
    pair1Score: 0,
    pair2Score: 21,
    winnerPairId: 'Y04',
    notes: 'Walkover',
  },
  // 09-Dec-2026 (Wednesday) — Orange Group B: Vinod / Gautham def. Nandakumar / Jinosh (21–17)
  {
    fixtureId: 'fix-53',
    pair1Score: 17,
    pair2Score: 21,
    winnerPairId: 'O06',
  },
  // 09-Dec-2026 (Wednesday) — Orange Quarter-final 1: Younus / Ajith TS def. Vinu / Dinoop (30–21)
  {
    fixtureId: 'fix-57',
    pair1Score: 30,
    pair2Score: 21,
    winnerPairId: 'O13',
  },
  // 09-Dec-2026 (Wednesday) — Orange Quarter-final 2: Ajas / Akash def. Binu / Ashim (30–25)
  {
    fixtureId: 'fix-58',
    pair1Score: 30,
    pair2Score: 25,
    winnerPairId: 'O07',
  },
  // 09-Dec-2026 (Wednesday) — Orange Quarter-final 3: Alex / Sinoy def. Vinod / Gautham (30–20)
  {
    fixtureId: 'fix-59',
    pair1Score: 20,
    pair2Score: 30,
    winnerPairId: 'O17',
  },
  // 10-Dec-2026 (Thursday) — Blue Group A: Rajiv / Nibin def. Denny / Suchith (21–11)
  {
    fixtureId: 'fix-30',
    pair1Score: 11,
    pair2Score: 21,
    winnerPairId: 'B07',
  },
  // 10-Dec-2026 (Thursday) — Orange Quarter-final 4: Rajesh / Santosh def. Ajith Mathew / Balu (30–18)
  {
    fixtureId: 'fix-60',
    pair1Score: 30,
    pair2Score: 18,
    winnerPairId: 'O08',
  },
  // 11-Dec-2026 (Friday) — Yellow Semifinal 1: Vishnu Krishnan / Jeevan def. Jibin Mathew / Upendra (30–26)
  {
    fixtureId: 'fix-61',
    pair1Score: 26,
    pair2Score: 30,
    winnerPairId: 'Y06',
  },
  // 11-Dec-2026 (Friday) — Yellow Semifinal 2: Jenson / Jolly def. Vicky / Abishek (30–20)
  {
    fixtureId: 'fix-62',
    pair1Score: 20,
    pair2Score: 30,
    winnerPairId: 'Y07',
  },
  // 12-Dec-2026 (Saturday) — Blue Semifinal 1: Rajiv / Nibin def. Jinil / Harijith (30–14)
  {
    fixtureId: 'fix-63',
    pair1Score: 30,
    pair2Score: 14,
    winnerPairId: 'B07',
  },
  // 12-Dec-2026 (Saturday) — Blue Semifinal 2: Anush / Ajmal def. Denny / Suchith (30–14)
  {
    fixtureId: 'fix-64',
    pair1Score: 30,
    pair2Score: 14,
    winnerPairId: 'B02',
  },
  // 12-Dec-2026 (Saturday) — Orange Semifinal 1: Ajas / Akash def. Younus / Ajith TS (30–20)
  {
    fixtureId: 'fix-65',
    pair1Score: 20,
    pair2Score: 30,
    winnerPairId: 'O07',
  },
  // 12-Dec-2026 (Saturday) — Orange Semifinal 2: Alex / Sinoy def. Rajesh / Santosh (30–17)
  {
    fixtureId: 'fix-66',
    pair1Score: 30,
    pair2Score: 17,
    winnerPairId: 'O17',
  },
  // 13-Dec-2026 (Sunday) — Yellow Category Final: Jenson / Jolly def. Vishnu Krishnan / Jeevan (30–20)
  {
    fixtureId: 'fix-67',
    pair1Score: 20,
    pair2Score: 30,
    winnerPairId: 'Y07',
  },
  // 13-Dec-2026 (Sunday) — Blue Category Final: Rajiv / Nibin def. Anush / Ajmal (30–29)
  {
    fixtureId: 'fix-68',
    pair1Score: 30,
    pair2Score: 29,
    winnerPairId: 'B07',
  },
  // 13-Dec-2026 (Sunday) — Orange Category Final: Ajas / Akash def. Alex / Sinoy (30–16)
  {
    fixtureId: 'fix-69',
    pair1Score: 30,
    pair2Score: 16,
    winnerPairId: 'O07',
  },
];
