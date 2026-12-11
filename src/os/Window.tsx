import { useRef } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUp, Copy, Minus, Square, X } from "lucide-react";
import { albums } from "../data/albums";
import { AppBody, winTitle } from "./apps";
import { AppTile, XpIcon } from "./Shell";
import { play } from "./sound";
import { useOS, type Win } from "./store";

const TASKBAR = 30;
const EXPLORER = ["files", "people", "album", "about", "welcome"];
const address = (w: Win, albumTitle?: string) => {
  const root = "C:\\Documents and Settings\\guest";
  if (w.app === "album") return `${root}\\My Albums\\${albumTitle}`;
  if (w.app === "files") return `${root}\\${w.arg === "project" ? "My Projects" : "My Career"}`;
  if (w.app === "people") return `${root}\\People`;
  if (w.app === "about") return `${root}\\About Me`;
  return `${root}\\Read me.txt`;
};

export function Window({ win, mobile }: { win: Win; mobile: boolean }) {
  const { focused, focus, close, minimize, toggleMax, move, resize } = useOS();
  const isFocused = focused === win.id;
  const album = win.app === "album" ? albums.find((a) => a.id === win.arg) : undefined;
  const drag = useRef<{ dx: number; dy: number } | null>(null);
  const max = win.maximized || mobile;
  const backTo = album ? (album.kind === "project" ? "project" : "career") : null;

  const rect = max
    ? { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight - TASKBAR, borderRadius: 0 }
    : { left: win.x, top: win.y, width: win.w, height: win.h, borderRadius: 8 };

  const onBarDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button") || mobile || e.button !== 0) return;
    let { x, y } = win;
    if (win.maximized) {
      // restore under the cursor, like Windows does
      x = e.clientX - win.w * (e.clientX / window.innerWidth);
      y = 0;
      toggleMax(win.id);
      move(win.id, x, y);
    }
    drag.current = { dx: e.clientX - x, dy: e.clientY - y };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onBarMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const x = Math.min(Math.max(e.clientX - drag.current.dx, -win.w + 120), window.innerWidth - 120);
    const y = Math.min(Math.max(e.clientY - drag.current.dy, 0), window.innerHeight - TASKBAR - 40);
    move(win.id, x, y);
  };
  const onBarUp = (e: React.PointerEvent) => {
    if (drag.current && e.clientY <= 2) toggleMax(win.id); // drag to top edge = maximize
    drag.current = null;
  };

  const onResize = (e: React.PointerEvent) => {
    e.stopPropagation();
    const sx = e.clientX, sy = e.clientY, sw = win.w, sh = win.h;
    const el = e.currentTarget as HTMLElement;
    el.setPointerCapture(e.pointerId);
    const mv = (ev: PointerEvent) => resize(win.id, Math.max(380, sw + ev.clientX - sx), Math.max(260, sh + ev.clientY - sy));
    const up = () => { el.removeEventListener("pointermove", mv); el.removeEventListener("pointerup", up); };
    el.addEventListener("pointermove", mv);
    el.addEventListener("pointerup", up);
  };

  return (
    <motion.div
      className={`win ${isFocused ? "focused" : ""} ${max ? "max" : ""}`}
      style={{ zIndex: win.z, ["--tone" as string]: album?.tone, ...(drag.current ? rect : {}) }}
      initial={{ opacity: 0, scale: 0.94, y: 12, ...rect }}
      animate={{
        opacity: win.minimized ? 0 : 1,
        scale: win.minimized ? 0.6 : 1,
        y: win.minimized ? window.innerHeight * 0.5 : 0,
        ...rect,
      }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.15 } }}
      transition={drag.current ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 38 }}
      onPointerDownCapture={() => !isFocused && focus(win.id)}
      aria-hidden={win.minimized}
      role="dialog"
      aria-label={winTitle(win)}
    >
      <header className="win-bar" onPointerDown={onBarDown} onPointerMove={onBarMove} onPointerUp={onBarUp} onDoubleClick={() => !mobile && toggleMax(win.id)}>
        <span className="win-id">
          <AppTile app={album ? "folder" : win.app} size={16} />
          <span className="win-title">{winTitle(win)}</span>
        </span>
        <span className="win-btns">
          {!mobile && <button onClick={() => { play("minimize"); minimize(win.id); }} aria-label="Minimize"><Minus size={12} strokeWidth={3.5} /></button>}
          {!mobile && (
            <button onClick={() => toggleMax(win.id)} aria-label={win.maximized ? "Restore" : "Maximize"}>
              {win.maximized ? <Copy size={12} strokeWidth={1.5} style={{ transform: "scaleX(-1)" }} /> : <Square size={11} strokeWidth={3} />}
            </button>
          )}
          <button className="close" onClick={() => close(win.id)} aria-label="Close"><X size={14} strokeWidth={3.5} /></button>
        </span>
      </header>
      {win.app !== "terminal" && (
        <div className="xp-menu">
          {["File", "Edit", "View", "Favorites", "Tools", "Help"].map((m) => <span key={m}><u>{m[0]}</u>{m.slice(1)}</span>)}
          <span className="xp-menu-logo"><img src="/xp/xp-icon.png" width={20} height={20} alt="" /></span>
        </div>
      )}
      {EXPLORER.includes(win.app) && (
        <>
          <div className="xp-toolbar">
            <button disabled={!backTo} onClick={() => backTo && useOS.getState().open("files", backTo)} title="Back">
              <span className="xp-round back"><ArrowLeft size={16} strokeWidth={3} /></span> Back <i className="xp-caret" />
            </button>
            <button disabled title="Forward"><span className="xp-round fwd"><ArrowRight size={16} strokeWidth={3} /></span> <i className="xp-caret" /></button>
            <button disabled={!backTo} onClick={() => backTo && useOS.getState().open("files", backTo)} title="Up">
              <span className="xp-up"><XpIcon name="folder-closed" size={24} /><ArrowUp size={13} strokeWidth={3.5} /></span>
            </button>
            <span className="xp-sep" />
            <button onClick={() => useOS.getState().setStart(true)}><XpIcon name="search" size={24} /> Search</button>
            <button onClick={() => useOS.getState().open("files", "career")}><XpIcon name="folder" size={24} /> Folders</button>
            <span className="xp-sep" />
            <button disabled title="Views"><span className="xp-views" /> <i className="xp-caret" /></button>
          </div>
          <div className="xp-address">
            <span className="xp-addr-label">Address</span>
            <span className="xp-addr-box"><span className="xp-addr-drop" /><AppTile app={win.app === "files" ? (win.arg === "project" ? "projects" : "files") : win.app} size={14} /> {address(win, album?.title)}</span>
            <span className="xp-go"><span className="xp-go-ico"><ArrowRight size={13} strokeWidth={3} /></span> Go</span>
            <span className="xp-links">Links <b>»</b></span>
          </div>
        </>
      )}
      <div className="win-body"><AppBody win={win} focused={isFocused} /></div>
      {win.app !== "terminal" && (
        <footer className="xp-status"><span><AppTile app={win.app === "album" ? "folder" : win.app} size={14} /> Done</span><span className="xp-status-zone"><AppTile app="about" size={14} /> My Computer</span></footer>
      )}
      {!max && <span className="resize" onPointerDown={onResize} />}
    </motion.div>
  );
}
