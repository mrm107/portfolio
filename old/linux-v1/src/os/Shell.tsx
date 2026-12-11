import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LayoutDashboard, Search, Settings2, SquareTerminal } from "lucide-react";
import { profile } from "../data/profile";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { winTitle } from "./apps";
import { Launcher } from "./Palette";
import { Window } from "./Window";
import { tile, type Rect } from "./layout";
import { ACCENTS, WORKSPACES, useOS } from "./store";

/* ------------------------------------------------------------------ boot */
const BOOT_LINES = [
  "Reached target Local File Systems.",
  "Started Curiosity Daemon.",
  "Mounted /university/computer-engineering.",
  "Started cpp-and-python.service.",
  "Started frontend.service.",
  "Started backend.service, databases, servers.",
  "Started product-engineering.target.",
  "Started realtime.service (LiveKit, WebSocket, NATS).",
  "Granted CTO privileges.",
  "Reached target Graphical Interface.",
];

function Boot({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  const [login, setLogin] = useState("");
  const done = useRef(onDone);
  useEffect(() => { done.current = onDone; });

  useEffect(() => {
    const timers: number[] = [];
    BOOT_LINES.forEach((_, i) => timers.push(window.setTimeout(() => setN(i + 1), 90 + i * 85)));
    const t0 = 90 + BOOT_LINES.length * 85 + 200;
    "guest".split("").forEach((_, i) => timers.push(window.setTimeout(() => setLogin("guest".slice(0, i + 1)), t0 + i * 70)));
    timers.push(window.setTimeout(() => done.current(), t0 + 5 * 70 + 450));
    const skip = () => done.current();
    window.addEventListener("keydown", skip);
    return () => { timers.forEach(clearTimeout); window.removeEventListener("keydown", skip); };
  }, []);

  return (
    <motion.div className="boot" onClick={() => done.current()} exit={{ opacity: 0, transition: { duration: 0.35 } }}>
      <div className="boot-log">
        {BOOT_LINES.slice(0, n).map((l) => (
          <div key={l}><span className="ok">[  OK  ]</span> {l}</div>
        ))}
        {n === BOOT_LINES.length && (
          <div className="boot-login">
            <div>{profile.firstName}OS — tty1</div>
            <div>portfolio login: {login}<span className="cursor" /></div>
          </div>
        )}
      </div>
      <span className="boot-skip">press any key to skip</span>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ bar modules */
function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 10_000); return () => clearInterval(t); }, []);
  return (
    <span className="mod clock">
      <span className="t-dim">{now.toLocaleDateString([], { weekday: "short", day: "2-digit", month: "short" })}</span>
      {now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false })}
    </span>
  );
}

