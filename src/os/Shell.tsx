import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { albums } from "../data/albums";
import { people, initials } from "../data/people";
import { profile } from "../data/profile";
import type { Album } from "../data/types";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { winTitle } from "./apps";
import { Window } from "./Window";
import { ACCENTS, useOS, type AppId } from "./store";
import { isMuted, play, setMuted } from "./sound";


/* ------------------------------------------------------------------ logo (original mark) */
export function Mark({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <defs>
        <linearGradient id="mk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset="1" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="13" height="13" rx="3.5" fill="none" stroke="url(#mk)" strokeWidth="2" />
      <rect x="9" y="9" width="13" height="13" rx="3.5" fill="url(#mk)" />
    </svg>
  );
}

/* ------------------------------------------------------------------ XP icons (from /public/xp/icons) */
const XP_ICON: Record<string, string> = {
  welcome: "notepad", files: "folder", folder: "folder", projects: "folder-apps", people: "people", contact: "mail", about: "computer",
  terminal: "cmd", settings: "control", globe: "ie", browser: "ie", recycle: "recycle", album: "pictures", help: "help", search: "search",
};
export function AppTile({ app, size = 40 }: { app: string; size?: number }) {
  return <img className="xp-icon" src={`/xp/icons/${XP_ICON[app] ?? app}.png`} width={size} height={size} alt="" draggable={false} />;
}
export const XpIcon = ({ name, size = 16, style }: { name: string; size?: number; style?: React.CSSProperties }) => (
  <img className="xp-icon" src={`/xp/icons/${name}.png`} width={size} height={size} alt="" draggable={false} style={style} />
);

/* ------------------------------------------------------------------ boot (XP-style) */
function Boot({ onDone }: { onDone: () => void }) {
  const done = useRef(onDone);
  useEffect(() => { done.current = onDone; });
  useEffect(() => {
    const t = setTimeout(() => done.current(), 2600);
    const k = () => done.current();
    window.addEventListener("keydown", k);
    return () => { clearTimeout(t); window.removeEventListener("keydown", k); };
  }, []);
  return (
    <motion.div className="boot" onClick={() => done.current()} exit={{ opacity: 0, transition: { duration: 0.4 } }}>
      <div className="boot-brand">
        <img src="/xp/xp-icon.png" width={72} height={72} alt="" />
        <div><span className="boot-name">{profile.firstName}</span><span className="boot-xp">xp</span><small>Portfolio Edition</small></div>
      </div>
      <div className="boot-progress"><span className="boot-blocks"><i /><i /><i /></span></div>
      <div className="boot-foot"><span>Copyright © {profile.name}</span><span>Software Engineer & CTO</span></div>
    </motion.div>
  );
}


/* ------------------------------------------------------------------ welcome / log-on screen */
export const USERS = [
  { name: "Guest", pic: "Rubber Ducky", note: "Just looking around" },
  { name: "Recruiter", pic: "Rocket Launch", note: "Hiring? Start with My Career" },
  { name: "Developer", pic: "Soccer Ball", note: "Open the Command Prompt" },
  { name: "Friend", pic: "Friendly Dog", note: "Find yourself in People" },
];
export const userPic = (pic: string) => `/xp/user/${encodeURIComponent(pic)}.png`;
export const currentUser = () => USERS.find((u) => u.name === sessionStorage.getItem("xp-user")) ?? USERS[0];

function Login({ onDone }: { onDone: () => void }) {
  const [busy, setBusy] = useState<string | null>(null);
  const go = (name: string) => {
    if (busy) return;
    setBusy(name);
    sessionStorage.setItem("xp-user", name);
    play("startup", 0.7);
    setTimeout(onDone, 1400);
  };
  return (
    <motion.div className="login" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.5 } }}>
      <div className="login-top" />
      <div className="login-mid">
        <div className="login-left">
          <img src="/xp/xp-icon.png" width={80} height={80} alt="" />
          <div className="login-brand"><span>{profile.firstName}</span><b>xp</b></div>
          <p>To begin, click your user name</p>
        </div>
        <div className="login-sep" />
        <div className="login-right">
          {USERS.map((u, i) => (
            <motion.button
              key={u.name}
              className={`login-user ${busy === u.name ? "busy" : ""} ${busy && busy !== u.name ? "faded" : ""}`}
              onClick={() => go(u.name)}
              autoFocus={i === 0}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: busy && busy !== u.name ? 0.3 : 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
            >
              <span className="login-pic"><img src={userPic(u.pic)} alt="" /></span>
              <span><b>{u.name}</b><small>{busy === u.name ? "Loading your personal settings…" : u.note}</small></span>
            </motion.button>
          ))}
        </div>
      </div>
      <div className="login-bottom">
        <span className="login-off" onClick={() => location.reload()}><XpIcon name="power" size={26} /> Restart</span>
        <span>After you log on, open the icons on the desktop to explore my career and projects.</span>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ desktop */
