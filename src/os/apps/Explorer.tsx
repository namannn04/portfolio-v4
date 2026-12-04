import { useEffect, useRef, useState } from 'react';
import { about, experience, profile, projects, skills, socials, type Project } from '../data';
import { useOs, type AppProps } from '../context';
import './explorer.css';

const PAGES = ['home', 'about', 'experience', 'projects', 'skills', 'contact'] as const;
type Page = (typeof PAGES)[number];

export function Explorer({ props }: AppProps) {
  const initial = (props?.page as Page) ?? 'home';
  const [history, setHistory] = useState<Page[]>([initial]);
  const [idx, setIdx] = useState(0);
  const [loading, setLoading] = useState(false);
  const page = history[idx];
  const scroller = useRef<HTMLDivElement>(null);
  const { sound } = useOs();

  const go = (p: Page) => {
    if (p === page) return;
    sound('click');
    setHistory((h) => [...h.slice(0, idx + 1), p]);
    setIdx((i) => i + 1);
  };

  // Re-open with a different page from outside (e.g. terminal "open projects").
  useEffect(() => {
    if (props?.page && props.page !== page) go(props.page as Page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props?.page]);

  useEffect(() => {
    setLoading(true);
    scroller.current?.scrollTo({ top: 0 });
    const t = setTimeout(() => setLoading(false), 260);
    return () => clearTimeout(t);
  }, [page]);

  return (
    <div className="exp">
      <div className="exp-toolbar">
        <button className="btn exp-nav" disabled={idx === 0} onClick={() => setIdx(idx - 1)} aria-label="Back">
          ◀ Back
        </button>
        <button className="btn exp-nav" disabled={idx >= history.length - 1} onClick={() => setIdx(idx + 1)} aria-label="Forward">
          ▶
        </button>
        <button className="btn exp-nav" onClick={() => go('home')} aria-label="Home">
          ⌂
        </button>
        <div className="exp-address sunken">
          <span className="muted">https://</span>namandadhich.in/{page === 'home' ? '' : page}
        </div>
        <div className={`exp-globe ${loading ? 'busy' : ''}`} title={loading ? 'Loading' : 'Done'} aria-hidden />
      </div>
      <div className="exp-main">
        <nav className="exp-side">
          <img src={profile.photoDark} alt="" className="exp-side-photo" />
          <div className="exp-side-name">
            NAMAN
            <br />
            DADHICH
          </div>
          <div className="exp-side-role">{profile.role}</div>
          {PAGES.map((p) => (
            <button key={p} className={`exp-link ${page === p ? 'on' : ''}`} onClick={() => go(p)}>
              {page === p ? '▸ ' : ''}
              {p.toUpperCase()}
            </button>
          ))}
        </nav>
        <div className="exp-page sunken scroll select-text" ref={scroller}>
          <div className={`exp-content ${loading ? 'loading' : ''}`}>
            {page === 'home' && <Home go={go} />}
            {page === 'about' && <About />}
            {page === 'experience' && <ExperiencePage />}
            {page === 'projects' && <Projects />}
            {page === 'skills' && <Skills />}
            {page === 'contact' && <Contact />}
          </div>
        </div>
      </div>
    </div>
  );
}

function Typer({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[i % words.length];
    const t = setTimeout(
      () => {
        if (!del && n < word.length) setN(n + 1);
        else if (!del) setDel(true);
        else if (n > 0) setN(n - 1);
        else {
          setDel(false);
          setI(i + 1);
        }
      },
      !del && n === word.length ? 1600 : del ? 40 : 85,
    );
    return () => clearTimeout(t);
  }, [i, n, del, words]);
  return (
    <span className="typer">
      {words[i % words.length].slice(0, n)}
      <i>_</i>
    </span>
  );
}

