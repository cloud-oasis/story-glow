import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { timeAgo, type Person } from "@/data/stories";

const DURATION = 5000;

export function StoryViewer({ people, start, onClose, onSeen }: { people: Person[]; start: number; onClose: () => void; onSeen: (slideId: string) => void }) {
  const [pi, setPi] = useState(start);
  const [si, setSi] = useState(0);
  const [paused, setPaused] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const elapsed = useRef(0);
  const touch = useRef<{ x: number; y: number; t: number } | null>(null);

  const person = people[pi];
  const slide = person?.slides[si];

  const next = () => {
    if (!person) return;
    if (si < person.slides.length - 1) setSi(si + 1);
    else if (pi < people.length - 1) { setPi(pi + 1); setSi(0); }
    else onClose();
  };
  const prev = () => {
    if (si > 0) setSi(si - 1);
    else if (pi > 0) { const pp = people[pi - 1]; setPi(pi - 1); setSi((pp?.slides.length ?? 1) - 1); }
    else elapsed.current = 0;
  };
  const nextRef = useRef(next);
  nextRef.current = next;

  useEffect(() => { elapsed.current = 0; if (slide) onSeen(slide.id); }, [pi, si]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (paused) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      elapsed.current += now - last;
      last = now;
      const pct = Math.min(elapsed.current / DURATION, 1);
      if (barRef.current) barRef.current.style.transform = `scaleX(${pct})`;
      if (pct >= 1) { nextRef.current(); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused, pi, si]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") nextRef.current();
      else if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // preload next image
  const upcoming = person?.slides[si + 1] ?? people[pi + 1]?.slides[0];
  useEffect(() => { if (upcoming?.type === "image") new Image().src = upcoming.src; }, [upcoming]);

  if (!person || !slide) return null;

  const onDown = (e: React.PointerEvent) => { touch.current = { x: e.clientX, y: e.clientY, t: Date.now() }; setPaused(true); };
  const onUp = (e: React.PointerEvent) => {
    setPaused(false);
    const t = touch.current; touch.current = null;
    if (!t) return;
    const dy = e.clientY - t.y;
    if (dy > 80) return onClose();
    if (Date.now() - t.t > 250 || Math.abs(e.clientX - t.x) > 20) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (e.clientX - rect.left < rect.width / 3) prev(); else next();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-md" role="dialog" aria-label={`${person.name}'s story`}>
      <div className="relative h-full w-full overflow-hidden bg-card sm:h-[min(860px,94vh)] sm:w-auto sm:aspect-[9/16] sm:rounded-3xl sm:shadow-glow">
        {slide.type === "image" ? (
          <img src={slide.src} alt="" className="absolute inset-0 h-full w-full select-none object-cover" draggable={false} />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center p-10 text-center" style={{ background: slide.bg }}>
            <p className="text-4xl font-extrabold leading-tight text-story-text">{slide.text}</p>
          </div>
        )}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-linear-to-b from-scrim to-transparent" />
        <div className="absolute inset-0 touch-none" onPointerDown={onDown} onPointerUp={onUp} onPointerCancel={() => setPaused(false)} onContextMenu={(e) => e.preventDefault()} data-testid="story-tap" />
        <div className="absolute inset-x-3 top-3 flex gap-1">
          {person.slides.map((s, i) => (
            <div key={s.id} className="h-0.5 flex-1 overflow-hidden rounded-full bg-story-text/35">
              <div ref={i === si ? barRef : undefined} className="h-full origin-left bg-story-text" style={{ transform: `scaleX(${i < si ? 1 : 0})` }} />
            </div>
          ))}
        </div>
        <div className="absolute inset-x-3 top-6 flex items-center gap-2 text-story-text">
          <img src={person.avatar} alt="" className="h-8 w-8 rounded-full object-cover" />
          <span className="text-sm font-bold">{person.name}</span>
          <span className="text-sm opacity-70">{timeAgo(slide.minutesAgo)}</span>
          {paused && <span className="text-xs opacity-70">Paused</span>}
          <button onClick={onClose} aria-label="Close story" className="ml-auto rounded-full p-1.5 hover:bg-story-text/15"><X className="h-6 w-6" /></button>
        </div>
      </div>
    </div>
  );
}
