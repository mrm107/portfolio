import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { ArrowLeftRight, MousePointerClick } from "lucide-react";
import { albums } from "./data/albums";
import { profile } from "./data/profile";
import { Desk } from "./components/Desk";
import { AlbumViewer } from "./components/AlbumViewer";
import { Panel, type PanelKind } from "./components/Panel";
import { useMediaQuery } from "./hooks/useMediaQuery";

type Filter = "all" | "career" | "project";
const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "career", label: "Career" },
  { id: "project", label: "Projects" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function App() {
  const mobile = useMediaQuery("(max-width: 820px)");
  const [filter, setFilter] = useState<Filter>("all");
  const [openId, setOpenId] = useState<string | null>(() => new URLSearchParams(location.search).get("album"));
  const [panel, setPanel] = useState<PanelKind | null>(null);

  const index = albums.findIndex((a) => a.id === openId);
  const album = index >= 0 ? albums[index] : null;

  // keep URL shareable: ?album=product
  useEffect(() => {
    const url = new URL(location.href);
    if (openId) url.searchParams.set("album", openId);
    else url.searchParams.delete("album");
    history.replaceState(null, "", url);
  }, [openId]);

  // number keys open albums on the desk
  useEffect(() => {
    if (album || panel) return;
    const k = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= albums.length) setOpenId(albums[n - 1].id);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [album, panel]);

  const close = useCallback(() => setOpenId(null), []);
  const closePanel = useCallback(() => setPanel(null), []);

  return (
    <LayoutGroup>
      <div className="app">
        <motion.header className="top" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
          <button className="brand" onClick={() => setPanel("about")}>
            <span className="brand-name">{profile.name}</span>
            <span className="brand-role">{profile.role}</span>
          </button>

          <div className="seg" role="tablist" aria-label="Filter albums">
            {FILTERS.map((f) => (
              <button key={f.id} role="tab" aria-selected={filter === f.id} className={filter === f.id ? "on" : ""} onClick={() => setFilter(f.id)}>
                {filter === f.id && <motion.span layoutId="seg" className="seg-pill" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                <span>{f.label}</span>
              </button>
            ))}
          </div>

          <nav className="top-actions">
            <button className="btn-ghost" onClick={() => setPanel("about")}>About</button>
            <button className="btn-primary" onClick={() => setPanel("contact")}>Contact</button>
          </nav>
        </motion.header>

        <Desk albums={albums} filter={filter} openId={openId} onOpen={setOpenId} mobile={mobile} />

        <motion.footer className="bottom" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.8 }}>
          <span className="hint"><MousePointerClick size={14} /> {mobile ? "Tap an album to open it" : "Open an album to see its story"}</span>
          <span className="hint">
            <ArrowLeftRight size={14} />
            {mobile ? "Swipe to browse" : <>Inside an album: <kbd>←</kbd> <kbd>→</kbd>, scroll or drag</>}
          </span>
          <span className="hint dimmer">{String(albums.length).padStart(2, "0")} albums · © {new Date().getFullYear()}</span>
        </motion.footer>

        <AnimatePresence>
          {album && (
            <AlbumViewer
              key={album.id}
              album={album}
              index={index}
              next={albums[(index + 1) % albums.length]}
              onClose={close}
              onNext={() => setOpenId(albums[(index + 1) % albums.length].id)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {panel && <Panel key="panel" kind={panel} onClose={closePanel} onSwitch={setPanel} />}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  );
}
