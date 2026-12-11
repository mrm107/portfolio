import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { CornerDownLeft, Search } from "lucide-react";
import { albums } from "../data/albums";
import { people, initials } from "../data/people";
import { APPS } from "./apps";
import { AlbumIcon } from "./AlbumIcon";
import { useOS, type AppId } from "./store";

interface Item { key: string; group: string; label: string; hint: string; icon: React.ReactNode; run: () => void }

export function Palette() {
  const { open, setPalette } = useOS();
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const all = useMemo<Item[]>(() => [
    ...albums.map((a) => ({
      key: "a-" + a.id, group: a.kind === "career" ? "Career" : "Projects", label: a.title, hint: a.subtitle,
      icon: <AlbumIcon album={a} size={22} />, run: () => open("album", a.id),
    })),
    ...people.map((p) => ({
      key: "p-" + p.username, group: "People", label: p.name, hint: "@" + p.username,
      icon: <span className="avatar xs"><span>{initials(p.name)}</span></span>, run: () => open("people", p.username),
    })),
    ...(Object.entries(APPS) as [AppId, (typeof APPS)[AppId]][]).filter(([id]) => id !== "album").map(([id, a]) => ({
      key: "app-" + id, group: "Apps", label: a.title, hint: a.desc, icon: <a.icon size={16} strokeWidth={1.8} />, run: () => open(id),
    })),
  ], [open]);

  const items = all.filter((i) => (i.label + i.hint + i.group).toLowerCase().includes(q.toLowerCase()));
  const idx = Math.min(sel, Math.max(0, items.length - 1));

  useEffect(() => {
    listRef.current?.querySelector(`[data-i="${idx}"]`)?.scrollIntoView({ block: "nearest" });
  }, [idx]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((idx + 1) % items.length); }
    if (e.key === "ArrowUp") { e.preventDefault(); setSel((idx - 1 + items.length) % items.length); }
    if (e.key === "Enter" && items[idx]) items[idx].run();
    if (e.key === "Escape") setPalette(false);
  };

  let lastGroup = "";
  return (
    <>
      <motion.div className="scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPalette(false)} />
      <motion.div
        className="palette"
        role="dialog"
        aria-label="Command bar"
        initial={{ opacity: 0, y: -12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98, transition: { duration: 0.15 } }}
        transition={{ type: "spring", stiffness: 420, damping: 34 }}
      >
        <label className="pal-input">
          <Search size={16} />
          <input autoFocus value={q} onChange={(e) => { setQ(e.target.value); setSel(0); }} onKeyDown={onKey} placeholder="Search albums, people and apps…" aria-label="Search" />
          <kbd>Esc</kbd>
        </label>
        <div className="pal-list" ref={listRef} data-scroll>
          {items.map((it, i) => {
            const head = it.group !== lastGroup ? (lastGroup = it.group) : null;
            return (
              <div key={it.key}>
                {head && <div className="pal-group">{head}</div>}
                <button data-i={i} className={`pal-item ${i === idx ? "on" : ""}`} onMouseMove={() => setSel(i)} onClick={it.run}>
                  <span className="pal-icon">{it.icon}</span>
                  <span className="pal-label">{it.label}</span>
                  <span className="pal-hint">{it.hint}</span>
                  {i === idx && <CornerDownLeft size={14} className="pal-enter" />}
                </button>
              </div>
            );
          })}
          {!items.length && <p className="empty">Nothing found for “{q}”.</p>}
        </div>
        <div className="pal-foot"><span><kbd>↑</kbd> <kbd>↓</kbd> move</span><span><kbd>Enter</kbd> open</span></div>
      </motion.div>
    </>
  );
}
