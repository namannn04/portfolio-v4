import { useState } from 'react';
import { profile } from '../data';
import { useOs, type AppProps } from '../context';

const field: React.CSSProperties = { border: 0, padding: '6px 8px', font: '14px var(--ui-font)', outline: 'none', userSelect: 'text' };

export function Mail({ winId }: AppProps) {
  const { sound, close } = useOs();
  const [name, setName] = useState('');
  const [from, setFrom] = useState('');
  const [subject, setSubject] = useState('Hello Naman!');
  const [body, setBody] = useState('');
  const [sent, setSent] = useState(false);

  const valid = name.trim() && /\S+@\S+\.\S+/.test(from) && body.trim();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) {
      sound('error');
      return;
    }
    const text = `${body}\n\n- ${name} (${from})`;
    window.open(`mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`, '_blank');
    sound('ding');
    setSent(true);
  };

  if (sent)
    return (
      <div className="sunken" style={{ flex: 1, display: 'grid', placeItems: 'center', textAlign: 'center', padding: 24 }}>
        <div>
          <div style={{ font: '48px var(--pixel)', color: '#2f8f62' }}>✓ MESSAGE READY</div>
          <p>Your mail app should have opened with the message filled in.</p>
          <p className="muted">
            Nothing opened? Write to <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
          <button className="btn" onClick={() => close(winId)}>
            Close
          </button>
        </div>
      </div>
    );

  return (
    <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1, minHeight: 0 }}>
      <div style={{ display: 'flex', gap: 6, padding: '2px 0' }}>
        <button className="btn primary" type="submit">
          ✉ Send
        </button>
        <button className="btn" type="button" onClick={() => close(winId)}>
          Discard
        </button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '70px 1fr', gap: 6, alignItems: 'center', fontSize: 13 }}>
        <label>To:</label>
        <input className="sunken" style={field} value={`Naman Dadhich <${profile.email}>`} readOnly />
        <label htmlFor="m-name">Name:</label>
        <input id="m-name" className="sunken" style={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="Steve" />
        <label htmlFor="m-from">Email:</label>
        <input id="m-from" className="sunken" style={field} type="email" value={from} onChange={(e) => setFrom(e.target.value)} placeholder="you@example.com" />
        <label htmlFor="m-sub">Subject:</label>
        <input id="m-sub" className="sunken" style={field} value={subject} onChange={(e) => setSubject(e.target.value)} />
      </div>
      <textarea
        className="sunken scroll"
        style={{ ...field, flex: 1, resize: 'none', lineHeight: 1.5 }}
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="A project idea, a job opportunity, or just a hello..."
      />
      <div className="statusbar">
        <div>{valid ? 'Ready to send' : 'Fill in your name, a valid email and a message'}</div>
      </div>
    </form>
  );
}
