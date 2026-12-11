import { motion } from "motion/react";
import { ArrowLeftRight, Maximize, Minimize, X } from "lucide-react";
import { albums } from "../data/albums";
import { APPS, AppBody, winTitle } from "./apps";
import { useOS, type Win } from "./store";
import type { Rect } from "./layout";

interface Props {
  win: Win;
  rect: Rect;
  isMain: boolean;
  canSwap: boolean;
  hidden: boolean;
  mobile: boolean;
}

export function Window({ win, rect, isMain, canSwap, hidden, mobile }: Props) {
  const { focused, fullscreen, focus, close, toggleFull, promote } = useOS();
  const isFocused = focused === win.id;
  const isFull = fullscreen === win.id;
  const album = win.app === "album" ? albums.find((a) => a.id === win.arg) : undefined;
  const Icon = APPS[win.app].icon;

  return (
    <motion.div
      className={`win ${isFocused ? "focused" : ""}`}
      style={{ ["--tone" as string]: album?.tone, pointerEvents: hidden ? "none" : "auto", zIndex: isFull ? 5 : isFocused ? 3 : 1 }}
      initial={{ opacity: 0, scale: 0.97, left: rect.x, top: rect.y, width: rect.w, height: rect.h }}
      animate={{ opacity: hidden ? 0 : 1, scale: 1, left: rect.x, top: rect.y, width: rect.w, height: rect.h }}
      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.15 } }}
      transition={{ type: "spring", stiffness: 380, damping: 36 }}
      onPointerDownCapture={() => !isFocused && focus(win.id)}
      role="region"
      aria-label={winTitle(win)}
    >
      <header className="win-bar" onDoubleClick={() => !mobile && toggleFull(win.id)}>
        <span className="win-id">
          {album ? <i className="tone-dot" style={{ background: album.tone }} /> : <Icon size={13} strokeWidth={2} />}
          <span className="win-title">{winTitle(win)}</span>
          {album && <span className="win-sub">{album.kind === "career" ? "career" : "project"}</span>}
        </span>
        <span className="win-btns">
          {!mobile && canSwap && !isMain && (
            <button onClick={() => promote(win.id)} title="Swap into the main tile" aria-label="Swap into the main tile"><ArrowLeftRight size={13} /></button>
          )}
          {!mobile && (
            <button onClick={() => toggleFull(win.id)} title={isFull ? "Exit fullscreen (Alt F)" : "Fullscreen (Alt F)"} aria-label={isFull ? "Exit fullscreen" : "Fullscreen"}>
              {isFull ? <Minimize size={13} /> : <Maximize size={13} />}
            </button>
          )}
          <button className="close" onClick={() => close(win.id)} title="Close (Alt Q)" aria-label="Close"><X size={14} /></button>
        </span>
      </header>
      <div className="win-body">
        <AppBody win={win} focused={isFocused} />
      </div>
    </motion.div>
  );
}