function Bar({ mobile }: { mobile: boolean }) {
  const os = useOS();
  const focusedWin = os.windows.find((w) => w.id === os.focused && w.ws === os.ws);
  const count = os.windows.filter((w) => w.ws === os.ws).length;
  return (
    <header className="topbar">
      <div className="bar-left">
        <button className="mod launch" onClick={() => os.setLauncher(true)} aria-label="Open launcher">
          <Search size={13} strokeWidth={2.2} />
          {!mobile && <span>launch</span>}
        </button>
        <nav className="ws" aria-label="Workspaces">
          {WORKSPACES.map((w) => {
            const occupied = os.windows.some((x) => x.ws === w.n);
            return (
              <button key={w.n} className={`ws-btn ${os.ws === w.n ? "on" : ""} ${occupied ? "occ" : ""}`} onClick={() => os.switchWs(w.n)} title={`Workspace ${w.n}: ${w.name} (Alt ${w.n})`}>
                {os.ws === w.n && <motion.span layoutId="ws-pill" className="ws-pill" transition={{ type: "spring", stiffness: 500, damping: 38 }} />}
                <span className="ws-n">{w.n}</span>
                {!mobile && <span className="ws-name">{w.name}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      {!mobile && (
        <div className="bar-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={focusedWin?.id ?? "none"} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.15 }}>
              {focusedWin ? winTitle(focusedWin) : `workspace ${os.ws}`}
            </motion.span>
          </AnimatePresence>
        </div>
      )}

      <div className="bar-right">
        {!mobile && <span className="mod"><LayoutDashboard size={12} /> {os.fullscreen ? "full" : "tile"} · {count}</span>}
        {!mobile && <button className="mod" onClick={() => os.open("terminal")} title="Terminal (Alt Enter)"><SquareTerminal size={13} /></button>}
        <button className="mod" onClick={() => os.open("settings")} title="Settings" aria-label="Settings"><Settings2 size={13} /></button>
        <Clock />
      </div>
    </header>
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

  useEffect(() => { document.documentElement.style.setProperty("--accent", ACCENTS[os.accent]); }, [os.accent]);

  // i3-style keybindings
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const s = useOS.getState();
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); s.setLauncher(!s.launcher); return; }
      if (!e.altKey) return;
      const digit = /^Digit([1-5])$/.exec(e.code);
      if (digit) { e.preventDefault(); s.switchWs(Number(digit[1])); return; }
      switch (e.code) {
        case "KeyD": e.preventDefault(); s.setLauncher(!s.launcher); break;
        case "Enter": e.preventDefault(); s.open("terminal"); break;
        case "KeyQ": e.preventDefault(); if (s.focused) s.close(s.focused); break;
        case "KeyF": e.preventDefault(); if (s.focused) s.toggleFull(s.focused); break;
        case "ArrowRight": case "KeyL": e.preventDefault(); s.focusDir(1); break;
        case "ArrowLeft": case "KeyH": e.preventDefault(); s.focusDir(-1); break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // layout every workspace; other workspaces sit off-screen so they slide in on switch
  const gap = mobile ? 0 : 10;
  const full: Rect = { x: 0, y: 0, w: size.w, h: size.h };
  const placed = WORKSPACES.flatMap(({ n }) => {
    const list = os.windows.filter((w) => w.ws === n);
    const rects = mobile ? [] : tile(list.length, size.w, size.h, gap);
    const shift = (n - os.ws) * (size.w + 60);
    const visibleId = mobile ? (list.find((w) => w.id === os.focused)?.id ?? list[list.length - 1]?.id) : null;
    return list.map((w, i) => {
      let rect = mobile ? full : rects[i];
      let hidden = n !== os.ws;
      if (mobile && w.id !== visibleId) hidden = true;
      if (!mobile && n === os.ws && os.fullscreen) {
        if (os.fullscreen === w.id) rect = full;
        else hidden = true;
      }
      return { w, rect: { ...rect, x: rect.x + shift }, hidden, isMain: i === 0, canSwap: list.length > 1 };
    });
  });
  const emptyHere = !os.windows.some((w) => w.ws === os.ws);

  return (
    <div className={`shell wp-${os.wallpaper}`}>
      <Bar mobile={mobile} />
      <main className="workspace" ref={area}>
        <AnimatePresence>
          {emptyHere && (
            <motion.div className="empty-ws" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <span className="t-dim">workspace {os.ws} is empty</span>
              <div className="row">
                <button className="btn-ghost" onClick={() => os.setLauncher(true)}><kbd>Alt</kbd><kbd>D</kbd> launcher</button>
                <button className="btn-ghost" onClick={() => os.open("terminal")}><kbd>Alt</kbd><kbd>Enter</kbd> terminal</button>
                <button className="btn-ghost" onClick={() => os.open("welcome")}>README</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {size.w > 0 && (
          <AnimatePresence>
            {placed.map(({ w, rect, hidden, isMain, canSwap }) => (
              <Window key={w.id} win={w} rect={rect} hidden={hidden} isMain={isMain} canSwap={canSwap} mobile={mobile} />
            ))}
          </AnimatePresence>
        )}
      </main>
      <AnimatePresence>{os.launcher && <Launcher key="launcher" />}</AnimatePresence>
      <AnimatePresence>{!booted && <Boot key="boot" onDone={() => { sessionStorage.setItem("booted", "1"); setBooted(true); }} />}</AnimatePresence>
    </div>
  );
}
