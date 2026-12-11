import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { albums } from "../data/albums";
import { people, initials } from "../data/people";
import { APPS } from "./apps";
import { AlbumIcon } from "./AlbumIcon";
import { useOS, type AppId } from "./store";

interface Item { key: string; tag: string; label: string; hint: string; icon: React.ReactNode; run: () => void }

/** rofi-style launcher */
export function Launcher() {
  const { open, setLauncher } = useOS();
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const all = useMemo<Item[]>(() => [
    ...(Object.entries(APPS) as [AppId, (typeof APPS)[AppId]][]).filter(([id]) => id !== "album").map(([id, a]) => ({
      key: "app-" + id, tag: "app", label: a.bin, hint: a.desc, icon: <a.icon size={15} strokeWidth={1.9} />,
      run: () => (id === "files" ? open("files", "career") : open(id)),
    })),
    ...albums.map((a) => ({
      key: "a-" + a.id, tag: a.kind === "career" ? "career" : "project", label: a.title, hint: a.subtitle,
      icon: <AlbumIcon album={a} size={18} />, run: () => open("album", a.id),
    })),
    ...people.map((p) => ({
      key: "p-" + p.username, tag: "person", label: p.name, hint: "@" + p.username, icon: <span className="avatar xs"><span>{initials(p.name)}</span></span>,
      run: () => open("people", p.username),
    })),
  ], [open]);

  const items = all.filter((i) => (i.label + i.hint + i.tag).toLowerCase().includes(q.toLowerCase()));
  const idx = Math.min(sel, Math.max(0, items.length - 1));

  useEffect(() => {
    listRef.current?.querySelector(`[data-i="${idx}"]`)?.scrollIntoView({ block: "nearest" });
  }, [idx]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || (e.key === "Tab" && !e.shiftKey)) { e.preventDefault(); setSel((idx + 1) % items.length); }
    if (e.key === "ArrowUp" || (e.key === "Tab" && e.shiftKey)) { e.preventDefault(); setSel((idx - 1 + items.length) % items.length); }
    if (e.key === "Enter" && items[idx]) items[idx].run();
    if (e.key === "Escape") setLauncher(false);
  };

  return (
    <>
      <motion.div className="scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLauncher(false)} />
      <motion.div
        className="launcher"
        role="dialog"
        aria-label="Launcher"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.12 } }}
        transition={{ type: "spring", stiffness: 500, damping: 36 }}
      >
        <label className="l-input">
          <span className="l-mode">drun</span>
          <span className="l-caret">›</span>
          <input autoFocus value={q} onChange={(e) => { setQ(e.target.value); setSel(0); }} onKeyDown={onKey} placeholder="search albums, people, apps" aria-label="Search" spellCheck={false} />
          <span className="l-count">{items.length}/{all.length}</span>
        </label>
        <div className="l-list" ref={listRef} data-scroll>
          {items.map((it, i) => (
            <button key={it.key} data-i={i} className={`l-item ${i === idx ? "on" : ""}`} onMouseMove={() => setSel(i)} onClick={it.run}>
              <span className="l-icon">{it.icon}</span>
              <span className="l-label">{it.label}</span>
              <span className="l-hint">{it.hint}</span>
              <span className="l-tag">{it.tag}</span>
            </button>
          ))}
          {!items.length && <p className="empty">no matches for “{q}”</p>}
        </div>
        <div className="l-foot"><span><kbd>↑↓</kbd> select</span><span><kbd>Enter</kbd> open</span><span><kbd>Esc</kbd> close</span></div>
      </motion.div>
    </>
  );
}