type DItem = { key: string; label: string; type: string; desc: string; period?: string; icon: React.ReactNode; open: () => void };

function Desktop({ mobile }: { mobile: boolean }) {
  const open = useOS((s) => s.open);
  const [sel, setSel] = useState<string | null>(null);
  const [menu, setMenu] = useState<{ x: number; y: number; key: string | null } | null>(null);
  const [props, setProps] = useState<DItem | null>(null);
  const [renaming, setRenaming] = useState<string | null>(null);
  const [names, setNames] = useState<Record<string, string>>(() => JSON.parse(localStorage.getItem("xp-names") || "{}"));
  const [pos, setPos] = useState<Record<string, Cell>>(() => JSON.parse(localStorage.getItem("xp-icons") || "{}"));
  const [drag, setDrag] = useState<{ key: string; dx: number; dy: number } | null>(null);
  const [refresh, setRefresh] = useState(0);
  const [dropped, setDropped] = useState<string | null>(null);
  const area = useRef<HTMLDivElement>(null);
  const start = useRef<{ key: string; x: number; y: number; moved: boolean } | null>(null);
  const [, force] = useState(0);
  useEffect(() => { const r = () => force((n) => n + 1); window.addEventListener("resize", r); return () => window.removeEventListener("resize", r); }, []);

  const items: DItem[] = [
    { key: "welcome", label: "Read me", type: "Text Document", desc: "How to explore this portfolio.", icon: <AppTile app="welcome" size={42} />, open: () => open("welcome") },
    { key: "career-folder", label: "My Career", type: "File Folder", desc: "Every chapter of my career, from university to CTO.", icon: <AppTile app="folder" size={42} />, open: () => open("files", "career") },
    ...albums.filter((a) => a.kind === "career").map((a) => albumItem(a, open)),
    { key: "files", label: "My Projects", type: "File Folder", desc: "Products and client projects I worked on.", icon: <AppTile app="folder" size={42} />, open: () => open("files", "project") },
    ...albums.filter((a) => a.kind === "project").map((a) => albumItem(a, open)),
    { key: "people", label: "People", type: "Address Book", desc: "Friends and colleagues, with their links.", icon: <AppTile app="people" size={42} />, open: () => open("people") },
    { key: "contact", label: "Contact me", type: "E-mail", desc: "Send me a message.", icon: <AppTile app="contact" size={42} />, open: () => open("contact") },
    { key: "terminal", label: "Command Prompt", type: "Application", desc: "Explore the portfolio with commands.", icon: <AppTile app="terminal" size={42} />, open: () => open("terminal") },
    { key: "recycle", label: "Recycle Bin", type: "System Folder", desc: "Things I left behind.", icon: <AppTile app="recycle" size={42} />, open: () => open("recycle") },
  ];
  const label = (it: DItem) => names[it.key] ?? it.label;

  // grid geometry
  const H = (area.current?.clientHeight ?? window.innerHeight - 30) - 20;
  const W = (area.current?.clientWidth ?? window.innerWidth) - 12;
  const rows = Math.max(1, Math.floor(H / CELL_H));
  const cols = Math.max(1, Math.floor(W / CELL_W));

  // resolve positions: saved ones first, the rest fill free cells top-to-bottom, left-to-right
  const placed: Record<string, Cell> = {};
  const used = new Set<string>();
  for (const it of items) {
    const p = pos[it.key];
    if (p && p.c < cols && p.r < rows && !used.has(`${p.c},${p.r}`)) { placed[it.key] = p; used.add(`${p.c},${p.r}`); }
  }
  let n = 0;
  for (const it of items) {
    if (placed[it.key]) continue;
    while (used.has(`${Math.floor(n / rows)},${n % rows}`)) n++;
    placed[it.key] = { c: Math.floor(n / rows), r: n % rows };
    used.add(`${placed[it.key].c},${placed[it.key].r}`);
  }

  const save = (next: Record<string, Cell>) => { setPos(next); localStorage.setItem("xp-icons", JSON.stringify(next)); };
  const saveNames = (next: Record<string, string>) => { setNames(next); localStorage.setItem("xp-names", JSON.stringify(next)); };
  const arrange = (by: "name" | "type" | "default") => {
    const list = [...items];
    if (by === "name") list.sort((a, b) => label(a).localeCompare(label(b)));
    if (by === "type") list.sort((a, b) => a.type.localeCompare(b.type) || label(a).localeCompare(label(b)));
    save(by === "default" ? {} : Object.fromEntries(list.map((it, i) => [it.key, { c: Math.floor(i / rows), r: i % rows }])));
  };

  const onDown = (e: React.PointerEvent, key: string) => {
    if (mobile || e.button !== 0) return;
    setSel(key);
    setDropped(null);
    start.current = { key, x: e.clientX, y: e.clientY, moved: false };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const s = start.current;
    if (!s) return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    if (!s.moved && Math.hypot(dx, dy) < 5) return;
    s.moved = true;
    setDrag({ key: s.key, dx, dy });
  };
  const onUp = () => {
    const s = start.current;
    start.current = null;
    if (!s?.moved || !drag) { setDrag(null); return; }
    const from = placed[s.key];
    const c = Math.min(cols - 1, Math.max(0, Math.round((from.c * CELL_W + drag.dx) / CELL_W)));
    const r = Math.min(rows - 1, Math.max(0, Math.round((from.r * CELL_H + drag.dy) / CELL_H)));
    const next = { ...placed };
    const other = Object.keys(next).find((k) => k !== s.key && next[k].c === c && next[k].r === r);
    if (other) next[other] = from; // swap with the icon that was there
    next[s.key] = { c, r };
    save(next);
    setDropped(s.key);
    setDrag(null);
  };

  const menuItem = (label: string, run: () => void, bold = false, disabled = false) => ({ label, run, bold, disabled });
  const target = menu?.key ? items.find((i) => i.key === menu.key) : null;
  const entries = target
    ? [
        menuItem("Open", target.open, true),
        null,
        menuItem("Rename", () => setRenaming(target.key)),
        menuItem("Restore default name", () => { const n2 = { ...names }; delete n2[target.key]; saveNames(n2); }, false, !names[target.key]),
        null,
        menuItem("Properties", () => setProps(target)),
      ]
    : [
        menuItem("Arrange Icons By Name", () => arrange("name")),
        menuItem("Arrange Icons By Type", () => arrange("type")),
        menuItem("Line Up Icons (default)", () => arrange("default")),
        menuItem("Refresh", () => setRefresh((x) => x + 1)),
        null,
        menuItem("Open Command Prompt", () => open("terminal")),
        menuItem("Contact me…", () => open("contact")),
        null,
        menuItem("Properties", () => open("settings")),
      ];

  return (
    <div
      ref={area}
      className="desktop"
      onPointerDown={(e) => { if (e.target === e.currentTarget) { setSel(null); setMenu(null); } }}
      onContextMenu={(e) => {
        e.preventDefault();
        const key = (e.target as HTMLElement).closest<HTMLElement>("[data-key]")?.dataset.key ?? null;
        if (key) setSel(key);
        play("menu", 0.4);
        setMenu({ x: Math.min(e.clientX, window.innerWidth - 210), y: Math.min(e.clientY, window.innerHeight - 260), key });
      }}
    >
      {items.map((it, i) => {
        const p = placed[it.key];
        const dragging = drag?.key === it.key;
        return (
          <motion.div
            key={`${it.key}-${refresh}`}
            data-key={it.key}
            role="button"
            tabIndex={0}
            className={`d-icon ${sel === it.key ? "sel" : ""} ${dragging ? "dragging" : ""}`}
            style={mobile ? undefined : { position: "absolute", left: 6 + p.c * CELL_W, top: 10 + p.r * CELL_H, width: CELL_W - 2, zIndex: dragging ? 50 : 1 }}
            initial={{ opacity: 0, y: 8 }}
            animate={dragging ? { opacity: 0.75, x: drag.dx, y: drag.dy } : { opacity: 1, x: 0, y: 0 }}
            transition={dragging || dropped === it.key ? { duration: 0 } : { delay: drag ? 0 : 0.05 + i * 0.02, type: "spring", stiffness: 500, damping: 40 }}
            onPointerDown={(e) => onDown(e, it.key)}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onClick={() => mobile && it.open()}
            onDoubleClick={it.open}
            onKeyDown={(e) => { if (e.key === "Enter") it.open(); if (e.key === "F2") setRenaming(it.key); }}
            title={mobile ? undefined : "Double-click to open · drag to move · right-click for options"}
          >
            <span className="d-icon-img">{it.icon}</span>
            {renaming === it.key ? (
              <input
                className="d-rename"
                autoFocus
                defaultValue={label(it)}
                onPointerDown={(e) => e.stopPropagation()}
                onFocus={(e) => e.currentTarget.select()}
                onBlur={(e) => { const v = e.currentTarget.value.trim(); if (v) saveNames({ ...names, [it.key]: v }); setRenaming(null); }}
                onKeyDown={(e) => { e.stopPropagation(); if (e.key === "Enter") e.currentTarget.blur(); if (e.key === "Escape") setRenaming(null); }}
              />
            ) : (
              <span className="d-label">{label(it)}</span>
            )}
          </motion.div>
        );
      })}

      {menu && (
        <>
          <div className="ctx-away" onPointerDown={() => setMenu(null)} onContextMenu={(e) => { e.preventDefault(); setMenu(null); }} />
          <div className="ctx" style={{ left: menu.x, top: menu.y }}>
            {entries.map((m, i) => m === null
              ? <hr key={i} />
              : <button key={m.label} className={m.bold ? "bold" : ""} disabled={m.disabled} onClick={() => { setMenu(null); m.run(); }}>{m.label}</button>)}
          </div>
        </>
      )}

      {props && (
        <div className="props-wrap" onPointerDown={(e) => e.target === e.currentTarget && setProps(null)}>
          <div className="props win focused">
            <header className="win-bar"><span className="win-id">{label(props)} Properties</span>
              <span className="win-btns"><button className="close" onClick={() => setProps(null)} aria-label="Close"><X size={14} strokeWidth={3.5} /></button></span>
            </header>
            <div className="props-body">
              <div className="props-head">{props.icon}<b>{label(props)}</b></div>
              <hr />
              <dl>
                <dt>Type:</dt><dd>{props.type}</dd>
                <dt>Location:</dt><dd>C:\Documents and Settings\guest\Desktop</dd>
                {props.period && <><dt>Period:</dt><dd>{props.period}</dd></>}
                <dt>Description:</dt><dd>{props.desc}</dd>
              </dl>
              <div className="props-foot">
                <button className="btn-ghost" onClick={() => { setProps(null); props.open(); }}>Open</button>
                <button className="btn-ghost" onClick={() => setProps(null)}>OK</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
type Cell = { c: number; r: number };
const CELL_W = 84, CELL_H = 88;
function albumItem(a: Album, open: (app: AppId, arg?: string) => void): DItem {
  return { key: a.id, label: a.title, type: a.kind === "career" ? "Career Album" : "Project Album", period: a.period, desc: a.summary, icon: <AppTile app="folder" size={42} />, open: () => open("album", a.id) };
}

/* ------------------------------------------------------------------ start menu (two columns) */
function StartMenu() {
  const { open, setStart } = useOS();
  const [q, setQ] = useState("");
  const left: { key: string; label: string; sub?: string; icon: React.ReactNode; run: () => void }[] = [
    { key: "career", label: "My Career", sub: "From university to CTO", icon: <AppTile app="files" size={32} />, run: () => open("files", "career") },
    { key: "projects", label: "My Projects", sub: "Products & client work", icon: <AppTile app="projects" size={32} />, run: () => open("files", "project") },
    { key: "contact", label: "Contact Me", sub: "Send a message", icon: <AppTile app="contact" size={32} />, run: () => open("contact") },
  ];
  const recent = albums.slice(0, 5);
  const right: { key: string; label: string; icon: React.ReactNode; run: () => void; bold?: boolean }[] = [
    { key: "about", label: "About Me", icon: <AppTile app="about" size={22} />, run: () => open("about"), bold: true },
    { key: "people", label: "People", icon: <AppTile app="people" size={22} />, run: () => open("people"), bold: true },
    { key: "welcome", label: "Read me", icon: <AppTile app="welcome" size={22} />, run: () => open("welcome"), bold: true },
    { key: "sep", label: "", icon: null, run: () => {} },
    { key: "settings", label: "Control Panel", icon: <AppTile app="settings" size={22} />, run: () => open("settings") },
    { key: "terminal", label: "Command Prompt", icon: <AppTile app="terminal" size={22} />, run: () => open("terminal") },
    ...(Object.entries(profile.links) as [string, string][]).filter(([k]) => k === "linkedin" || k === "github").map(([k, u]) => ({
      key: k, label: k === "linkedin" ? "LinkedIn" : "GitHub", icon: <AppTile app="globe" size={22} />, run: () => open("browser", u),
    })),
  ];
  const results = useMemo(() => {
    const t = q.toLowerCase();
    if (!t) return [];
    return [
      ...albums.filter((a) => (a.title + a.subtitle).toLowerCase().includes(t)).map((a) => ({ key: a.id, label: a.title, icon: <AppTile app="folder" size={22} />, run: () => open("album", a.id) })),
      ...people.filter((p) => (p.name + p.username).toLowerCase().includes(t)).map((p) => ({ key: p.username, label: `${p.name} (@${p.username})`, icon: <span className="avatar xs"><span>{initials(p.name)}</span></span>, run: () => open("people", p.username) })),
    ];
  }, [q]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <div className="click-away" onPointerDown={() => setStart(false)} />
      <motion.div className="start" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.1 } }} transition={{ duration: 0.18 }}>
        <header className="start-head">
          <span className="avatar start-avatar"><img src={userPic(currentUser().pic)} alt="" /></span>
          <b>{currentUser().name}</b>
        </header>
        <div className="start-cols">
          <div className="start-left">
            {left.map((it) => (
              <button key={it.key} className="sl-item big" onClick={it.run}>{it.icon}<span><b>{it.label}</b><small>{it.sub}</small></span></button>
            ))}
            <hr />
            {(q ? results : recent.map((a) => ({ key: a.id, label: a.title, icon: <AppTile app="folder" size={24} />, run: () => open("album", a.id) }))).map((it) => (
              <button key={it.key} className="sl-item" onClick={it.run}>{it.icon}<span>{it.label}</span></button>
            ))}
            {q && !results.length && <p className="empty">No results.</p>}
            <div className="start-search">
              <Search size={13} />
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search albums & people…"
                onKeyDown={(e) => { if (e.key === "Enter" && results[0]) results[0].run(); if (e.key === "Escape") setStart(false); }} />
            </div>
          </div>
          <div className="start-right">
            {right.map((it) => it.key === "sep"
              ? <hr key="sep" />
              : <button key={it.key} className={`sr-item ${it.bold ? "bold" : ""}`} onClick={it.run}>{it.icon}<span>{it.label}</span></button>)}
          </div>
        </div>
        <footer className="start-foot">
          <button onClick={() => { play("logoff"); useOS.getState().closeAll(); setStart(false); sessionStorage.removeItem("loggedin"); setTimeout(() => location.reload(), 2600); }}><XpIcon name="logoff" size={24} /> Log Off</button>
          <button onClick={() => { play("shutdown"); setStart(false); document.body.classList.add("shutting-down"); setTimeout(() => { sessionStorage.clear(); location.reload(); }, 3600); }}><XpIcon name="power" size={24} /> Turn Off Computer</button>
        </footer>
      </motion.div>
    </>
  );
}

/* ------------------------------------------------------------------ taskbar */
function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 10_000); return () => clearInterval(t); }, []);
  return <span className="tray-clock" title={now.toLocaleDateString()}>{now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</span>;
}

