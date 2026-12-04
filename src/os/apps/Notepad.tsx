import { useOs } from '../context';

const TEXT = `Hey, welcome to NamanOS!

I'm Naman Dadhich, a Full Stack Developer from New Delhi.
Currently: Full Stack Engineer @ Flickly,
and Growth & Distribution @ Geek Room.

This whole computer is my portfolio. Have a look around:

  * My Showcase     about me, experience, projects, skills
  * Terminal        type "help" (there are a few secrets)
  * Chess           I play a lot. Think you can beat me?
  * Resume.pdf      the boring-but-useful version
  * Contact Me      say hi, I reply fast

Tip: drag windows by their title bar, resize from the
bottom-right corner, and double-click a title to maximize.

Press ESC (or click outside the monitor) to step back
from the computer and look around the room.

- Naman
`;

export function Notepad() {
  const { open } = useOs();
  return (
    <>
      <div className="menubar">
        <span>File</span>
        <span>Edit</span>
        <span onClick={() => open('explorer')} style={{ cursor: 'pointer' }}>
          Open Showcase
        </span>
      </div>
      <textarea
        className="sunken scroll"
        defaultValue={TEXT}
        spellCheck={false}
        style={{ flex: 1, resize: 'none', border: 0, padding: 10, font: '14px/1.5 var(--mono)', outline: 'none', userSelect: 'text' }}
      />
    </>
  );
}
