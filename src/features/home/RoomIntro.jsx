import { useEffect, useRef, useState } from "react";
import "./home.css";

const chapters = ["The workspace", "Behind the ideas", "Plan. Use tools. Act.", "Enter my world"];

export default function RoomIntro() {
  const track = useRef(null);
  const host = useRef(null);
  const stage = useRef(null);
  const copy = useRef(null);
  const meter = useRef(null);
  const [chapter, setChapter] = useState(0);
  const [ready, setReady] = useState(false);
  const [disabled, setDisabled] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setDisabled(preference.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (disabled) return;
    let cancelled = false;
    let cleanup;
    let lastChapter = -1;
    const failed = () => { if (!cancelled) setDisabled(true); };
    const contextLost = (event) => { event.preventDefault(); failed(); };
    const element = host.current;
    element.addEventListener("webglcontextlost", contextLost, true);
    import("./roomScene").then(async ({ createRoomScene }) => {
      if (cancelled) return;
      try {
        const dispose = await createRoomScene(element, track.current, (progress) => {
          if (cancelled) return;
          const next = Math.min(3, Math.floor(progress * 4));
          if (next !== lastChapter) { lastChapter = next; setChapter(next); }
          copy.current.style.opacity = String(Math.max(0, 1 - progress * 3.5));
          copy.current.inert = progress > 0.28;
          meter.current.style.transform = `scaleX(${progress})`;
          const opacity = Math.max(0, Math.min(1, (1 - progress) / 0.12));
          stage.current.style.opacity = String(opacity);
          stage.current.style.pointerEvents = progress > 0.96 ? "none" : "auto";
          stage.current.inert = progress > 0.96;
        }, () => { if (!cancelled) setReady(true); }, () => cancelled);
        if (cancelled) dispose();
        else cleanup = dispose;
      } catch (error) {
        console.warn("The 3D introduction is unavailable.", error);
        if (!cancelled) element.replaceChildren();
        failed();
      }
    }).catch(failed);
    return () => {
      cancelled = true; cleanup?.(); element.removeEventListener("webglcontextlost", contextLost, true);
    };
  }, [disabled]);

  function skip() {
    const profile = document.getElementById("portfolio-profile");
    const shell = document.getElementById("portfolio-shell");
    window.scrollTo({ top: shell.getBoundingClientRect().top + window.scrollY, behavior: "instant" });
    profile.focus({ preventScroll: true });
  }

  if (disabled) return null;
  return (
    <section ref={track} className="room-track" aria-label="Scroll through my 3D workspace">
      <div ref={stage} className="room-stage">
        <div ref={host} className="room-canvas" aria-hidden="true" />
        <div className="room-vignette" />
        <div className="room-topline">
          <a href="#portfolio-profile" onClick={(event) => { event.preventDefault(); skip(); }} className="room-brand">AK<span>/</span> AI + CODE</a>
          <button className="room-skip" onClick={skip}>Skip intro <span aria-hidden="true">↗</span></button>
        </div>
        <div ref={copy} className="room-copy">
          <p className="room-eyebrow">A STUDENT. A BUILDER. AN EXPLORER.</p>
          <h1>Aashikant<br />Kumar<span>.</span></h1>
          <p className="room-disciplines">AI Agents <span>·</span> Agentic AI <span>·</span> Full Stack</p>
          <p className="room-description">Every idea starts somewhere.<br />Welcome to my workspace.</p>
          <button onClick={skip} className="room-direct">Explore my work <span aria-hidden="true">↗</span></button>
        </div>
        <div className="room-bottomline">
          <p role="status">{ready ? "Scroll to step inside ↓" : "Preparing your workspace…"}</p>
          <span>0{chapter + 1} <span className="room-chapter">/ {chapters[chapter]}</span></span>
        </div>
        <div className="room-progress"><div ref={meter} /></div>
      </div>
    </section>
  );
}
