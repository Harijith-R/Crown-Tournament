import type {
  CategoryId,
  FixtureMatch,
  GroupId,
  KnockoutRoundName,
  MatchStatus,
  OfficialCourt,
} from '../types/tournament';
import { OFFICIAL_PAIRS } from './pairs';
import { SCHEDULE_CAPACITY_CONFIG } from './tournament';

export const OFFICIAL_MATCH_COURTS: readonly OfficialCourt[] =
  SCHEDULE_CAPACITY_CONFIG.officialMatchCourts;

interface RawFixtureSpec {
  date: string;
  isoDate: string;
  day: string;
  court?: OfficialCourt;
  categoryId: CategoryId;
  groupId?: GroupId;
  stage?: 'group' | 'knockout';
  knockoutRound?: KnockoutRoundName;
  knockoutSlotId?: string;
  knockoutMatchLabel?: string;
  pair1Id: string;
  pair2Id: string;
  pair1DisplayName?: string;
  pair2DisplayName?: string;
  status: MatchStatus;
  score?: string;
  winner?: string;
  winnerPairId?: string;
  remarks?: string;
}

const PAIR_LOOKUP = new Map(OFFICIAL_PAIRS.map((pair) => [pair.id, pair]));

/**
 * Authoritative 56 group-stage fixtures (Blue: 12, Orange: 28, Yellow: 16).
 * Chronologically ordered by updated match date while preserving exact CSV dates, days,
 * official match courts (Courts 3, 4, 5), groups, matchups, scores, winners, statuses, and remarks.
 */
