// A small, self-contained chess engine: legal move generation (with castling and
// promotion to queen) and an alpha-beta search for the bot.

export type Color = 'w' | 'b';
export type Piece = `${Color}${'P' | 'N' | 'B' | 'R' | 'Q' | 'K'}`;
export type Square = Piece | null;
export type Board = Square[]; // 64 squares, index = row * 8 + col, row 0 = rank 8

export type Move = { from: number; to: number; promo?: boolean; castle?: 'K' | 'Q' };

export type State = {
  board: Board;
  turn: Color;
  castling: { wK: boolean; wQ: boolean; bK: boolean; bQ: boolean };
};

export function initialState(): State {
  const back = ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'] as const;
  const board: Board = Array(64).fill(null);
  for (let c = 0; c < 8; c++) {
    board[c] = `b${back[c]}`;
    board[8 + c] = 'bP';
    board[48 + c] = 'wP';
    board[56 + c] = `w${back[c]}`;
  }
  return { board, turn: 'w', castling: { wK: true, wQ: true, bK: true, bQ: true } };
}

const rc = (i: number) => [i >> 3, i & 7] as const;
const on = (r: number, c: number) => r >= 0 && r < 8 && c >= 0 && c < 8;
const enemy = (c: Color): Color => (c === 'w' ? 'b' : 'w');

const KN = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
const KG = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
const DIAG = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
const ORTH = [[-1, 0], [1, 0], [0, -1], [0, 1]];

export function attacked(board: Board, sq: number, by: Color): boolean {
  const [r, c] = rc(sq);
  const pr = by === 'w' ? r + 1 : r - 1;
  for (const dc of [-1, 1]) if (on(pr, c + dc) && board[pr * 8 + c + dc] === `${by}P`) return true;
  for (const [dr, dc] of KN) if (on(r + dr, c + dc) && board[(r + dr) * 8 + c + dc] === `${by}N`) return true;
  for (const [dr, dc] of KG) if (on(r + dr, c + dc) && board[(r + dr) * 8 + c + dc] === `${by}K`) return true;
  const slide = (dirs: number[][], kinds: string) => {
    for (const [dr, dc] of dirs) {
      let rr = r + dr;
      let cc = c + dc;
      while (on(rr, cc)) {
        const p = board[rr * 8 + cc];
        if (p) {
          if (p[0] === by && kinds.includes(p[1])) return true;
          break;
        }
        rr += dr;
        cc += dc;
      }
    }
    return false;
  };
  return slide(DIAG, 'BQ') || slide(ORTH, 'RQ');
}

export const kingSquare = (board: Board, color: Color) => board.indexOf(`${color}K`);
export const inCheck = (s: State, color: Color = s.turn) => attacked(s.board, kingSquare(s.board, color), enemy(color));

function pseudo(s: State): Move[] {
  const { board, turn } = s;
  const moves: Move[] = [];
  for (let i = 0; i < 64; i++) {
    const p = board[i];
    if (!p || p[0] !== turn) continue;
    const [r, c] = rc(i);
    const add = (to: number) => moves.push({ from: i, to, promo: p[1] === 'P' && (to < 8 || to >= 56) });
    switch (p[1]) {
      case 'P': {
        const d = turn === 'w' ? -1 : 1;
        const start = turn === 'w' ? 6 : 1;
        if (on(r + d, c) && !board[(r + d) * 8 + c]) {
          add((r + d) * 8 + c);
          if (r === start && !board[(r + 2 * d) * 8 + c]) add((r + 2 * d) * 8 + c);
        }
        for (const dc of [-1, 1]) {
          const t = board[(r + d) * 8 + c + dc];
          if (on(r + d, c + dc) && t && t[0] !== turn) add((r + d) * 8 + c + dc);
        }
        break;
      }
      case 'N':
      case 'K':
        for (const [dr, dc] of p[1] === 'N' ? KN : KG) {
          if (!on(r + dr, c + dc)) continue;
          const t = board[(r + dr) * 8 + c + dc];
          if (!t || t[0] !== turn) add((r + dr) * 8 + c + dc);
        }
        break;
      default: {
        const dirs = p[1] === 'B' ? DIAG : p[1] === 'R' ? ORTH : [...DIAG, ...ORTH];
        for (const [dr, dc] of dirs) {
          let rr = r + dr;
          let cc = c + dc;
          while (on(rr, cc)) {
            const t = board[rr * 8 + cc];
            if (t && t[0] === turn) break;
            add(rr * 8 + cc);
            if (t) break;
            rr += dr;
            cc += dc;
          }
        }
      }
    }
  }
  // castling
  const row = turn === 'w' ? 7 : 0;
  const k = row * 8 + 4;
  if (board[k] === `${turn}K` && !attacked(board, k, enemy(turn))) {
    const rights = s.castling;
    const canK = turn === 'w' ? rights.wK : rights.bK;
    const canQ = turn === 'w' ? rights.wQ : rights.bQ;
    if (canK && board[k + 3] === `${turn}R` && !board[k + 1] && !board[k + 2] && !attacked(board, k + 1, enemy(turn)))
      moves.push({ from: k, to: k + 2, castle: 'K' });
    if (canQ && board[k - 4] === `${turn}R` && !board[k - 1] && !board[k - 2] && !board[k - 3] && !attacked(board, k - 1, enemy(turn)))
      moves.push({ from: k, to: k - 2, castle: 'Q' });
  }
  return moves;
}

