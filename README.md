# portfolio-v4 · Naman Dadhich

An interactive 3D portfolio. You walk into a dark room at night, sit at a desk and use an old CRT computer. The computer runs **NamanOS**, a small retro desktop where the portfolio lives.

## What's inside

**The room** (`src/scene`, Three.js)
- Everything is built in code: the desk, CRT, keyboard, mouse, chessboard, lamp, mug, shelf, poster and the night skyline. No 3D model files are downloaded.
- The OS runs in an iframe placed exactly over the CRT glass with `CSS3DRenderer`. A transparent "hole" in the WebGL canvas lets it show through.
- Click the monitor to zoom in. Press `Esc` or click outside the screen to step back. Drag to look around.
- The 3D keyboard keys and mouse move with what you type and click inside the OS.
- Sound is synthesized with Web Audio: key clacks, mouse clicks, CRT hum, room tone and the power-on thunk.

**NamanOS** (`src/os`, React)
- A boot screen, then a desktop with draggable and resizable windows, a taskbar, a start menu and a clock.
- **My Showcase**: home, about, experience, projects, skills and contact.
- **Terminal**: `help`, `neofetch`, `projects`, `open chess`, `sudo hire naman`, and a few more.
- **Chess**: play against Naman-bot, which has its own legal-move engine and alpha-beta search.
- **Resume.pdf**, **Contact Me** (mail composer), **welcome.txt** and **Old Portfolios**.

All portfolio content is in `src/os/data.ts`.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static output in dist/
```

`/os.html?skipboot` opens the desktop on its own, without the 3D room. Phones are sent there when they tap the monitor.

## Deploy

The build is a static site with two entry pages (`index.html`, `os.html`), so it works on Vercel, Netlify or any static host with no extra config.