function Balloon() {
  const [show, setShow] = useState(false);
  const open = useOS((s) => s.open);
  useEffect(() => {
    if (sessionStorage.getItem("balloon")) return;
    const a = setTimeout(() => { setShow(true); play("balloon"); sessionStorage.setItem("balloon", "1"); }, 2500);
    const b = setTimeout(() => setShow(false), 14000);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="balloon" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
          <button className="balloon-x" onClick={() => setShow(false)} aria-label="Close"><X size={11} /></button>
          <b><XpIcon name="info" size={16} /> Welcome to {profile.firstName} XP</b>
          <p>Every chapter of my career and every project is an icon on the desktop. Double-click one to open it, or start with <button className="link" onClick={() => { open("files", "career"); setShow(false); }}>My Career</button>.</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MuteButton() {
  const [m, setM] = useState(isMuted);
  return (
    <button className={`tray-ico ${m ? "muted" : ""}`} title={m ? "Sound off — click to turn on" : "Sound on — click to mute"}
      onClick={() => { setMuted(!m); setM(!m); if (m) play("ding"); }}>
      <XpIcon name="volume" size={16} />
    </button>
  );
}

function Taskbar({ mobile }: { mobile: boolean }) {
  const os = useOS();
  const click = (id: string) => {
    const w = os.windows.find((x) => x.id === id)!;
    if (!w.minimized && os.focused === id) { play("minimize"); os.minimize(id); }
    else { if (w.minimized) play("restore"); os.open(w.app, w.arg); }
  };
  return (
    <footer className="taskbar">
      <button className={`start-btn ${os.start ? "on" : ""}`} onClick={() => { play("click"); os.setStart(!os.start); }}>
        <img className="start-logo" src="/xp/xp-icon.png" width={20} height={20} alt="" draggable={false} /> <span>start</span>
      </button>
      {!mobile && (
        <div className="quick">
          <button onClick={() => os.open("about")} title="About me"><AppTile app="about" size={18} /></button>
          <button onClick={() => os.open("contact")} title="Contact"><AppTile app="contact" size={18} /></button>
        </div>
      )}
      <div className="tasks">
        <AnimatePresence initial={false}>
          {os.windows.map((w) => (
            <motion.button
              key={w.id}
              layout
              className={`task ${!w.minimized && os.focused === w.id ? "on" : ""}`}
              onClick={() => click(w.id)}
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: mobile ? 44 : 160 }}
              exit={{ opacity: 0, width: 0 }}
              title={winTitle(w)}
            >
              {w.app === "album" ? <AppTile app="folder" size={16} /> : <AppTile app={w.app} size={16} />}
              {!mobile && <span>{winTitle(w)}</span>}
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
      <div className="tray">
        <MuteButton />
        {!mobile && <span title="Connected"><XpIcon name="network" size={16} /></span>}
        <Clock />
        <Balloon />
      </div>
    </footer>
  );
}


/* ------------------------------------------------------------------ shell */
export function Shell() {
  const os = useOS();
  const mobile = useMediaQuery("(max-width: 760px)");
  const [booted, setBooted] = useState(() => sessionStorage.getItem("booted") === "1");
  const [loggedIn, setLoggedIn] = useState(() => sessionStorage.getItem("loggedin") === "1");
  const [, force] = useState(0);

  useEffect(() => { document.documentElement.style.setProperty("--accent", ACCENTS[os.accent]); }, [os.accent]);
  useEffect(() => { const r = () => force((n) => n + 1); window.addEventListener("resize", r); return () => window.removeEventListener("resize", r); }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const s = useOS.getState();
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); s.setStart(!s.start); }
      if (e.key === "Escape" && s.start) s.setStart(false);
      if (e.altKey && e.code === "Enter") { e.preventDefault(); s.open("terminal"); }
      if (e.altKey && e.code === "KeyQ" && s.focused) { e.preventDefault(); s.close(s.focused); }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  // links inside windows open in the built-in browser; ctrl/⌘/middle-click still use the real one
  const [linkMenu, setLinkMenu] = useState<{ x: number; y: number; url: string } | null>(null);
  useEffect(() => {
    const ext = (a: HTMLAnchorElement | null) => (a && /^https?:/.test(a.href) && a.closest(".win-layer") ? a : null);
    const click = (e: MouseEvent) => {
      const a = ext((e.target as HTMLElement).closest?.("a[href]") as HTMLAnchorElement | null);
      if (!a || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      useOS.getState().open("browser", a.href);
    };
    const ctx = (e: MouseEvent) => {
      const a = ext((e.target as HTMLElement).closest?.("a[href]") as HTMLAnchorElement | null);
      if (!a) return;
      e.preventDefault();
      e.stopPropagation();
      setLinkMenu({ x: Math.min(e.clientX, window.innerWidth - 220), y: Math.min(e.clientY, window.innerHeight - 110), url: a.href });
    };
    document.addEventListener("click", click);
    document.addEventListener("contextmenu", ctx, true);
    return () => { document.removeEventListener("click", click); document.removeEventListener("contextmenu", ctx, true); };
  }, []);

  // greet first-time visitors with the README
  useEffect(() => { if (loggedIn && !sessionStorage.getItem("greeted")) { sessionStorage.setItem("greeted", "1"); useOS.getState().open("welcome"); } }, [loggedIn]);

  return (
    <div className={`shell wp-${os.wallpaper}`}>
      <Desktop mobile={mobile} />
      <div className="win-layer">
        <AnimatePresence>
          {os.windows.map((w) => <Window key={w.id} win={w} mobile={mobile} />)}
        </AnimatePresence>
      </div>
      <AnimatePresence>{os.start && <StartMenu key="start" />}</AnimatePresence>
      {linkMenu && (
        <>
          <div className="ctx-away" onPointerDown={() => setLinkMenu(null)} onContextMenu={(e) => { e.preventDefault(); setLinkMenu(null); }} />
          <div className="ctx" style={{ left: linkMenu.x, top: linkMenu.y }}>
            <button className="bold" onClick={() => { setLinkMenu(null); os.open("browser", linkMenu.url); }}>Open in Internet Explorer</button>
            <button onClick={() => { setLinkMenu(null); window.open(linkMenu.url, "_blank", "noopener"); }}>Open in your browser (new tab)</button>
            <hr />
            <button onClick={() => { setLinkMenu(null); navigator.clipboard?.writeText(linkMenu.url).catch(() => {}); }}>Copy Shortcut</button>
          </div>
        </>
      )}
      <Taskbar mobile={mobile} />
      <AnimatePresence>{booted && !loggedIn && <Login key="login" onDone={() => { sessionStorage.setItem("loggedin", "1"); setLoggedIn(true); }} />}</AnimatePresence>
      <AnimatePresence>{!booted && <Boot key="boot" onDone={() => { sessionStorage.setItem("booted", "1"); setBooted(true); }} />}</AnimatePresence>
    </div>
  );
}
