'use client';

import { useEffect, useRef } from 'react';
import { initRoom, webglOk } from '@/scene/room-app';
import '@/scene/scene.css';

export function Room() {
  const refs = {
    canvas: useRef<HTMLCanvasElement>(null),
    cssLayer: useRef<HTMLDivElement>(null),
    capture: useRef<HTMLDivElement>(null),
    hud: useRef<HTMLElement>(null),
    hint: useRef<HTMLDivElement>(null),
    loader: useRef<HTMLDivElement>(null),
    enterBtn: useRef<HTMLButtonElement>(null),
    muteBtn: useRef<HTMLButtonElement>(null),
    fillEl: useRef<HTMLElement>(null),
    statusEl: useRef<HTMLDivElement>(null),
  };

  useEffect(() => {
    if (!webglOk()) {
      location.replace('/os');
      return;
    }
    return initRoom({
      canvas: refs.canvas.current!,
      cssLayer: refs.cssLayer.current!,
      capture: refs.capture.current!,
      hud: refs.hud.current!,
      hint: refs.hint.current!,
      loader: refs.loader.current!,
      enterBtn: refs.enterBtn.current!,
      muteBtn: refs.muteBtn.current!,
      fillEl: refs.fillEl.current!,
      statusEl: refs.statusEl.current!,
    });
    // refs are stable for the lifetime of the component
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div id="css-layer" ref={refs.cssLayer} />
      <canvas id="gl" ref={refs.canvas} />
      <div id="capture" ref={refs.capture} aria-hidden="true" />

      <header id="hud" className="hidden" ref={refs.hud}>
        <div className="brand">
          <b>NAMAN DADHICH</b>
          <span>Full Stack Developer · New Delhi</span>
        </div>
        <div className="hud-actions">
          <a href="/os?skipboot" className="hud-btn" title="Open the desktop without the 3D room">
            Desktop only
          </a>
          <button id="mute" className="hud-btn" aria-pressed="false" ref={refs.muteBtn}>
            Sound: on
          </button>
        </div>
      </header>
      <div id="hint" className="hidden" ref={refs.hint} />

      <div id="loader" ref={refs.loader}>
        <div className="loader-inner">
          <h1 className="loader-logo">
            NAMAN<b>.</b>DADHICH
          </h1>
          <div className="loader-sub">FULL STACK DEVELOPER · PORTFOLIO v4</div>
          <div className="loader-bar">
            <i id="loader-fill" ref={refs.fillEl} />
          </div>
          <div className="loader-status" ref={refs.statusEl}>
            building the room...
          </div>
          <button id="enter" className="enter" disabled ref={refs.enterBtn}>
            CLICK TO ENTER
          </button>
          <p className="loader-note">
            Best with sound and a mouse. Use the computer like it is 1998.
            <br />
            <a href="/os?skipboot">Prefer a plain view? Open the desktop only.</a>
          </p>
        </div>
      </div>
    </>
  );
}
