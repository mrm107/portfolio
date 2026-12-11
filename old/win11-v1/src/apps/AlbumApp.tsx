import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, X } from "lucide-react";
import { albums } from "../data/albums";
import type { Album, LinkKind, Person } from "../data/types";
import { initials } from "../data/people";
import { Photo } from "../components/Photo";
import { LINK_LABEL, LinkIcon } from "../components/LinkIcon";
import { useOS } from "../os/store";

type Page =
  | { type: "cover"; label: string }
  | { type: "chapter"; label: string; n: number }
  | { type: "gallery"; label: string }
  | { type: "team"; label: string }
  | { type: "end"; label: string };

const ease = [0.22, 1, 0.36, 1] as const;
const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease },
});

export function AlbumApp({ id, focused }: { id: string; focused: boolean }) {
  const index = albums.findIndex((a) => a.id === id);
  const album = albums[index];
  const next = albums[(index + 1) % albums.length];
  const open = useOS((s) => s.open);

  const pages = useMemo<Page[]>(() => {
    const s: Page[] = [{ type: "cover", label: "Overview" }];
    album.story.forEach((c, n) => s.push({ type: "chapter", label: c.title, n }));
    if (album.gallery.length) s.push({ type: "gallery", label: "Gallery" });
    if (album.team.length) s.push({ type: "team", label: "People" });
    s.push({ type: "end", label: "Next" });
    return s;
  }, [album]);

  const [[cur, dir], setCur] = useState<[number, number]>([0, 0]);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const wheelLock = useRef(0);
  const go = (to: number) => {
    if (to < 0 || to >= pages.length) return;
    setCur([to, to > cur ? 1 : -1]);
  };

  // keyboard only acts on the focused window
  useEffect(() => {
    if (!focused) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea") || useOS.getState().launcher || e.altKey || e.ctrlKey || e.metaKey) return;
      const n = album.gallery.length;
      if (lightbox !== null) {
        if (e.key === "Escape") setLightbox(null);
        if (e.key === "ArrowRight") setLightbox((lightbox + 1) % n);
        if (e.key === "ArrowLeft") setLightbox((lightbox - 1 + n) % n);
        return;
      }
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); go(cur + 1); }
      if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(cur - 1); }
      if (e.key === "Home") go(0);
      if (e.key === "End") go(pages.length - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const onWheel = (e: React.WheelEvent) => {
    if (lightbox !== null) return;
    // let inner lists that can scroll keep their wheel
    const scroller = (e.target as HTMLElement).closest("[data-scroll]") as HTMLElement | null;
    if (scroller && scroller.scrollHeight > scroller.clientHeight) return;
    const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    const now = Date.now();
    if (Math.abs(d) < 24 || now - wheelLock.current < 750) return;
    wheelLock.current = now;
    go(cur + (d > 0 ? 1 : -1));
  };

  const page = pages[cur];

  return (
    <div className="album-app" style={{ ["--tone" as string]: album.tone }} onWheel={onWheel}>
      <div className="aa-stage">
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <motion.section
            key={cur}
            className={`aa-page aa-${page.type}`}
            custom={dir}
            variants={{
              enter: (d: number) => ({ x: d > 0 ? 40 : d < 0 ? -40 : 0, opacity: 0 }),
              center: { x: 0, opacity: 1 },
              exit: (d: number) => ({ x: d > 0 ? -40 : 40, opacity: 0 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.45, ease }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.16}
            dragSnapToOrigin
            onDragEnd={(_, info) => {
              if (info.offset.x < -70 || info.velocity.x < -500) go(cur + 1);
              else if (info.offset.x > 70 || info.velocity.x > 500) go(cur - 1);
            }}
          >
            {page.type === "cover" && <Cover album={album} index={index} />}
            {page.type === "chapter" && <Chapter album={album} n={page.n} />}
            {page.type === "gallery" && <Gallery album={album} onOpen={setLightbox} />}
            {page.type === "team" && <Team album={album} onPerson={(u) => open("people", u)} />}
            {page.type === "end" && <End next={next} onNext={() => open("album", next.id)} onRestart={() => go(0)} />}
          </motion.section>
        </AnimatePresence>
      </div>

      <footer className="aa-foot">
        <nav className="aa-progress" aria-label="Album pages">
          {pages.map((p, i) => (
            <button key={i} className={i === cur ? "on" : ""} onClick={() => go(i)} aria-label={p.label} title={p.label}>
              <span className="bar"><motion.span initial={false} animate={{ scaleX: i <= cur ? 1 : 0 }} transition={{ duration: 0.45, ease }} /></span>
              <span className="lbl">{p.label}</span>
            </button>
          ))}
        </nav>
        <div className="aa-ctrl">
          <span className="counter">{String(cur + 1).padStart(2, "0")} / {String(pages.length).padStart(2, "0")}</span>
          <button className="icon-btn sm" onClick={() => go(cur - 1)} disabled={cur === 0} aria-label="Previous page"><ArrowLeft size={16} /></button>
          <button className="icon-btn sm" onClick={() => go(cur + 1)} disabled={cur === pages.length - 1} aria-label="Next page"><ArrowRight size={16} /></button>
        </div>
      </footer>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(null)}>
            <div className="lb-stage" onClick={(e) => e.stopPropagation()}>
              <Photo photo={album.gallery[lightbox]} tone={album.tone} className="lb-photo" fit="contain" hint />
              <div className="lb-bar">
                <span>{album.gallery[lightbox].caption ?? `${album.title} — ${lightbox + 1}`}</span>
                <div className="aa-ctrl">
                  <span className="counter">{lightbox + 1} / {album.gallery.length}</span>
                  <button className="icon-btn sm" onClick={() => setLightbox((lightbox - 1 + album.gallery.length) % album.gallery.length)} aria-label="Previous photo"><ArrowLeft size={16} /></button>
                  <button className="icon-btn sm" onClick={() => setLightbox((lightbox + 1) % album.gallery.length)} aria-label="Next photo"><ArrowRight size={16} /></button>
                  <button className="icon-btn sm" onClick={() => setLightbox(null)} aria-label="Close photo"><X size={16} /></button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ pages */

function Cover({ album, index }: { album: Album; index: number }) {
  return (
    <div className="aa-split">
      <Photo photo={album.cover} tone={album.tone} className="aa-photo" hint />
      <div className="aa-text" data-scroll>
        <motion.span className="eyebrow" {...rise(0.05)}>
          {album.kind === "career" ? "Career" : "Project"} · Album {String(index + 1).padStart(2, "0")}
        </motion.span>
        <motion.h1 className="display" {...rise(0.1)}>{album.title}</motion.h1>
        <motion.p className="lead" {...rise(0.15)}>{album.subtitle}</motion.p>
        <motion.dl className="meta" {...rise(0.2)}>
          <div><dt>Period</dt><dd>{album.period}</dd></div>
          <div><dt>Role</dt><dd>{album.role}</dd></div>
        </motion.dl>
        <motion.p className="body" {...rise(0.25)}>{album.summary}</motion.p>
        {album.highlights && (
          <motion.ul className="highlights" {...rise(0.3)}>
            {album.highlights.map((h) => <li key={h}>{h}</li>)}
          </motion.ul>
        )}
        <motion.div className="chips" {...rise(0.35)}>{album.tags.map((t) => <span key={t}>{t}</span>)}</motion.div>
        {album.link && (
          <motion.a className="btn-primary" href={album.link.url} target="_blank" rel="noreferrer" {...rise(0.4)}>
            {album.link.label} <ArrowUpRight size={15} />
          </motion.a>
        )}
      </div>
    </div>
  );
}

function Chapter({ album, n }: { album: Album; n: number }) {
  const c = album.story[n];
  return (
    <div className={`aa-split ${n % 2 ? "flip" : ""}`}>
      <motion.div className="aa-photo-wrap" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} transition={{ duration: 0.8, ease }}>
        <Photo photo={c.photo} tone={album.tone} className="aa-photo" hint />
      </motion.div>
      <div className="aa-text" data-scroll>
        <motion.span className="eyebrow" {...rise(0.1)}>Chapter {n + 1} of {album.story.length}</motion.span>
        <motion.h2 className="display sm" {...rise(0.16)}>{c.title}</motion.h2>
        <motion.p className="body lg" {...rise(0.22)}>{c.text}</motion.p>
        {c.photo.caption && <motion.p className="caption" {...rise(0.28)}>{c.photo.caption}</motion.p>}
      </div>
    </div>
  );
}

function Gallery({ album, onOpen }: { album: Album; onOpen: (i: number) => void }) {
  return (
    <div className="aa-col">
      <div className="aa-head"><span className="eyebrow">Gallery</span><h2 className="display sm">Moments</h2></div>
      <div className={`gallery g-${Math.min(album.gallery.length, 5)}`}>
        {album.gallery.map((ph, i) => (
          <motion.button key={ph.src} className="g-item" onClick={() => onOpen(i)} {...rise(0.05 * i)} aria-label={`Open photo ${i + 1}`}>
            <Photo photo={ph} tone={album.tone} hint />
            <span className="g-zoom"><Expand size={13} /></span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

export function PersonCard({ person, onOpen, i = 0 }: { person: Person; onOpen?: () => void; i?: number }) {
  const [ok, setOk] = useState(true);
  const links = Object.entries(person.links) as [LinkKind, string][];
  return (
    <motion.article className="person" {...rise(0.05 + i * 0.05)}>
      <button className="person-main" onClick={onOpen} disabled={!onOpen}>
        <span className="avatar">
          {person.avatar && ok ? <img src={person.avatar} alt="" onError={() => setOk(false)} /> : <span>{initials(person.name)}</span>}
        </span>
        <span className="person-info">
          <b>{person.name}</b>
          <span className="handle">@{person.username}</span>
          <span className="person-role">{person.role}</span>
        </span>
      </button>
      <div className="person-links">
        {links.map(([k, url]) => (
          <a key={k} href={url} target="_blank" rel="noreferrer" className="icon-btn xs" title={LINK_LABEL[k]} aria-label={`${person.name} on ${LINK_LABEL[k]}`}>
            <LinkIcon kind={k} size={13} />
          </a>
        ))}
      </div>
    </motion.article>
  );
}

function Team({ album, onPerson }: { album: Album; onPerson: (username: string) => void }) {
  return (
    <div className="aa-col">
      <div className="aa-head"><span className="eyebrow">People</span><h2 className="display sm">Built together with</h2></div>
      <div className="team-grid" data-scroll>
        {album.team.map((p, i) => <PersonCard key={p.username} person={p} i={i} onOpen={() => onPerson(p.username)} />)}
      </div>
    </div>
  );
}

function End({ next, onNext, onRestart }: { next: Album; onNext: () => void; onRestart: () => void }) {
  return (
    <div className="aa-end">
      <motion.button className="next-card" onClick={onNext} {...rise(0.05)} whileHover="h">
        <Photo photo={next.cover} tone={next.tone} className="next-photo" />
        <span className="next-text">
          <span className="eyebrow">Next album</span>
          <span className="display sm">{next.title}</span>
          <span className="lead">{next.subtitle}</span>
          <motion.span className="next-arrow" variants={{ h: { x: 6 } }}><ArrowRight size={18} /></motion.span>
        </span>
      </motion.button>
      <motion.button className="btn-ghost" onClick={onRestart} {...rise(0.15)}><ArrowLeft size={14} /> Back to the start</motion.button>
    </div>
  );
}
