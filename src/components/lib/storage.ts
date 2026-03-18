export interface LeaderboardEntry {
  name: string;
  score: number;
  accuracy: number;
  category: string;
  difficulty: string;
  date: string;
  avgTime: number;
}

export interface SessionResult {
  score: number;
  accuracy: number;
  date: string;
}

const LEADERBOARD_KEY = "quiz_leaderboard";
const HISTORY_KEY = "quiz_history";

export function getLeaderboard(): LeaderboardEntry[] {
  try {
    return JSON.parse(localStorage.getItem(LEADERBOARD_KEY) || "[]");
  } catch { return []; }
}

export function addToLeaderboard(entry: LeaderboardEntry) {
  const board = getLeaderboard();
  board.push(entry);
  board.sort((a, b) => b.score - a.score);
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(board.slice(0, 50)));
}

export function getHistory(): SessionResult[] {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  } catch { return []; }
}

export function addToHistory(result: SessionResult) {
  const history = getHistory();
  history.push(result);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(-20)));
}