function Home({ go }: { go: (p: Page) => void }) {
  const current = experience.find((e) => e.current)!;
  return (
    <div className="home">
      <div className="home-hero">
        <div>
          <div className="eyebrow">● ONLINE · {profile.location}</div>
          <h1>
            Naman
            <br />
            Dadhich
          </h1>
          <div className="home-role">
            &gt; <Typer words={['Full Stack Developer', 'Full Stack Engineer @ Flickly', 'Growth @ Geek Room', 'Open Source Contributor', 'Freelancer', 'Chess enjoyer ♞']} />
          </div>
          <p className="lead">
            I build stylish, clean and responsive interfaces backed by robust, scalable systems. Mostly Next.js and TypeScript, with a growing amount
            of Python and AI agents.
          </p>
          <div className="home-actions">
            <button className="btn primary" onClick={() => go('projects')}>
              ⚔ View Projects
            </button>
            <button className="btn" onClick={() => go('contact')}>
              ✉ Hire Me
            </button>
          </div>
        </div>
        <div className="home-photo">
          <img src={profile.photo} alt="Naman Dadhich" />
          <div className="photo-tag">namannn04.jpg</div>
        </div>
      </div>

      <div className="stat-row">
        <div className="stat">
          <b>2+</b>
          <span>years building for the web</span>
        </div>
        <div className="stat">
          <b>{projects.length}</b>
          <span>projects built</span>
        </div>
        <div className="stat">
          <b>{Object.values(skills).flat().length}</b>
          <span>tools in the inventory</span>
        </div>
        <div className="stat">
          <b>MLH</b>
          <span>hackathons organised & mentored</span>
        </div>
      </div>

      <div className="now-card" onClick={() => go('experience')} role="button" tabIndex={0}>
        <span className="pill">NOW</span>
        <div>
          <b>{current.roles[0].title}</b> at <b>{current.company}</b>
          <div className="muted">{current.period} · content publishing, AI-assisted survey tools, admin workflows, SEO</div>
        </div>
        <span className="arrow">→</span>
      </div>

      <h2 className="section-h">Featured builds</h2>
      <div className="feat-grid">
        {projects
          .filter((p) => p.featured)
          .map((p) => (
            <button key={p.id} className="feat" onClick={() => go('projects')}>
              {p.image ? <img src={p.image} alt="" /> : <div className="feat-ph">{p.title}</div>}
              <span>
                {p.title}
                {p.date && <small className="pdate">{p.date}</small>}
              </span>
            </button>
          ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <div>
      <div className="eyebrow">PLAYER INFO</div>
      <h1>About me</h1>
      <div className="about-grid">
        <div>
          {about.map((p, i) => (
            <p key={i} className={i === 0 ? 'lead' : ''}>
              {p}
            </p>
          ))}
        </div>
        <aside className="about-aside">
          <img src={profile.photo} alt="Naman Dadhich" />
          <div className="kv">
            <span>🎓 Education</span>
            <b>{profile.education.degree}</b>
            <span className="muted">
              {profile.education.school}, {profile.education.year}
            </span>
          </div>
          <div className="kv">
            <span>📍 Location</span>
            <b>{profile.location}</b>
            <span className="muted">{profile.availability}</span>
          </div>
          <div className="kv">
            <span>♞ Off the clock</span>
            <b>Chess, music, recharging</b>
          </div>
        </aside>
      </div>
    </div>
  );
}

function ExperiencePage() {
  const [sel, setSel] = useState(experience[0].id);
  const e = experience.find((x) => x.id === sel)!;
  return (
    <div>
      <div className="eyebrow">BATTLE LOG</div>
      <h1>Experience</h1>
      <p className="lead">A journey through the roles that shaped how I build software and lead teams.</p>
      <div className="xp">
        <div className="xp-list">
          {experience.map((x) => (
            <button key={x.id} className={`xp-item ${x.id === sel ? 'on' : ''}`} onClick={() => setSel(x.id)}>
              <span className="xp-dot" data-current={x.current ? '1' : '0'} />
              <span>
                <b>{x.company}</b>
                <small className="xp-role">{x.roles[0].title}</small>
                <small>{x.period}</small>
              </span>
            </button>
          ))}
        </div>
        <div className="xp-detail" key={e.id}>
          {e.image && <img src={e.image} alt="" className="xp-img" />}
          <h2>{e.company}</h2>
          <div className="xp-meta">
            {e.type} · {e.period}
            {e.location && <> · {e.location}</>}
          </div>
          {e.about && <p className="muted">{e.about}</p>}
          <div className={e.roles.length > 1 ? 'roles multi' : 'roles'}>
            {e.roles.map((r) => (
              <div key={r.title + r.period} className="role">
                <h3>{r.title}</h3>
                <div className="role-meta">
                  {r.period}
                  {r.mode && <> · {r.mode}</>}
                </div>
                {r.description && <p>{r.description}</p>}
                {r.highlights && (
                  <ul className="bullets">
                    {r.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
          <div>
            {e.skills.map((s) => (
              <span key={s} className="tag">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ p, onOpen }: { p: Project; onOpen: () => void }) {
  return (
    <button className="pcard" onClick={onOpen}>
      <div className="pcard-img">{p.image ? <img src={p.image} alt="" /> : <div className="pcard-ph">{p.title.slice(0, 2).toUpperCase()}</div>}</div>
      <div className="pcard-body">
        <b>
          {p.title}
          {p.date && <small className="pdate">{p.date}</small>}
        </b>
        {p.status && <span className="pill warn">{p.status}</span>}
        <span className="muted">{p.description}</span>
        <div>
          {p.tags.slice(0, 3).map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
          {p.tags.length > 3 && <span className="tag">+{p.tags.length - 3}</span>}
        </div>
      </div>
    </button>
  );
}

function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  if (open)
    return (
      <div>
        <button className="btn" onClick={() => setOpen(null)}>
          ◀ All projects
        </button>
        <div className="eyebrow" style={{ marginTop: 18 }}>
          {open.kind === 'group' ? 'GROUP PROJECT' : 'SOLO PROJECT'}
          {open.date && ` · ${open.date.toUpperCase()}`}
        </div>
        <h1>
          {open.title} {open.status && <span className="pill warn">{open.status}</span>}
        </h1>
        {open.image && <img src={open.image} alt="" className="proj-hero" />}
        <p className="lead">{open.description}</p>
        {open.highlights && (
          <ul className="bullets">
            {open.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        {open.contribution && (
          <div className="callout">
            <b>⛏ My contribution</b>
            <p>{open.contribution}</p>
          </div>
        )}
        <div style={{ margin: '14px 0' }}>
          {open.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
        <div className="home-actions">
          {open.demoUrl && (
            <a className="btn primary" href={open.demoUrl} target="_blank" rel="noreferrer">
              Live demo ↗
            </a>
          )}
          {open.githubUrl && (
            <a className="btn" href={open.githubUrl} target="_blank" rel="noreferrer">
              Source ↗
            </a>
          )}
          {!open.demoUrl && !open.githubUrl && <span className="muted">Private / internal build, no public link yet.</span>}
        </div>
      </div>
    );
  return (
    <div>
      <div className="eyebrow">BUILD GALLERY</div>
      <h1>Projects</h1>
      <p className="lead">Web apps built with teams and on my own. Click a card for the full story.</p>
      <h2 className="section-h">🛠 Solo projects</h2>
      <div className="pgrid">
        {projects
          .filter((p) => p.kind === 'solo')
          .map((p) => (
            <ProjectCard key={p.id} p={p} onOpen={() => setOpen(p)} />
          ))}
      </div>
      <h2 className="section-h">⚔ Group projects</h2>
      <div className="pgrid">
        {projects
          .filter((p) => p.kind === 'group')
          .map((p) => (
            <ProjectCard key={p.id} p={p} onOpen={() => setOpen(p)} />
          ))}
      </div>
    </div>
  );
}

function Skills() {
  return (
    <div>
      <div className="eyebrow">INVENTORY</div>
      <h1>Tech stack</h1>
      <p className="lead">Continuously expanding the arsenal, learning by shipping hands-on projects with real teams.</p>
      {Object.entries(skills).map(([group, items]) => (
        <section key={group} className="skill-group">
          <h2 className="section-h">
            {group} <span className="muted">({items.length})</span>
          </h2>
          <div className="slots">
            {items.map((s) => (
              <span key={s} className="slot">
                {s}
              </span>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function Contact() {
  const { open } = useOs();
  return (
    <div>
      <div className="eyebrow">MESSAGE CRAFT</div>
      <h1>Get in touch</h1>
      <p className="lead">
        I am always open to new collaborations and opportunities. Whether it is a project idea, a job opportunity, or simply a chance to connect,
        feel free to reach out!
      </p>
      <div className="home-actions">
        <button className="btn primary" onClick={() => open('mail')}>
          ✉ Write a message
        </button>
        <a className="btn" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
      </div>
      <h2 className="section-h">Elsewhere</h2>
      <div className="socials">
        {socials.map((s) => (
          <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="social">
            <b>{s.label}</b>
            <span className="muted">{s.url.replace(/^https?:\/\//, '')}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
