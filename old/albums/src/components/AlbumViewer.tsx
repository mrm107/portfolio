import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, X } from "lucide-react";
import type { Album, LinkKind, Person } from "../data/types";
import { Photo } from "./Photo";
import { LINK_LABEL, LinkIcon } from "./LinkIcon";

type Slide =
  | { type: "cover"; label: string }
  | { type: "chapter"; label: string; n: number }
  | { type: "gallery"; label: string }
  | { type: "team"; label: string }
  | { type: "end"; label: string };

interface Props {
  album: Album;
  index: number;
  next: Album;
  onClose: () => void;
  onNext: () => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

export function AlbumViewer({ album, index, next, onClose, onNext }: Props) {
  const slides = useMemo<Slide[]>(() => {
    const s: Slide[] = [{ type: "cover", label: "Overview" }];
    album.story.forEach((c, n) => s.push({ type: "chapter", label: c.title, n }));
    if (album.gallery.length) s.push({ type: "gallery", label: "Gallery" });
    if (album.team.length) s.push({ type: "team", label: "People" });
    s.push({ type: "end", label: "Next" });
    return s;
  }, [album]);

  const [[cur, dir], setCur] = useState<[number, number]>([0, 0]);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const lock = useRef(0);

  const go = useCallback(
    (to: number) => {
      if (to < 0 || to >= slides.length) return;
      setCur(([c]) => [to, to > c ? 1 : -1]);
    },
    [slides.length],
  );

  // keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightbox !== null) {
        if (e.key === "Escape") setLightbox(null);
        if (e.key === "ArrowRight") setLightbox((i) => ((i ?? 0) + 1) % album.gallery.length);
        if (e.key === "ArrowLeft") setLightbox((i) => ((i ?? 0) - 1 + album.gallery.length) % album.gallery.length);
        return;
      }
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") { e.preventDefault(); go(cur + 1); }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); go(cur - 1); }
      if (e.key === "Home") go(0);
      if (e.key === "End") go(slides.length - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cur, go, lightbox, onClose, slides.length, album.gallery.length]);

  // wheel / trackpad → page navigation (instead of scrolling)
  const onWheel = (e: React.WheelEvent) => {
    if (lightbox !== null) return;
    const now = Date.now();
    const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(d) < 24 || now - lock.current < 750) return;
    lock.current = now;
    go(cur + (d > 0 ? 1 : -1));
  };

  const slide = slides[cur];
  const kind = album.kind === "career" ? "Career" : "Project";

  return (
    <motion.div
      className="viewer"
      style={{ ["--tone" as string]: album.tone }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
      onWheel={onWheel}
      role="dialog"
      aria-modal="true"
      aria-label={album.title}
    >
      {/* top bar */}
      <header className="v-top">
        <button className="btn-ghost" onClick={onClose}>
          <X size={16} /> <span>Close</span> <kbd>Esc</kbd>
        </button>
        <div className="v-title">
          <span className="eyebrow">{String(index + 1).padStart(2, "0")} · {kind}</span>
          <span>{album.title}</span>
        </div>
        <div className="v-ctrl">
          <span className="counter">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.b key={cur} initial={{ y: 10 * dir, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10 * dir, opacity: 0 }}>
                {String(cur + 1).padStart(2, "0")}
              </motion.b>
            </AnimatePresence>
            &nbsp;/ {String(slides.length).padStart(2, "0")}
          </span>
          <button className="icon-btn" onClick={() => go(cur - 1)} disabled={cur === 0} aria-label="Previous page"><ArrowLeft size={18} /></button>
          <button className="icon-btn" onClick={() => go(cur + 1)} disabled={cur === slides.length - 1} aria-label="Next page"><ArrowRight size={18} /></button>
        </div>
      </header>

      {/* stage */}
      <div className="v-stage">
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <motion.section
            key={`${album.id}-${cur}`}
            className={`v-slide v-${slide.type}`}
            custom={dir}
            variants={{
              enter: (d: number) => ({ x: d > 0 ? "8%" : d < 0 ? "-8%" : 0, opacity: 0 }),
              center: { x: 0, opacity: 1 },
              exit: (d: number) => ({ x: d > 0 ? "-8%" : "8%", opacity: 0 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.55, ease }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            dragSnapToOrigin
            onDragEnd={(_, info) => {
              if (info.offset.x < -80 || info.velocity.x < -500) go(cur + 1);
              else if (info.offset.x > 80 || info.velocity.x > 500) go(cur - 1);
            }}
          >
            {slide.type === "cover" && <Cover album={album} kind={kind} index={index} />}
            {slide.type === "chapter" && <ChapterSlide album={album} n={slide.n} />}
            {slide.type === "gallery" && <Gallery album={album} onOpen={setLightbox} />}
            {slide.type === "team" && <Team people={album.team} />}
            {slide.type === "end" && <End album={album} next={next} onNext={onNext} onClose={onClose} onRestart={() => go(0)} />}
          </motion.section>
        </AnimatePresence>
      </div>

      {/* progress */}
      <nav className="v-progress" aria-label="Album pages">
        {slides.map((s, i) => (
          <button key={i} className={i === cur ? "on" : i < cur ? "past" : ""} onClick={() => go(i)} aria-label={s.label}>
            <span className="bar"><motion.span initial={false} animate={{ scaleX: i <= cur ? 1 : 0 }} transition={{ duration: 0.5, ease }} /></span>
            <span className="lbl">{s.label}</span>
          </button>
        ))}
      </nav>

      <AnimatePresence>
        {lightbox !== null && (
          <Lightbox album={album} i={lightbox} setI={setLightbox} />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ slides */

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

function Cover({ album, kind, index }: { album: Album; kind: string; index: number }) {
  return (
    <div className="cover-grid">
      <Photo photo={album.cover} tone={album.tone} layoutId={`cover-${album.id}`} className="cover-photo" hint />
      <div className="cover-text">
        <motion.span className="eyebrow" {...rise(0.1)}>{kind} · Album {String(index + 1).padStart(2, "0")}</motion.span>
        <motion.h1 className="display" {...rise(0.16)}>{album.title}</motion.h1>
        <motion.p className="lead" {...rise(0.22)}>{album.subtitle}</motion.p>
        <motion.dl className="meta" {...rise(0.28)}>
          <div><dt>Period</dt><dd>{album.period}</dd></div>
          <div><dt>Role</dt><dd>{album.role}</dd></div>
        </motion.dl>
        <motion.p className="body" {...rise(0.34)}>{album.summary}</motion.p>
        {album.highlights && (
          <motion.ul className="highlights" {...rise(0.4)}>
            {album.highlights.map((h) => <li key={h}>{h}</li>)}
          </motion.ul>
        )}
        <motion.div className="chips" {...rise(0.46)}>
          {album.tags.map((t) => <span key={t}>{t}</span>)}
        </motion.div>
        {album.link && (
          <motion.a className="btn-primary" href={album.link.url} target="_blank" rel="noreferrer" {...rise(0.52)}>
            {album.link.label} <ArrowUpRight size={16} />
          </motion.a>
        )}
      </div>
    </div>
  );
}

function ChapterSlide({ album, n }: { album: Album; n: number }) {
  const c = album.story[n];
  return (
    <div className={`chapter-grid ${n % 2 ? "flip" : ""}`}>
      <motion.div className="chapter-photo-wrap" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} transition={{ duration: 0.9, ease }}>
        <Photo photo={c.photo} tone={album.tone} className="chapter-photo" hint />
      </motion.div>
      <div className="chapter-text">
        <motion.span className="eyebrow" {...rise(0.15)}>Chapter {n + 1} of {album.story.length}</motion.span>
        <motion.h2 className="display sm" {...rise(0.22)}>{c.title}</motion.h2>
        <motion.p className="body lg" {...rise(0.3)}>{c.text}</motion.p>
        {c.photo.caption && <motion.p className="caption" {...rise(0.38)}>{c.photo.caption}</motion.p>}
      </div>
    </div>
  );
}

function Gallery({ album, onOpen }: { album: Album; onOpen: (i: number) => void }) {
  const n = album.gallery.length;
  return (
    <div className="gallery-wrap">
      <div className="slide-head">
        <span className="eyebrow">Gallery</span>
        <h2 className="display sm">Moments</h2>
      </div>
      <div className={`gallery g-${Math.min(n, 5)}`}>
        {album.gallery.map((ph, i) => (
          <motion.button
            key={ph.src}
            className="g-item"
            onClick={() => onOpen(i)}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08 * i, ease }}
            aria-label={`Open photo ${i + 1}`}
          >
            <Photo photo={ph} tone={album.tone} layoutId={`g-${album.id}-${i}`} hint />
            <span className="g-zoom"><Expand size={14} /></span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

function initials(name: string) {
  return name.replace(/[[\]]/g, "").split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
}

function PersonCard({ person, i }: { person: Person; i: number }) {
  const [imgOk, setImgOk] = useState(true);
  const entries = Object.entries(person.links) as [LinkKind, string][];
  return (
    <motion.article className="person" {...rise(0.1 + i * 0.07)}>
      <div className="avatar">
        {person.avatar && imgOk
          ? <img src={person.avatar} alt={person.name} onError={() => setImgOk(false)} />
          : <span>{initials(person.name)}</span>}
      </div>
      <div className="person-info">
        <h3>{person.name}</h3>
        <span className="handle">@{person.username}</span>
        <span className="person-role">{person.role}</span>
      </div>
      <div className="person-links">
        {entries.map(([k, url]) => (
          <a key={k} href={url} target="_blank" rel="noreferrer" className="icon-btn sm" aria-label={`${person.name} on ${LINK_LABEL[k]}`} title={LINK_LABEL[k]}>
            <LinkIcon kind={k} size={14} />
          </a>
        ))}
      </div>
    </motion.article>
  );
}

function Team({ people }: { people: Person[] }) {
  return (
    <div className="team-wrap">
      <div className="slide-head">
        <span className="eyebrow">People</span>
        <h2 className="display sm">The people I built this with</h2>
      </div>
      <div className="team-grid">
        {people.map((p, i) => <PersonCard key={p.username + i} person={p} i={i} />)}
      </div>
    </div>
  );
}

function End({ album, next, onNext, onClose, onRestart }: { album: Album; next: Album; onNext: () => void; onClose: () => void; onRestart: () => void }) {
  return (
    <div className="end-wrap">
      <motion.span className="eyebrow" {...rise(0.05)}>End of “{album.title}”</motion.span>
      <motion.button className="next-card" onClick={onNext} {...rise(0.15)} whileHover="h">
        <Photo photo={next.cover} tone={next.tone} className="next-photo" />
        <div className="next-text">
          <span className="eyebrow">Next album</span>
          <span className="display sm">{next.title}</span>
          <span className="lead">{next.subtitle}</span>
          <motion.span className="next-arrow" variants={{ h: { x: 6 } }}><ArrowRight size={20} /></motion.span>
        </div>
      </motion.button>
      <motion.div className="end-actions" {...rise(0.25)}>
        <button className="btn-ghost" onClick={onRestart}><ArrowLeft size={15} /> Start over</button>
        <button className="btn-ghost" onClick={onClose}>Back to all albums</button>
      </motion.div>
    </div>
  );
}

function Lightbox({ album, i, setI }: { album: Album; i: number; setI: (i: number | null) => void }) {
  const n = album.gallery.length;
  const ph = album.gallery[i];
  return (
    <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setI(null)}>
      <button className="icon-btn lb-close" onClick={() => setI(null)} aria-label="Close"><X size={18} /></button>
      <div className="lb-stage" onClick={(e) => e.stopPropagation()}>
        <Photo photo={ph} tone={album.tone} layoutId={`g-${album.id}-${i}`} className="lb-photo" fit="contain" hint />
        <div className="lb-bar">
          <span>{ph.caption ?? `${album.title} — ${i + 1}`}</span>
          <div className="v-ctrl">
            <span className="counter">{i + 1} / {n}</span>
            <button className="icon-btn" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous photo"><ArrowLeft size={18} /></button>
            <button className="icon-btn" onClick={() => setI((i + 1) % n)} aria-label="Next photo"><ArrowRight size={18} /></button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
