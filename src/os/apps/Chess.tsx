import { useEffect, useMemo, useState } from 'react';
import { apply, bestMove, initialState, inCheck, kingSquare, legalMoves, outcome, SYMBOL, toSan, type Move, type State } from '../chess-engine';
import { useOs } from '../context';

const QUIPS = [
  'Hmm, interesting...',
  'I saw that coming in a boring lecture.',
  'Classic.',
  'You play like a frontend dev. Pretty, but...',
  'Is that your final answer?',
  'My turn. Do not refresh.',
];

export function Chess() {
  const { sound } = useOs();
  const [state, setState] = useState<State>(initialState);
  const [sel, setSel] = useState<number | null>(null);
  const [log, setLog] = useState<string[]>([]);
  const [last, setLast] = useState<Move | null>(null);
  const [quip, setQuip] = useState('Your move. You are white.');
  const [level, setLevel] = useState(2);

  const moves = useMemo(() => legalMoves(state), [state]);
  const res = useMemo(() => outcome(state), [state]);
  const targets = sel === null ? [] : moves.filter((m) => m.from === sel);
  const check = inCheck(state) ? kingSquare(state.board, state.turn) : -1;

  const play = (m: Move) => {
    const san = toSan(state, m);
    sound('click');
    setLog((l) => [...l, san]);
    setLast(m);
    setState(apply(state, m));
    setSel(null);
  };

  useEffect(() => {
    if (state.turn !== 'b' || res.over) return;
    const t = setTimeout(() => {
      const m = bestMove(state, level);
      if (!m) return;
      setQuip(QUIPS[Math.floor(Math.random() * QUIPS.length)]);
      play(m);
    }, 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, res.over, level]);

  useEffect(() => {
    if (!res.over) return;
    if (res.result === 'checkmate' && res.winner === 'w') {
      sound('ding');
      setQuip('Checkmate. Okay, you are hired. Send me a message!');
    } else if (res.result === 'checkmate') {
      sound('error');
      setQuip('Checkmate! GG. Want a rematch?');
    } else setQuip('Stalemate. We both lose, somehow.');
  }, [res, sound]);

  const click = (i: number) => {
    if (state.turn !== 'w' || res.over) return;
    const m = targets.find((t) => t.to === i);
    if (m) return play(m);
    const p = state.board[i];
    setSel(p && p[0] === 'w' ? i : null);
  };

  const reset = () => {
    setState(initialState());
    setLog([]);
    setLast(null);
    setSel(null);
    setQuip('Fresh board. Your move.');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1, minHeight: 0 }}>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center', fontSize: 13 }}>
        <button className="btn" onClick={reset}>
          New game
        </button>
        <label>
          Level{' '}
          <select value={level} onChange={(e) => setLevel(+e.target.value)} className="sunken" style={{ border: 0, padding: 3 }}>
            <option value={1}>Lecture break</option>
            <option value={2}>Club player</option>
            <option value={3}>Naman, focused</option>
          </select>
        </label>
      </div>
      <div className="sunken" style={{ padding: '6px 10px', fontSize: 13, background: '#121212', color: '#f5a524', fontFamily: 'var(--mono)' }}>
        ♞ Naman-bot: {state.turn === 'b' && !res.over ? 'thinking...' : quip}
      </div>
      <div style={{ flex: 1, minHeight: 0, display: 'grid', placeItems: 'center' }}>
        <div
          style={{
            aspectRatio: '1',
            height: '100%',
            maxWidth: '100%',
            display: 'grid',
            gridTemplateColumns: 'repeat(8, 1fr)',
            gridTemplateRows: 'repeat(8, 1fr)',
            border: '4px solid #121212',
            boxShadow: '4px 4px 0 rgba(0,0,0,.35)',
          }}
        >
          {state.board.map((p, i) => {
            const dark = ((i >> 3) + (i & 7)) % 2 === 1;
            const isTarget = targets.some((t) => t.to === i);
            const isLast = last && (last.from === i || last.to === i);
            let bg = dark ? '#7a4d2b' : '#f0d9b5';
            if (isLast) bg = dark ? '#a8892e' : '#e6d36b';
            if (sel === i) bg = '#5fa86b';
            if (check === i) bg = '#d94a3d';
            return (
              <button
                key={i}
                onClick={() => click(i)}
                aria-label={`square ${'abcdefgh'[i & 7]}${8 - (i >> 3)}${p ? ` ${p}` : ''}`}
                style={{
                  background: bg,
                  border: 0,
                  padding: 0,
                  position: 'relative',
                  cursor: state.turn === 'w' ? 'pointer' : 'wait',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: 'min(5.2vh, 5.2vw)',
                  lineHeight: 1,
                  color: p?.[0] === 'w' ? '#fff' : '#111',
                  textShadow: p?.[0] === 'w' ? '0 0 1px #000, 1px 1px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000' : '0 0 1px #fff8',
                }}
              >
                {p ? SYMBOL[p[1]] : ''}
                {isTarget && (
                  <span
                    style={{
                      position: 'absolute',
                      width: p ? '86%' : '28%',
                      height: p ? '86%' : '28%',
                      borderRadius: '50%',
                      border: p ? '4px solid rgba(0,0,0,.35)' : 0,
                      background: p ? 'none' : 'rgba(0,0,0,.28)',
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
      <div className="statusbar">
        <div style={{ overflow: 'hidden', whiteSpace: 'nowrap', fontFamily: 'var(--mono)' }}>
          {(() => {
            if (!log.length) return 'No moves yet';
            const full = log.map((m, i) => (i % 2 === 0 ? `${i / 2 + 1}. ${m}` : m)).join(' ');
            return full.length > 48 ? `…${full.slice(-48)}` : full;
          })()}
        </div>
        <div>{res.over ? 'Game over' : state.turn === 'w' ? 'White to move' : 'Black to move'}</div>
      </div>
    </div>
  );
}