export function apply(s: State, m: Move): State {
  const board = s.board.slice();
  const p = board[m.from]!;
  board[m.to] = m.promo ? (`${p[0]}Q` as Piece) : p;
  board[m.from] = null;
  if (m.castle) {
    const row = m.from >> 3;
    if (m.castle === 'K') {
      board[row * 8 + 5] = board[row * 8 + 7];
      board[row * 8 + 7] = null;
    } else {
      board[row * 8 + 3] = board[row * 8];
      board[row * 8] = null;
    }
  }
  const castling = { ...s.castling };
  const touch = (sq: number) => {
    if (sq === 60) castling.wK = castling.wQ = false;
    if (sq === 4) castling.bK = castling.bQ = false;
    if (sq === 63) castling.wK = false;
    if (sq === 56) castling.wQ = false;
    if (sq === 7) castling.bK = false;
    if (sq === 0) castling.bQ = false;
  };
  touch(m.from);
  touch(m.to);
  return { board, turn: enemy(s.turn), castling };
}

export function legalMoves(s: State): Move[] {
  return pseudo(s).filter((m) => {
    const n = apply(s, m);
    return !attacked(n.board, kingSquare(n.board, s.turn), n.turn);
  });
}

export type Outcome = { over: false } | { over: true; result: 'checkmate' | 'stalemate'; winner?: Color };

export function outcome(s: State): Outcome {
  if (legalMoves(s).length) return { over: false };
  return inCheck(s) ? { over: true, result: 'checkmate', winner: enemy(s.turn) } : { over: true, result: 'stalemate' };
}

// ---- evaluation & search ----
const VAL: Record<string, number> = { P: 100, N: 310, B: 330, R: 500, Q: 900, K: 0 };
const CENTER = [0, 1, 2, 3, 3, 2, 1, 0];

function evaluate(board: Board): number {
  let score = 0;
  for (let i = 0; i < 64; i++) {
    const p = board[i];
    if (!p) continue;
    const [r, c] = rc(i);
    let v = VAL[p[1]];
    if (p[1] === 'N' || p[1] === 'B') v += (CENTER[r] + CENTER[c]) * 4;
    if (p[1] === 'P') v += (p[0] === 'w' ? 6 - r : r - 1) * 6 + (c > 1 && c < 6 ? CENTER[r] * 3 : 0);
    score += p[0] === 'w' ? v : -v;
  }
  return score;
}

function search(s: State, depth: number, alpha: number, beta: number): number {
  const moves = legalMoves(s);
  if (!moves.length) return inCheck(s) ? (s.turn === 'w' ? -100000 - depth : 100000 + depth) : 0;
  if (depth === 0) return evaluate(s.board);
  // captures first for better pruning
  moves.sort((a, b) => (s.board[b.to] ? VAL[s.board[b.to]![1]] : 0) - (s.board[a.to] ? VAL[s.board[a.to]![1]] : 0));
  if (s.turn === 'w') {
    let best = -Infinity;
    for (const m of moves) {
      best = Math.max(best, search(apply(s, m), depth - 1, alpha, beta));
      alpha = Math.max(alpha, best);
      if (alpha >= beta) break;
    }
    return best;
  }
  let best = Infinity;
  for (const m of moves) {
    best = Math.min(best, search(apply(s, m), depth - 1, alpha, beta));
    beta = Math.min(beta, best);
    if (alpha >= beta) break;
  }
  return best;
}

export function bestMove(s: State, depth = 3): Move | null {
  const moves = legalMoves(s);
  if (!moves.length) return null;
  let best: Move[] = [];
  let bestScore = s.turn === 'w' ? -Infinity : Infinity;
  for (const m of moves) {
    const v = search(apply(s, m), depth - 1, -Infinity, Infinity);
    const better = s.turn === 'w' ? v > bestScore : v < bestScore;
    if (better) {
      bestScore = v;
      best = [m];
    } else if (v === bestScore) best.push(m);
  }
  return best[Math.floor(Math.random() * best.length)];
}

export const SYMBOL: Record<string, string> = { K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟' };

export function toSan(s: State, m: Move): string {
  if (m.castle) return m.castle === 'K' ? 'O-O' : 'O-O-O';
  const p = s.board[m.from]!;
  const files = 'abcdefgh';
  const sq = (i: number) => `${files[i & 7]}${8 - (i >> 3)}`;
  const cap = s.board[m.to] ? 'x' : '';
  const piece = p[1] === 'P' ? (cap ? files[m.from & 7] : '') : p[1];
  const after = apply(s, m);
  const check = outcome(after).over && inCheck(after) ? '#' : inCheck(after) ? '+' : '';
  return `${piece}${cap}${sq(m.to)}${m.promo ? '=Q' : ''}${check}`;
}