const RAW_OFFICIAL_FIXTURES: RawFixtureSpec[] = [
  // 28-Nov-2026 (Saturday) — 8 matches (4 Played, 3 Postponed, 1 To Be Played)
  { date: '28-Nov-2026', isoDate: '2026-11-28', day: 'Saturday', court: 'Court 5', categoryId: 'yellow', groupId: 'B', pair1Id: 'Y04', pair2Id: 'Y06', status: 'Played', score: '21 – 18', winner: 'Vicky / Abishek' },
  { date: '28-Nov-2026', isoDate: '2026-11-28', day: 'Saturday', court: 'Court 5', categoryId: 'orange', groupId: 'A', pair1Id: 'O09', pair2Id: 'O17', status: 'Played', score: '13 – 21', winner: 'Alex / Sinoy' },
  { date: '28-Nov-2026', isoDate: '2026-11-28', day: 'Saturday', court: 'Court 4', categoryId: 'blue', groupId: 'A', pair1Id: 'B01', pair2Id: 'B05', status: 'Withdrawn', score: '21 – 0', winner: 'Denny / Suchith' },
  { date: '28-Nov-2026', isoDate: '2026-11-28', day: 'Saturday', court: 'Court 4', categoryId: 'orange', groupId: 'D', pair1Id: 'O08', pair2Id: 'O12', status: 'Played', score: '21 – 15', winner: 'Rajesh / Santosh' },
  { date: '28-Nov-2026', isoDate: '2026-11-28', day: 'Saturday', court: 'Court 5', categoryId: 'orange', groupId: 'C', pair1Id: 'O07', pair2Id: 'O15', status: 'Played', score: '21 – 23', winner: 'Antony David / Lakshmi Suchith' },
  { date: '07-Dec-2026', isoDate: '2026-12-07', day: 'Monday', court: 'Court 4', categoryId: 'orange', groupId: 'C', pair1Id: 'O03', pair2Id: 'O15', status: 'Played', score: '21 – 13', winner: 'Ajith Mathew / Balu' },
  { date: '28-Nov-2026', isoDate: '2026-11-28', day: 'Saturday', court: 'Court 3', categoryId: 'blue', groupId: 'B', pair1Id: 'B02', pair2Id: 'B08', status: 'Withdrawn', score: '21 – 0', winner: 'Anush / Ajmal' },
  { date: '28-Nov-2026', isoDate: '2026-11-28', day: 'Saturday', court: 'Court 3', categoryId: 'blue', groupId: 'A', pair1Id: 'B05', pair2Id: 'B07', status: 'Withdrawn', score: '0 – 21', winner: 'Rajiv / Nibin' },

  // 29-Nov-2026 (Sunday) — 7 matches (7 Played)
  { date: '29-Nov-2026', isoDate: '2026-11-29', day: 'Sunday', court: 'Court 4', categoryId: 'yellow', groupId: 'A', pair1Id: 'Y07', pair2Id: 'Y09', status: 'Played', score: '21 – 8', winner: 'Jenson / Jolly' },
  { date: '29-Nov-2026', isoDate: '2026-11-29', day: 'Sunday', court: 'Court 3', categoryId: 'orange', groupId: 'A', pair1Id: 'O01', pair2Id: 'O13', status: 'Played', score: '19 – 21', winner: 'Younus / Ajith TS' },
  { date: '29-Nov-2026', isoDate: '2026-11-29', day: 'Sunday', court: 'Court 5', categoryId: 'orange', groupId: 'A', pair1Id: 'O01', pair2Id: 'O05', status: 'Played', score: '14 – 21', winner: 'Anand John / Mahipal' },
  { date: '29-Nov-2026', isoDate: '2026-11-29', day: 'Sunday', court: 'Court 3', categoryId: 'orange', groupId: 'C', pair1Id: 'O03', pair2Id: 'O07', status: 'Played', score: '13 – 21', winner: 'Ajas / Akash' },
  { date: '29-Nov-2026', isoDate: '2026-11-29', day: 'Sunday', court: 'Court 5', categoryId: 'blue', groupId: 'B', pair1Id: 'B04', pair2Id: 'B06', status: 'Played', score: '14 – 21', winner: 'Pramod / Vishnu' },
  { date: '29-Nov-2026', isoDate: '2026-11-29', day: 'Sunday', court: 'Court 4', categoryId: 'orange', groupId: 'A', pair1Id: 'O05', pair2Id: 'O17', status: 'Played', score: '21 – 17', winner: 'Anand John / Mahipal' },
  { date: '29-Nov-2026', isoDate: '2026-11-29', day: 'Sunday', court: 'Court 5', categoryId: 'orange', groupId: 'A', pair1Id: 'O09', pair2Id: 'O13', status: 'Played', score: '12 – 21', winner: 'Younus / Ajith TS' },

  // 30-Nov-2026 (Monday) — 4 matches (2 Played, 2 To Be Played)
  { date: '30-Nov-2026', isoDate: '2026-11-30', day: 'Monday', court: 'Court 4', categoryId: 'orange', groupId: 'B', pair1Id: 'O10', pair2Id: 'O14', status: 'Played', score: '21 – 11', winner: 'Vinu / Dinoop' },
  { date: '04-Dec-2026', isoDate: '2026-12-04', day: 'Friday', court: 'Court 5', categoryId: 'orange', groupId: 'D', pair1Id: 'O12', pair2Id: 'O16', status: 'Played', score: '13 – 21', winner: 'Binu / Ashim' },
  { date: '30-Nov-2026', isoDate: '2026-11-30', day: 'Monday', court: 'Court 4', categoryId: 'orange', groupId: 'A', pair1Id: 'O01', pair2Id: 'O09', status: 'Played', score: '23 – 21', winner: 'Sajith / Vishnu Ullas' },
  { date: '03-Dec-2026', isoDate: '2026-12-03', day: 'Thursday', court: 'Court 3', categoryId: 'orange', groupId: 'A', pair1Id: 'O05', pair2Id: 'O09', status: 'Played', score: '19 – 21', winner: 'Prasanth / Manoj' },

  // 01-Dec-2026 (Tuesday) — 5 matches (4 Played, 1 Postponed)
  { date: '01-Dec-2026', isoDate: '2026-12-01', day: 'Tuesday', court: 'Court 5', categoryId: 'orange', groupId: 'B', pair1Id: 'O02', pair2Id: 'O14', status: 'Played', score: '18 – 21', winner: 'Mansoor / Jithesh' },
  { date: '01-Dec-2026', isoDate: '2026-12-01', day: 'Tuesday', court: 'Court 3', categoryId: 'orange', groupId: 'D', pair1Id: 'O04', pair2Id: 'O12', status: 'Played', score: '21 – 18', winner: 'Arun Kumar / Unni' },
  { date: '01-Dec-2026', isoDate: '2026-12-01', day: 'Tuesday', court: 'Court 5', categoryId: 'yellow', groupId: 'A', pair1Id: 'Y03', pair2Id: 'Y09', status: 'Walkover', score: '21 – 0 (WO)', winner: 'Manoj / Pradeep' },
  { date: '01-Dec-2026', isoDate: '2026-12-01', day: 'Tuesday', court: 'Court 4', categoryId: 'yellow', groupId: 'A', pair1Id: 'Y03', pair2Id: 'Y07', status: 'Played', score: '14 – 21', winner: 'Jenson / Jolly' },
  { date: '01-Dec-2026', isoDate: '2026-12-01', day: 'Tuesday', court: 'Court 5', categoryId: 'blue', groupId: 'B', pair1Id: 'B04', pair2Id: 'B08', status: 'Played', score: '21 – 11', winner: 'Jinil / Harijith' },

  // 02-Dec-2026 (Wednesday) — 4 matches (3 Played, 1 Walkover)
  { date: '02-Dec-2026', isoDate: '2026-12-02', day: 'Wednesday', court: 'Court 5', categoryId: 'yellow', groupId: 'B', pair1Id: 'Y06', pair2Id: 'Y08', status: 'Played', score: '21 – 13', winner: 'Vishnu Krishnan / Jeevan' },
  { date: '02-Dec-2026', isoDate: '2026-12-02', day: 'Wednesday', court: 'Court 4', categoryId: 'orange', groupId: 'D', pair1Id: 'O04', pair2Id: 'O08', status: 'Walkover', score: '0 – 21 (WO)', winner: 'Rajesh / Santosh' },
  { date: '02-Dec-2026', isoDate: '2026-12-02', day: 'Wednesday', court: 'Court 5', categoryId: 'orange', groupId: 'C', pair1Id: 'O03', pair2Id: 'O11', status: 'Played', score: '21 – 18', winner: 'Ajith Mathew / Balu' },
  { date: '02-Dec-2026', isoDate: '2026-12-02', day: 'Wednesday', court: 'Court 3', categoryId: 'orange', groupId: 'C', pair1Id: 'O07', pair2Id: 'O11', status: 'Played', score: '21 – 12', winner: 'Ajas / Akash' },

  // 03-Dec-2026 (Thursday) — 4 scheduled slots (1 Played here + M19 & M46 played on 03-Dec, 3 To Be Played)
  { date: '08-Dec-2026', isoDate: '2026-12-08', day: 'Tuesday', court: 'Court 5', categoryId: 'yellow', groupId: 'A', pair1Id: 'Y01', pair2Id: 'Y03', status: 'Played', score: '21 – 19', winner: 'Jibin Mathew / Upendra' },
  { date: '10-Dec-2026', isoDate: '2026-12-10', day: 'Thursday', court: 'Court 3', categoryId: 'blue', groupId: 'A', pair1Id: 'B01', pair2Id: 'B07', status: 'Played', score: '11 – 21', winner: 'Rajiv / Nibin' },
  { date: '06-Dec-2026', isoDate: '2026-12-06', day: 'Sunday', court: 'Court 5', categoryId: 'yellow', groupId: 'A', pair1Id: 'Y05', pair2Id: 'Y09', status: 'Walkover', score: '21 – 0 (WO)', winner: 'Jayan / Sam Jerry' },
  { date: '03-Dec-2026', isoDate: '2026-12-03', day: 'Thursday', court: 'Court 4', categoryId: 'yellow', groupId: 'A', pair1Id: 'Y05', pair2Id: 'Y07', status: 'Played', score: '6 – 21', winner: 'Jenson / Jolly' },

  // 05-Dec-2026 (Saturday) — 8 matches
  { date: '04-Dec-2026', isoDate: '2026-12-04', day: 'Friday', court: 'Court 5', categoryId: 'orange', groupId: 'B', pair1Id: 'O06', pair2Id: 'O14', status: 'Played', score: '21 – 10', winner: 'Vinod / Gautham' },
  { date: '08-Dec-2026', isoDate: '2026-12-08', day: 'Tuesday', court: 'Court 3', categoryId: 'orange', groupId: 'A', pair1Id: 'O01', pair2Id: 'O17', status: 'Played', score: '13 – 21', winner: 'Alex / Sinoy' },
  { date: '05-Dec-2026', isoDate: '2026-12-05', day: 'Saturday', court: 'Court 3', categoryId: 'blue', groupId: 'B', pair1Id: 'B02', pair2Id: 'B06', status: 'Played', score: '21 – 16', winner: 'Anush / Ajmal' },
  { date: '06-Dec-2026', isoDate: '2026-12-06', day: 'Sunday', court: 'Court 4', categoryId: 'orange', groupId: 'D', pair1Id: 'O04', pair2Id: 'O16', status: 'Played', score: '14 – 21', winner: 'Binu / Ashim' },
  { date: '08-Dec-2026', isoDate: '2026-12-08', day: 'Tuesday', court: 'Court 5', categoryId: 'yellow', groupId: 'A', pair1Id: 'Y01', pair2Id: 'Y07', status: 'Played', score: '21 – 14', winner: 'Jibin Mathew / Upendra' },
  { date: '05-Dec-2026', isoDate: '2026-12-05', day: 'Saturday', court: 'Court 4', categoryId: 'orange', groupId: 'B', pair1Id: 'O06', pair2Id: 'O10', status: 'Played', score: '22 – 20', winner: 'Vinod / Gautham' },
  { date: '08-Dec-2026', isoDate: '2026-12-08', day: 'Tuesday', court: 'Court 4', categoryId: 'yellow', groupId: 'A', pair1Id: 'Y01', pair2Id: 'Y09', status: 'Walkover', score: '21 – 0 (WO)', winner: 'Jibin Mathew / Upendra' },
  { date: '05-Dec-2026', isoDate: '2026-12-05', day: 'Saturday', court: 'Court 5', categoryId: 'yellow', groupId: 'B', pair1Id: 'Y02', pair2Id: 'Y06', status: 'Played', score: '15 – 21', winner: 'Vishnu Krishnan / Jeevan' },

  // 06-Dec-2026 (Sunday) — 8 matches (7 To Be Played, 1 Postponed)
  { date: '04-Dec-2026', isoDate: '2026-12-04', day: 'Friday', court: 'Court 3', categoryId: 'yellow', groupId: 'A', pair1Id: 'Y01', pair2Id: 'Y05', status: 'Played', score: '21 – 5', winner: 'Jibin Mathew / Upendra' },
  { date: '04-Dec-2026', isoDate: '2026-12-04', day: 'Friday', court: 'Court 5', categoryId: 'yellow', groupId: 'A', pair1Id: 'Y03', pair2Id: 'Y05', status: 'Played', score: '21 – 17', winner: 'Manoj / Pradeep' },
  { date: '04-Dec-2026', isoDate: '2026-12-04', day: 'Friday', court: 'Court 5', categoryId: 'yellow', groupId: 'B', pair1Id: 'Y02', pair2Id: 'Y08', status: 'Played', score: '21 – 19', winner: 'Bibu / Vismaya' },
  { date: '07-Dec-2026', isoDate: '2026-12-07', day: 'Monday', court: 'Court 3', categoryId: 'orange', groupId: 'B', pair1Id: 'O02', pair2Id: 'O10', status: 'Played', score: '17 – 21', winner: 'Vinu / Dinoop' },
  { date: '04-Dec-2026', isoDate: '2026-12-04', day: 'Friday', court: 'Court 5', categoryId: 'blue', groupId: 'B', pair1Id: 'B06', pair2Id: 'B08', status: 'Withdrawn', score: '21 – 0', winner: 'Pramod / Vishnu' },
  { date: '03-Dec-2026', isoDate: '2026-12-03', day: 'Thursday', court: 'Court 4', categoryId: 'yellow', groupId: 'B', pair1Id: 'Y04', pair2Id: 'Y08', status: 'Played', score: '21 – 18', winner: 'Vicky / Abishek' },
  { date: '05-Dec-2026', isoDate: '2026-12-05', day: 'Saturday', court: 'Court 4', categoryId: 'blue', groupId: 'A', pair1Id: 'B01', pair2Id: 'B03', status: 'Played', score: '21 – 17', winner: 'Denny / Suchith' },
  { date: '04-Dec-2026', isoDate: '2026-12-04', day: 'Friday', court: 'Court 4', categoryId: 'blue', groupId: 'A', pair1Id: 'B03', pair2Id: 'B07', status: 'Played', score: '19 – 21', winner: 'Rajiv / Nibin' },

  // 07-Dec-2026 (Monday) — 4 matches (3 To Be Played, 1 Postponed)
  { date: '07-Dec-2026', isoDate: '2026-12-07', day: 'Monday', court: 'Court 3', categoryId: 'blue', groupId: 'A', pair1Id: 'B03', pair2Id: 'B05', status: 'Withdrawn', score: '21 – 0', winner: 'Manoj / Vivek' },
  { date: '04-Dec-2026', isoDate: '2026-12-04', day: 'Friday', court: 'Court 5', categoryId: 'orange', groupId: 'A', pair1Id: 'O13', pair2Id: 'O17', status: 'Played', score: '20 – 22', winner: 'Alex / Sinoy' },
  { date: '05-Dec-2026', isoDate: '2026-12-05', day: 'Saturday', court: 'Court 5', categoryId: 'orange', groupId: 'D', pair1Id: 'O08', pair2Id: 'O16', status: 'Played', score: '21 – 13', winner: 'Rajesh / Santosh' },
  { date: '08-Dec-2026', isoDate: '2026-12-08', day: 'Tuesday', court: 'Court 4', categoryId: 'yellow', groupId: 'B', pair1Id: 'Y02', pair2Id: 'Y04', status: 'Walkover', score: '0 – 21 (WO)', winner: 'Vicky / Abishek' },

  // 08-Dec-2026 (Tuesday) — 4 matches
  { date: '09-Dec-2026', isoDate: '2026-12-09', day: 'Wednesday', court: 'Court 5', categoryId: 'orange', groupId: 'B', pair1Id: 'O02', pair2Id: 'O06', status: 'Played', score: '17 – 21', winner: 'Vinod / Gautham' },
  { date: '08-Dec-2026', isoDate: '2026-12-08', day: 'Tuesday', court: 'Court 4', categoryId: 'orange', groupId: 'A', pair1Id: 'O05', pair2Id: 'O13', status: 'Played', score: '18 – 21', winner: 'Younus / Ajith TS' },
  { date: '07-Dec-2026', isoDate: '2026-12-07', day: 'Monday', court: 'Court 3', categoryId: 'blue', groupId: 'B', pair1Id: 'B02', pair2Id: 'B04', status: 'Played', score: '17 – 21', winner: 'Jinil / Harijith' },
  { date: '07-Dec-2026', isoDate: '2026-12-07', day: 'Monday', court: 'Court 5', categoryId: 'orange', groupId: 'C', pair1Id: 'O11', pair2Id: 'O15', status: 'Played', score: '21 – 17', winner: 'Deepesh / Dinesh' },

  // Orange Category — Quarter-finals (30 points per game)
  { date: '09-Dec-2026', isoDate: '2026-12-09', day: 'Wednesday', categoryId: 'orange', stage: 'knockout', knockoutRound: 'Quarter-finals', knockoutSlotId: 'or-qf-1', knockoutMatchLabel: 'QF 1', pair1Id: 'O13', pair2Id: 'O10', status: 'Played', score: '30 – 21', winner: 'Younus / Ajith TS' },
  { date: '09-Dec-2026', isoDate: '2026-12-09', day: 'Wednesday', categoryId: 'orange', stage: 'knockout', knockoutRound: 'Quarter-finals', knockoutSlotId: 'or-qf-2', knockoutMatchLabel: 'QF 2', pair1Id: 'O07', pair2Id: 'O16', status: 'Played', score: '30 – 25', winner: 'Ajas / Akash' },
  { date: '09-Dec-2026', isoDate: '2026-12-09', day: 'Wednesday', categoryId: 'orange', stage: 'knockout', knockoutRound: 'Quarter-finals', knockoutSlotId: 'or-qf-3', knockoutMatchLabel: 'QF 3', pair1Id: 'O06', pair2Id: 'O17', status: 'Played', score: '20 – 30', winner: 'Alex / Sinoy' },
  { date: '10-Dec-2026', isoDate: '2026-12-10', day: 'Thursday', categoryId: 'orange', stage: 'knockout', knockoutRound: 'Quarter-finals', knockoutSlotId: 'or-qf-4', knockoutMatchLabel: 'QF 4', pair1Id: 'O08', pair2Id: 'O03', status: 'Played', score: '30 – 18', winner: 'Rajesh / Santosh' },

  // Semifinals (30 points per game)
  { date: '11-Dec-2026', isoDate: '2026-12-11', day: 'Friday', categoryId: 'yellow', stage: 'knockout', knockoutRound: 'Semifinals', knockoutSlotId: 'yellow-sf-1', knockoutMatchLabel: 'SF 1', pair1Id: 'Y01', pair2Id: 'Y06', status: 'Played', score: '26 – 30', winner: 'Vishnu Krishnan / Jeevan' },
  { date: '11-Dec-2026', isoDate: '2026-12-11', day: 'Friday', categoryId: 'yellow', stage: 'knockout', knockoutRound: 'Semifinals', knockoutSlotId: 'yellow-sf-2', knockoutMatchLabel: 'SF 2', pair1Id: 'Y04', pair2Id: 'Y07', status: 'Played', score: '20 – 30', winner: 'Jenson / Jolly' },
  { date: '12-Dec-2026', isoDate: '2026-12-12', day: 'Saturday', categoryId: 'blue', stage: 'knockout', knockoutRound: 'Semifinals', knockoutSlotId: 'blue-sf-1', knockoutMatchLabel: 'SF 1', pair1Id: 'B07', pair2Id: 'B04', status: 'Played', score: '30 – 14', winner: 'Rajiv / Nibin' },
  { date: '12-Dec-2026', isoDate: '2026-12-12', day: 'Saturday', categoryId: 'blue', stage: 'knockout', knockoutRound: 'Semifinals', knockoutSlotId: 'blue-sf-2', knockoutMatchLabel: 'SF 2', pair1Id: 'B02', pair2Id: 'B01', status: 'Played', score: '30 – 14', winner: 'Anush / Ajmal' },
  { date: '12-Dec-2026', isoDate: '2026-12-12', day: 'Saturday', categoryId: 'orange', stage: 'knockout', knockoutRound: 'Semifinals', knockoutSlotId: 'or-sf-1', knockoutMatchLabel: 'SF 1', pair1Id: 'O13', pair2Id: 'O07', status: 'Played', score: '20 – 30', winner: 'Ajas / Akash' },
  { date: '12-Dec-2026', isoDate: '2026-12-12', day: 'Saturday', categoryId: 'orange', stage: 'knockout', knockoutRound: 'Semifinals', knockoutSlotId: 'or-sf-2', knockoutMatchLabel: 'SF 2', pair1Id: 'O17', pair2Id: 'O08', status: 'Played', score: '30 – 17', winner: 'Alex / Sinoy' },

  // Finals (30 points per game)
  { date: '13-Dec-2026', isoDate: '2026-12-13', day: 'Sunday', categoryId: 'yellow', stage: 'knockout', knockoutRound: 'Final', knockoutSlotId: 'yellow-final', knockoutMatchLabel: 'FINAL', pair1Id: 'Y06', pair2Id: 'Y07', status: 'Played', score: '20 – 30', winner: 'Jenson / Jolly', winnerPairId: 'Y07' },
  { date: '13-Dec-2026', isoDate: '2026-12-13', day: 'Sunday', categoryId: 'blue', stage: 'knockout', knockoutRound: 'Final', knockoutSlotId: 'blue-final', knockoutMatchLabel: 'FINAL', pair1Id: 'B07', pair2Id: 'B02', status: 'Played', score: '30 – 29', winner: 'Rajiv / Nibin', winnerPairId: 'B07' },
  { date: '13-Dec-2026', isoDate: '2026-12-13', day: 'Sunday', categoryId: 'orange', stage: 'knockout', knockoutRound: 'Final', knockoutSlotId: 'or-final', knockoutMatchLabel: 'FINAL', pair1Id: 'O07', pair2Id: 'O17', status: 'Played', score: '30 – 16', winner: 'Ajas / Akash', winnerPairId: 'O07' },
];

