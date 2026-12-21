"use client";

import { useEffect, useRef, useState } from "react";
import st from "./HomeStage.module.css";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function HomeStage({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const stoppedByUser = useRef(false);
  const [mode, setMode] = useState<"static" | "pinned">("static");
  const [playable, setPlayable] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let pinned = false;
    let raf = 0;
    let smooth = 0;
    let settled = false;

    const runway = () => el.offsetHeight - (pin.current?.offsetHeight ?? innerHeight);
    const target = () => (runway() > 0 ? clamp(-el.getBoundingClientRect().top / runway()) : 0);

    function fits() {
      const header = parseFloat(getComputedStyle(el!).getPropertyValue("--header-h")) || 88;
      return [...el!.querySelectorAll<HTMLElement>("[data-fit]")].every((inner) => {
        const content = [...inner.children].reduce((sum, child) => sum + (child as HTMLElement).offsetHeight, 0);
        return content + header + 80 <= document.documentElement.clientHeight;
      });
    }

    function frame() {
      raf = 0;
      if (!pinned) return;
      const goal = target();
      smooth = settled ? smooth + (goal - smooth) * 0.16 : goal;
      settled = true;
      if (Math.abs(goal - smooth) < 0.0005) smooth = goal;
      el!.style.setProperty("--p", smooth.toFixed(4));
      el!.dataset.live = smooth < 0.16 ? "1" : smooth < 0.5 ? "2" : "3";
      if (smooth !== goal) tick();
    }

    function tick() {
      if (!raf) raf = requestAnimationFrame(frame);
    }

    function evaluate() {
      const next = !reduce.matches && document.documentElement.clientHeight >= 520 && fits();
      if (next !== pinned) {
        pinned = next;
        settled = false;
        setMode(next ? "pinned" : "static");
        if (!next) {
          el!.style.removeProperty("--p");
          delete el!.dataset.live;
        }
      }
      tick();
    }

    function onFocus(event: FocusEvent) {
      if (!pinned) return;
      const beat = (event.target as Element).closest<HTMLElement>("[data-at]");
      if (!beat) return;
      const at = Number(beat.dataset.at);
      if (Math.abs(target() - at) < 0.04) return;
      scrollTo({ top: el!.getBoundingClientRect().top + scrollY + at * runway() });
    }

    evaluate();
    document.fonts?.ready.then(evaluate);
    addEventListener("scroll", tick, { passive: true });
    addEventListener("resize", evaluate);
    reduce.addEventListener("change", evaluate);
    el.addEventListener("focusin", onFocus);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", tick);
      removeEventListener("resize", evaluate);
      reduce.removeEventListener("change", evaluate);
      el.removeEventListener("focusin", onFocus);
    };
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce.matches || saveData) return;

    v.muted = true;
    v.src = matchMedia("(max-width: 768px)").matches ? "/media/highlands-720.mp4" : "/media/highlands-1600.mp4";
    const onPlaying = () => setPlayable(true);
    const onPlay = () => setPaused(false);
    const onPause = () => setPaused(true);
    v.addEventListener("playing", onPlaying, { once: true });
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    v.play().catch(() => {});

    const observer = new IntersectionObserver(([entry]) => {
      if (stoppedByUser.current) return;
      if (entry.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    observer.observe(v);

    const onReduce = () => {
      if (!reduce.matches) return;
      stoppedByUser.current = true;
      v.pause();
    };
    reduce.addEventListener("change", onReduce);
    return () => {
      v.removeEventListener("playing", onPlaying);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      observer.disconnect();
      reduce.removeEventListener("change", onReduce);
    };
  }, []);

  function toggle() {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      stoppedByUser.current = false;
      v.play().catch(() => {});
    } else {
      stoppedByUser.current = true;
      v.pause();
    }
  }

  return (
    <section ref={root} className={st.stage} data-mode={mode}>
      <div ref={pin} className={st.pin}>
        <div className={st.plate} aria-hidden="true">
          <picture>
            <source media="(max-width: 768px)" srcSet="/media/highlands-poster-m.jpg" />
            <img className={st.media} src="/media/highlands-poster.jpg" alt="" />
          </picture>
          <video ref={video} className={`${st.media} ${st.video}`} data-ready={playable}
            muted loop playsInline preload="none" tabIndex={-1} />
          <div className={st.scrim} />
          <div className={st.shade} />
        </div>
        {playable && (
          <button type="button" className={st.pause} onClick={toggle}>
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              {paused
                ? <path d="M3 1.5v11l9-5.5z" fill="currentColor" />
                : <path d="M2.5 1.5h3v11h-3zM8.5 1.5h3v11h-3z" fill="currentColor" />}
            </svg>
            <span>{paused ? "배경 영상 재생" : "배경 영상 멈춤"}</span>
          </button>
        )}
        {children}
        <div className={st.progress} aria-hidden="true"><span /></div>
      </div>
    </section>
  );
}
