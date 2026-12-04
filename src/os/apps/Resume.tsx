import { profile } from '../data';

export function ResumeViewer() {
  return (
    <>
      <div className="menubar" style={{ alignItems: 'center' }}>
        <a className="btn" href={profile.resume} download="Naman_Dadhich_Resume.pdf" style={{ color: 'inherit', textDecoration: 'none', padding: '3px 10px' }}>
          ⤓ Download
        </a>
        <a className="btn" href={profile.resume} target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'none', padding: '3px 10px' }}>
          ↗ Open in new tab
        </a>
      </div>
      <div className="sunken" style={{ flex: 1, padding: 2, background: '#525659' }}>
        <iframe title="Resume" src={`${profile.resume}#view=FitH`} style={{ width: '100%', height: '100%', border: 0, background: '#525659' }} />
      </div>
    </>
  );
}