export const OFFICIAL_FIXTURES: FixtureMatch[] = RAW_OFFICIAL_FIXTURES.map((spec, index) => {
  const pair1 = PAIR_LOOKUP.get(spec.pair1Id);
  const pair2 = PAIR_LOOKUP.get(spec.pair2Id);
  const pair1Name = spec.pair1DisplayName ?? pair1?.displayName ?? spec.pair1Id;
  const pair2Name = spec.pair2DisplayName ?? pair2?.displayName ?? spec.pair2Id;
  const orderNumber = index + 1;
  const stage = spec.stage ?? 'group';

  return {
    id: `fix-${String(orderNumber).padStart(2, '0')}`,
    matchNumber: spec.knockoutMatchLabel ?? `M${String(orderNumber).padStart(2, '0')}`,
    scheduleOrder: orderNumber,
    date: spec.date,
    isoDate: spec.isoDate,
    day: spec.day,
    court: spec.court,
    categoryId: spec.categoryId,
    groupId: spec.groupId,
    stage,
    stageLabel: spec.knockoutRound ?? 'Group Stage',
    knockoutRound: spec.knockoutRound,
    knockoutSlotId: spec.knockoutSlotId,
    knockoutMatchLabel: spec.knockoutMatchLabel,
    match: `${pair1Name} vs ${pair2Name}`,
    pair1Id: spec.pair1Id,
    pair2Id: spec.pair2Id,
    pair1DisplayName: spec.pair1DisplayName,
    pair2DisplayName: spec.pair2DisplayName,
    score: spec.score ?? '',
    winner: spec.winner ?? '',
    winnerPairId: spec.winnerPairId,
    status: spec.status,
    remarks: spec.remarks ?? '',
  };
});

export const OFFICIAL_FIXTURE_DATES: string[] = Array.from(
  new Set(
    [...OFFICIAL_FIXTURES]
      .sort((a, b) => a.isoDate.localeCompare(b.isoDate))
      .map((f) => f.date)
  )
);
