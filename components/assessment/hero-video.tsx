"use client";

// components/assessment/hero-video.tsx
// The explainer in the hero, in place of the photo: the 16:9 video beside the
// headline from 821 px up, the 9:16 reel on phones (CSS shows one; each loads
// only when played). Both videos have the hero's own green as background and
// the player fades their edges, so they read as a cut-out on the hero.
// A thumbnail with a play button; once playing: pause (button or tap on the
// video), a progress line and mute. At the end it goes back to the thumbnail
// with "Watch again". Only one plays at a time.

import { useEffect, useRef, useState } from "react";
import { heroVideo } from "@/content/assessment";

type Shape = "wide" | "tall";
type State = "idle" | "playing" | "paused" | "ended";

const PLAYERS = ".ap-hv video";

function pauseAll(except?: HTMLVideoElement) {
  document.querySelectorAll<HTMLVideoElement>(PLAYERS).forEach((v) => {
    if (v !== except && !v.paused) v.pause();
  });
}

function Player({ shape }: { shape: Shape }) {
  const media = heroVideo[shape];
  const videoRef = useRef<HTMLVideoElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const [state, setState] = useState<State>("idle");
  const [muted, setMuted] = useState(false);

  // Progress line, while playing.
  useEffect(() => {
    if (state !== "playing") return;
    let raf = 0;
    const tick = () => {
      const v = videoRef.current;
      const bar = barRef.current;
      if (v && bar && v.duration) bar.style.width = `${(v.currentTime / v.duration) * 100}%`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [state]);

  const play = () => {
    const v = videoRef.current;
    if (!v) return;
    pauseAll(v);
    v.play().catch(() => {
      // Sound refused: play muted instead.
      v.muted = true;
      setMuted(true);
      v.play().catch(() => {});
    });
  };
  const pause = () => videoRef.current?.pause();
  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const on = state === "playing" || state === "paused";
  const label = state === "paused" ? "Resume" : state === "ended" ? "Watch again" : heroVideo.label;

  return (
    <div className={`ap-hv ap-hv-${shape}` + (on ? " is-on" : "")}>
      <video
        ref={videoRef}
        src={media.src}
        poster={media.poster}
        width={media.w}
        height={media.h}
        playsInline
        preload="none"
        aria-label={heroVideo.ariaLabel}
        onClick={pause}
        onPlay={() => setState("playing")}
        onPause={(e) => {
          if (!e.currentTarget.ended) setState("paused");
        }}
        onEnded={(e) => {
          setState("ended");
          e.currentTarget.load(); // back to the thumbnail
        }}
      />
      {state !== "playing" && (
        <button type="button" className="ap-hv-play" onClick={play} aria-label={`${label}: ${heroVideo.sub}`}>
          <span className="ap-hv-pb" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M7 4.5v15l13-7.5z" />
            </svg>
          </span>
          <span className="ap-hv-pl" aria-hidden="true">
            <b>{label}</b>
            <small>{heroVideo.sub}</small>
          </span>
        </button>
      )}
      {on && (
        <div className="ap-hv-ctl">
          <button type="button" onClick={state === "playing" ? pause : play} aria-label={state === "playing" ? "Pause" : "Play"}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {state === "playing" ? <path d="M9 5v14M15 5v14" /> : <path d="M8 5.5v13l10-6.5z" />}
            </svg>
          </button>
          <span className="ap-hv-bar">
            <i ref={barRef} />
          </span>
          <button type="button" onClick={toggleMute} aria-label={muted ? "Unmute" : "Mute"}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M11 5 6 9H3v6h3l5 4z" />
              {muted ? <path d="m16 9 6 6m0-6-6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" />}
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

export function HeroVideo() {
  // If the window crosses the phone breakpoint mid-play, the playing video is
  // hidden by CSS: stop it rather than let it play unseen.
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 820px)");
    const stop = () => pauseAll();
    mq.addEventListener("change", stop);
    return () => mq.removeEventListener("change", stop);
  }, []);

  return (
    <>
      <Player shape="wide" />
      <Player shape="tall" />
    </>
  );
}
