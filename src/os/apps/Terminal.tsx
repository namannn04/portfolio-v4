import { useEffect, useRef, useState, type ReactNode } from 'react';
import { about, experience, profile, projects, skills, socials } from '../data';
import { useOs, type AppProps } from '../context';

type Line = { id: number; node: ReactNode };
let lid = 0;

const C = ({ c, children }: { c: string; children: ReactNode }) => <span style={{ color: c }}>{children}</span>;
const G = '#39ff7a';
const A = '#f5a524';
const M = '#7f8c8d';

const FILES: Record<string, string> = {
  'about.txt': about[0],
  'contact.txt': `email: ${profile.email}\n${socials.map((s) => `${s.label.toLowerCase()}: ${s.url}`).join('\n')}`,
  'secret.txt': 'There is no secret. Or is there? Try: sudo hire naman',
};

const COMMANDS = ['help', 'whoami', 'about', 'experience', 'projects', 'skills', 'contact', 'socials', 'resume', 'neofetch', 'ls', 'cat', 'open', 'echo', 'date', 'clear', 'history', 'chess', 'sudo', 'exit'];

function neofetch() {
  const art = [
    '  _   _ ____  ',
    ' | \\ | |  _ \\ ',
    ' |  \\| | | | |',
    ' | |\\  | |_| |',
    ' |_| \\_|____/ ',
    '              ',
  ];
  const info: [string, string][] = [
    ['user', 'namannn04@namanos'],
    ['os', 'NamanOS v4.0 (Three.js kernel)'],
    ['role', profile.role],
    ['work', `${experience[0].roles[0].title} @ ${experience[0].company}`],
    ['stack', 'Next.js, TypeScript, Node, Python'],
    ['location', profile.location],
    ['uptime', `${new Date().getFullYear() - 2023}+ years of shipping`],
  ];
  return (
    <div style={{ display: 'flex', gap: 18 }}>
      <pre style={{ margin: 0, color: A }}>{art.join('\n')}</pre>
      <div>
        {info.map(([k, v]) => (
          <div key={k}>
            <C c={A}>{k.padEnd(9)}</C>
            {v}
          </div>
        ))}
        <div style={{ marginTop: 4 }}>
          {['#e8534a', A, G, '#3d7fe0', '#b46ae0', '#36c5d6'].map((c) => (
            <span key={c} style={{ background: c }}>
              {'   '}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Terminal({ winId }: AppProps) {
  const os = useOs();
  const [lines, setLines] = useState<Line[]>(() => [
    { id: lid++, node: <C c={M}>NamanOS shell (nsh) 4.0. Type <C c={A}>help</C> to see what I can do.</C> },
  ]);
  const [input, setInput] = useState('');
  const [hist, setHist] = useState<string[]>([]);
  const [hi, setHi] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottom.current?.scrollIntoView({ block: 'end' });
  }, [lines]);
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const print = (...nodes: ReactNode[]) => setLines((l) => [...l, ...nodes.map((node) => ({ id: lid++, node }))]);

  const run = (raw: string) => {
    const cmd = raw.trim();
    print(
      <span>
        <C c={G}>namannn04@namanos</C>:<C c="#3d9be0">~</C>$ {cmd}
      </span>,
    );
    if (!cmd) return;
    setHist((h) => [...h, cmd]);
    const [name, ...args] = cmd.split(/\s+/);
    const arg = args.join(' ');
    switch (name.toLowerCase()) {
      case 'help':
        print(
          <div>
            {[
              ['whoami', 'who is this guy?'],
              ['about', 'the short story'],
              ['experience', 'where I have worked'],
              ['projects', 'things I have built'],
              ['skills', 'my inventory'],
              ['contact / socials', 'how to reach me'],
              ['resume', 'open my resume'],
              ['neofetch', 'system info, but make it me'],
              ['ls / cat <file>', 'poke around the filesystem'],
              ['open <app>', 'showcase, projects, chess, mail, resume...'],
              ['clear, history, date, echo, exit', 'the usual'],
            ].map(([c, d]) => (
              <div key={c}>
                <C c={A}>{c.padEnd(34)}</C>
                <C c={M}>{d}</C>
              </div>
            ))}
          </div>,
        );
        break;
      case 'whoami':
        print(`${profile.name}: ${profile.role}. ${profile.titles.join(' · ')}.`);
        break;
      case 'about':
        print(<span style={{ whiteSpace: 'normal' }}>{about[0]}</span>);
        break;
      case 'experience':
        print(
          ...experience.map((e) => (
            <span>
              <C c={A}>{e.period.padEnd(22)}</C>
              {e.roles[0].title} @ <b>{e.company}</b>
              {e.roles.length > 1 && <C c={M}> (+{e.roles.length - 1} earlier role{e.roles.length > 2 ? 's' : ''})</C>}
            </span>
          )),
        );
        break;
      case 'projects':
        print(
          ...projects.map((p) => (
            <span>
              <C c={A}>{p.title.padEnd(26)}</C>
              <C c={M}>{p.tags.slice(0, 3).join(', ')}</C>
            </span>
          )),
          <C c={M}>Tip: "open projects" for screenshots and details.</C>,
        );
        break;
      case 'skills':
        print(
          ...Object.entries(skills).map(([g, s]) => (
            <span style={{ whiteSpace: 'normal' }}>
              <C c={A}>{g}:</C> {s.join(', ')}
            </span>
          )),
        );
        break;
      case 'contact':
      case 'socials':
        print(
          <span>
            <C c={A}>email</C> <a href={`mailto:${profile.email}`} style={{ color: G }}>{profile.email}</a>
          </span>,
          ...socials.map((s) => (
            <span>
              <C c={A}>{s.label.toLowerCase().padEnd(9)}</C>
              <a href={s.url} target="_blank" rel="noreferrer" style={{ color: G }}>
                {s.url}
              </a>
            </span>
          )),
        );
        break;
      case 'resume':
        os.open('resume');
        print('Opening Resume.pdf ...');
        break;
      case 'neofetch':
        print(neofetch());
        break;
      case 'ls':
        print(
          <span>
            {Object.keys(FILES).map((f) => (
              <span key={f} style={{ marginRight: 16 }}>
                {f}
              </span>
            ))}
            <C c="#3d9be0">projects/ experience/</C>
          </span>,
        );
        break;
      case 'cat':
        if (!arg) print(<C c="#e8534a">cat: missing file operand</C>);
        else if (FILES[arg]) print(<span style={{ whiteSpace: 'pre-wrap' }}>{FILES[arg]}</span>);
        else print(<C c="#e8534a">cat: {arg}: No such file or directory</C>);
        break;
      case 'open': {
        const map: Record<string, [string, Record<string, unknown>?]> = {
          showcase: ['explorer'],
          about: ['explorer', { page: 'about' }],
          projects: ['explorer', { page: 'projects' }],
          experience: ['explorer', { page: 'experience' }],
          skills: ['explorer', { page: 'skills' }],
          contact: ['mail'],
          mail: ['mail'],
          resume: ['resume'],
          chess: ['chess'],
          notepad: ['welcome'],
          terminal: ['terminal'],
        };
        const target = map[arg.toLowerCase()];
        if (target) {
          os.open(target[0], target[1]);
          print(`Opening ${arg}...`);
        } else print(<C c="#e8534a">open: unknown app "{arg}". Try: {Object.keys(map).join(', ')}</C>);
        break;
      }
      case 'chess':
        os.open('chess');
        print('Setting up the board. Good luck, you will need it ♞');
        break;
      case 'echo':
        print(arg);
        break;
      case 'date':
        print(new Date().toString());
        break;
      case 'history':
        print(...[...hist, cmd].map((h, i) => `${String(i + 1).padStart(4)}  ${h}`));
        break;
      case 'clear':
        setLines([]);
        break;
      case 'sudo':
        if (/hire\s+naman/i.test(arg)) {
          print(<C c={G}>[sudo] permission granted. Excellent decision.</C>, 'Opening a message to Naman...');
          os.sound('ding');
          setTimeout(() => os.open('mail'), 500);
        } else {
          os.sound('error');
          print(<C c="#e8534a">namannn04 is not in the sudoers file. This incident will be reported.</C>);
        }
        break;
      case 'rm':
        if (arg.includes('-rf')) {
          os.sound('error');
          print(<C c="#e8534a">Nice try. This portfolio is read-only.</C>);
          break;
        }
        print(<C c="#e8534a">rm: permission denied</C>);
        break;
      case 'exit':
        os.close(winId);
        break;
      default:
        os.sound('error');
        print(<C c="#e8534a">nsh: command not found: {name}. Type "help".</C>);
    }
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      run(input);
      setInput('');
      setHi(-1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const n = hi < 0 ? hist.length - 1 : Math.max(0, hi - 1);
      if (hist[n] !== undefined) {
        setHi(n);
        setInput(hist[n]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const n = hi + 1;
      if (hi >= 0 && n < hist.length) {
        setHi(n);
        setInput(hist[n]);
      } else {
        setHi(-1);
        setInput('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const [first, ...rest] = input.split(' ');
      if (rest.length === 0) {
        const m = COMMANDS.filter((c) => c.startsWith(first));
        if (m.length === 1) setInput(m[0] + ' ');
        else if (m.length > 1) print(m.join('  '));
      } else if (first === 'cat') {
        const m = Object.keys(FILES).filter((f) => f.startsWith(rest.join(' ')));
        if (m.length === 1) setInput(`cat ${m[0]}`);
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <div
      className="scroll select-text"
      onClick={() => window.getSelection()?.isCollapsed && inputRef.current?.focus()}
      style={{
        flex: 1,
        background: '#0a0f0a',
        color: '#d7ffd9',
        font: '19px/1.25 var(--pixel)',
        padding: '8px 10px',
        whiteSpace: 'pre',
        boxShadow: 'inset 1px 1px 0 var(--shadow), inset -1px -1px 0 #fff, inset 2px 2px 0 #000',
      }}
    >
      {lines.map((l) => (
        <div key={l.id}>{l.node}</div>
      ))}
      <div style={{ display: 'flex' }} ref={bottom}>
        <span>
          <C c={G}>namannn04@namanos</C>:<C c="#3d9be0">~</C>${' '}
        </span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKey}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          aria-label="Terminal input"
          style={{ flex: 1, background: 'none', border: 0, outline: 'none', color: 'inherit', font: 'inherit', caretColor: G, padding: 0 }}
        />
      </div>
    </div>
  );
}
