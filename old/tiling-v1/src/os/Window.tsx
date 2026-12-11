import { motion } from "motion/react";
import { Columns2, Maximize2, Minimize2, Minus, X } from "lucide-react";
import { albums } from "../data/albums";
import { APPS, AppBody, winTitle } from "./apps";
import { useOS, type Win } from "./store";
import type { Rect } from "./layout";

interface Props {
  win: Win;
  rect: Rect;
  isMain: boolean;
  canPromote: boolean;
  hidden: boolean;
  mobile: boolean;
}

export function Window({ win, rect, isMain, canPromote, hidden, mobile }: Props) {
  const { focused, maximized, focus, close, minimize, toggleMax, promote } = useOS();
  const isFocused = focused === win.id;
  const isMax = maximized === win.id;
  const album = win.app === "album" ? albums.find((a) => a.id === win.arg) : undefined;
  const Icon = APPS[win.app].icon;

  return (
    <motion.div
      className={`win ${isFocused ? "focused" : ""}`}
      style={{ ["--tone" as string]: album?.tone, pointerEvents: hidden ? "none" : "auto", zIndex: isFocused ? 3 : isMax ? 4 : 1 }}
      initial={{ opacity: 0, scale: 0.96, left: rect.x, top: rect.y, width: rect.w, height: rect.h }}
      animate={{ opacity: hidden ? 0 : 1, scale: hidden ? 0.98 : 1, left: rect.x, top: rect.y, width: rect.w, height: rect.h }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18 } }}
      transition={{ type: "spring", stiffness: 320, damping: 34, mass: 0.9 }}
      onPointerDownCapture={() => !isFocused && focus(win.id)}
      role="region"
      aria-label={winTitle(win)}
    >
      <header className="win-bar" onDoubleClick={() => !mobile && toggleMax(win.id)}>
        <span className="win-id">
          {album ? <i className="tone-dot" style={{ background: album.tone }} /> : <Icon size={14} strokeWidth={1.9} />}
          <span className="win-title">{winTitle(win)}</span>
          {album && <span className="win-sub">{album.kind === "career" ? "Career" : "Project"}</span>}
        </span>
        <span className="win-btns">
          {!mobile && canPromote && !isMain && (
            <button onClick={() => promote(win.id)} title="Move to main tile" aria-label="Move to main tile"><Columns2 size={14} /></button>
          )}
          {!mobile && (
            <button onClick={() => toggleMax(win.id)} title={isMax ? "Restore" : "Focus mode"} aria-label={isMax ? "Restore" : "Maximize"}>
              {isMax ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
          )}
          {!mobile && <button onClick={() => minimize(win.id)} title="Minimize" aria-label="Minimize"><Minus size={14} /></button>}
          <button className="close" onClick={() => close(win.id)} title="Close" aria-label="Close"><X size={15} /></button>
        </span>
      </header>
      <div className="win-body">
        <AppBody win={win} focused={isFocused} />
      </div>
    </motion.div>
  );
}
