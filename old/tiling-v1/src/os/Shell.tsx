import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Command, Search, Settings2 } from "lucide-react";
import { albums } from "../data/albums";
import { profile } from "../data/profile";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { APPS, winTitle } from "./apps";
import { AlbumIcon } from "./AlbumIcon";
import { Palette } from "./Palette";
import { Window } from "./Window";
import { tile, type Rect } from "./layout";
import { ACCENTS, useOS, type AppId } from "./store";

const ease = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ logo */
export function Mark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="2.5" y="2.5" width="13" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
      <rect x="8.5" y="8.5" width="13" height="13" rx="2.5" fill="var(--accent)" />
    </svg>
  );
}

/* ------------------------------------------------------------------ boot */
function Boot({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1500);
    const skip = () => onDone();
    window.addEventListener("keydown", skip);
    return () => { clearTimeout(t); window.removeEventListener("keydown", skip); };
  }, [onDone]);
  return (
    <motion.div className="boot" onClick={onDone} exit={{ opacity: 0, transition: { duration: 0.5 } }}>
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease }}>
        <Mark size={40} />
      </motion.div>
      <motion.span className="boot-name" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>{profile.name}</motion.span>
      <span className="boot-bar"><motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.3, ease }} /></span>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ clock */
function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 10_000); return () => clearInterval(t); }, []);
  return (
    <span className="clock">
      <span className="clock-date">{now.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" })}</span>
      {now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
    </span>
  );
}

/* ------------------------------------------------------------------ desktop */
function Desktop() {
  const open = useOS((s) => s.open);
  const groups = [
    { label: "Career", list: albums.filter((a) => a.kind === "career") },
    { label: "Projects", list: albums.filter((a) => a.kind === "project") },
  ];
  let n = 0;
  return (
    <div className="desktop">
      <motion.section className="welcome" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.1 }}>
        <span className="eyebrow">{profile.role}</span>
        <h1 className="display">{profile.name}</h1>
        <p className="body">{profile.intro}</p>
        <div className="row">
          <button className="btn-primary" onClick={() => open("album", albums[0].id)}>Start with my story <ArrowRight size={15} /></button>
          <button className="btn-ghost" onClick={() => open("contact")}>Get in touch</button>
        </div>
      </motion.section>

      <div className="icon-groups">
        {groups.map((g) => (
          <section key={g.label} className="icon-group">
            <span className="eyebrow">{g.label}</span>
            <div className="icon-row">
              {g.list.map((a) => {
                const i = n++;
                return (
                  <motion.button
                    key={a.id}
                    className="d-icon"
                    onClick={() => open("album", a.id)}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.05, duration: 0.6, ease }}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    <AlbumIcon album={a} size={74} />
                    <span className="d-name">{a.title}</span>
                    <span className="d-meta">{a.period}</span>
                  </motion.button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ shell */
export function Shell() {
  const os = useOS();
  const mobile = useMediaQuery("(max-width: 760px)");
  const [booted, setBooted] = useState(() => sessionStorage.getItem("booted") === "1");
  const area = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useLayoutEffect(() => {
    const el = area.current!;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty("--accent", ACCENTS[os.accent]);
  }, [os.accent]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); os.setPalette(!os.palette); }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [os]);

  const visible = os.windows.filter((w) => !w.minimized);
  const gap = mobile ? 0 : 10;
  const rects: Rect[] = mobile ? [] : tile(visible.length, size.w, size.h, gap);
  const full: Rect = { x: 0, y: 0, w: size.w, h: size.h };
  const rectFor = (id: string): { rect: Rect; hidden: boolean } => {
    if (mobile) return { rect: full, hidden: os.focused !== id };
    if (os.maximized) return { rect: os.maximized === id ? full : rects[visible.findIndex((w) => w.id === id)] ?? full, hidden: os.maximized !== id };
    return { rect: rects[visible.findIndex((w) => w.id === id)] ?? full, hidden: false };
  };

  const pinned = (Object.keys(APPS) as AppId[]).filter((id) => APPS[id].pinned);
  const albumWins = os.windows.filter((w) => w.app === "album");

  const railClick = (id: AppId) => {
    const w = os.windows.find((x) => x.app === id);
    if (w && !w.minimized && os.focused === w.id) os.minimize(w.id);
    else os.open(id);
  };

  return (
    <div className={`shell wp-${os.wallpaper}`}>
      {/* status bar */}
      <header className="status">
        <button className="brand" onClick={() => os.open("about")}>
          <Mark /> <span>{profile.name}</span>
        </button>
        <button className="cmd" onClick={() => os.setPalette(true)}>
          <Search size={14} /> <span className="cmd-text">Search albums, people, apps</span>
          <kbd><Command size={10} /> K</kbd>
        </button>
        <div className="status-right">
          <span className="win-count">{visible.length ? `${visible.length} open` : "Desktop"}</span>
          <Clock />
        </div>
      </header>

      {/* launcher rail */}
      <nav className="rail" aria-label="Launcher">
        <div className="rail-group">
          {pinned.map((id) => {
            const A = APPS[id];
            const w = os.windows.find((x) => x.app === id);
            return (
              <button key={id} className={`rail-btn ${w ? "running" : ""} ${w && os.focused === w.id ? "active" : ""}`} onClick={() => railClick(id)} aria-label={A.title}>
                <A.icon size={19} strokeWidth={1.7} />
                <span className="tip">{A.title}</span>
              </button>
            );
          })}
        </div>
        <AnimatePresence initial={false}>
          {albumWins.length > 0 && (
            <motion.div className="rail-group running-albums" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
              {albumWins.map((w) => {
                const a = albums.find((x) => x.id === w.arg)!;
                return (
                  <motion.button
                    layout
                    key={w.id}
                    className={`rail-btn album ${os.focused === w.id ? "active" : ""} ${w.minimized ? "min" : ""}`}
                    onClick={() => (os.focused === w.id && !w.minimized ? os.minimize(w.id) : os.open("album", w.arg))}
                    aria-label={winTitle(w)}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                  >
                    <AlbumIcon album={a} size={24} />
                    <span className="tip">{a.title}</span>
                  </motion.button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
        <div className="rail-group rail-end">
          <button className={`rail-btn ${os.windows.some((w) => w.app === "settings") ? "running" : ""}`} onClick={() => railClick("settings")} aria-label="Settings">
            <Settings2 size={19} strokeWidth={1.7} />
            <span className="tip">Settings</span>
          </button>
        </div>
      </nav>

      {/* workspace */}
      <main className="workspace" ref={area}>
        <Desktop />
        <AnimatePresence>
          {visible.length > 0 && <motion.div className="dim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />}
        </AnimatePresence>
        {size.w > 0 && (
          <AnimatePresence>
            {visible.map((w, i) => {
              const { rect, hidden } = rectFor(w.id);
              return <Window key={w.id} win={w} rect={rect} hidden={hidden} isMain={i === 0} canPromote={visible.length > 1} mobile={mobile} />;
            })}
          </AnimatePresence>
        )}
      </main>

      <AnimatePresence>{os.palette && <Palette key="pal" />}</AnimatePresence>
      <AnimatePresence>{!booted && <Boot key="boot" onDone={() => { sessionStorage.setItem("booted", "1"); setBooted(true); }} />}</AnimatePresence>
    </div>
  );
}
