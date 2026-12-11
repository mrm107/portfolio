import { useRef } from "react";
import { motion } from "motion/react";
import { Copy, Minus, Square, X } from "lucide-react";
import { albums } from "../data/albums";
import { APPS, AppBody, winTitle } from "./apps";
import { useOS, type Win } from "./store";

const TASKBAR = 48;

export function Window({ win, mobile }: { win: Win; mobile: boolean }) {
  const { focused, focus, close, minimize, toggleMax, move, resize } = useOS();
  const isFocused = focused === win.id;
  const album = win.app === "album" ? albums.find((a) => a.id === win.arg) : undefined;
  const Icon = APPS[win.app].icon;
  const drag = useRef<{ dx: number; dy: number } | null>(null);
  const max = win.maximized || mobile;

  const rect = max
    ? { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight - TASKBAR, borderRadius: 0 }
    : { left: win.x, top: win.y, width: win.w, height: win.h, borderRadius: 9 };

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
          {album ? <i className="tone-dot" style={{ background: album.tone }} /> : <Icon size={15} strokeWidth={1.8} />}
          <span className="win-title">{winTitle(win)}</span>
        </span>
        <span className="win-btns">
          {!mobile && <button onClick={() => minimize(win.id)} aria-label="Minimize"><Minus size={15} strokeWidth={1.5} /></button>}
          {!mobile && (
            <button onClick={() => toggleMax(win.id)} aria-label={win.maximized ? "Restore" : "Maximize"}>
              {win.maximized ? <Copy size={12} strokeWidth={1.5} style={{ transform: "scaleX(-1)" }} /> : <Square size={12} strokeWidth={1.5} />}
            </button>
          )}
          <button className="close" onClick={() => close(win.id)} aria-label="Close"><X size={16} strokeWidth={1.5} /></button>
        </span>
      </header>
      <div className="win-body"><AppBody win={win} focused={isFocused} /></div>
      {!max && <span className="resize" onPointerDown={onResize} />}
    </motion.div>
  );
}
