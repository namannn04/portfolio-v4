# portfolio-v4 · Naman Dadhich

An interactive 3D portfolio. You walk into a dark room at night, sit at a desk and use the computer on it. The all-in-one desktop runs **NamanOS**, a small retro desktop where the portfolio lives.

## What's inside

Built with **Next.js 16 (App Router)**, React 19, TypeScript and Three.js.

**The room** (`/`, `src/scene`, Three.js)
- Everything is built in code: the desk, a 24-inch all-in-one desktop, a compact desktop tower, a closed laptop, over-ear headphones on a stand, the keyboard, mouse, chessboard, lamp, mug, shelf, poster and the night skyline. No 3D model files are downloaded.
- The OS runs in an iframe placed exactly over the display glass with `CSS3DRenderer`. A transparent "hole" in the WebGL canvas lets it show through.
- Click the monitor to zoom in. Press `Esc` or click outside the screen to step back. Drag to look around.
- The 3D keyboard keys and mouse move with what you type and click inside the OS.
- Sound is synthesized with Web Audio: key taps, mouse clicks, a soft fan hum, room tone and a power-on chord.

**NamanOS** (`/os`, `src/os`, React)
- A boot screen, then a desktop with draggable and resizable windows, a taskbar, a start menu and a clock.
- **My Showcase**: home, about, experience, projects, skills and contact.
- **Terminal**: `help`, `neofetch`, `projects`, `open chess`, `sudo hire naman`, and a few more.
- **Chess**: play against Naman-bot, which has its own legal-move engine and alpha-beta search.
- **Resume.pdf**, **Contact Me** (mail composer), **welcome.txt** and **Old Portfolios**.

All portfolio content is in `src/os/data.ts`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

`/os?skipboot` opens the desktop on its own, without the 3D room. Phones are sent there when they tap the monitor.

## Layout

```
src/app/            routes: / (room) and /os (desktop), layout with fonts + metadata
src/components/     client wrappers that load the room and the OS in the browser only
src/scene/          Three.js room, CSS3D screen, camera, audio
src/os/             NamanOS: window manager, apps, chess engine, data.ts
public/assets/      photos, logo, resume
```

## Deploy

Both routes are prerendered as static pages. Import the repo on Vercel and it deploys with no extra config.
