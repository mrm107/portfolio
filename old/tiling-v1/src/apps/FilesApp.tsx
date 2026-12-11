import { useState } from "react";
import { motion } from "motion/react";
import { Briefcase, FolderKanban, Layers } from "lucide-react";
import { albums } from "../data/albums";
import { AlbumIcon } from "../os/AlbumIcon";
import { useOS } from "../os/store";

const FOLDERS = [
  { id: "all", label: "All albums", icon: Layers },
  { id: "career", label: "Career", icon: Briefcase },
  { id: "project", label: "Projects", icon: FolderKanban },
] as const;

export function FilesApp({ initial }: { initial?: string }) {
  const [folder, setFolder] = useState<string>(initial ?? "all");
  const open = useOS((s) => s.open);
  const list = albums.filter((a) => folder === "all" || a.kind === folder);

  return (
    <div className="files">
      <aside className="files-side">
        {FOLDERS.map((f) => (
          <button key={f.id} className={`side-item ${folder === f.id ? "on" : ""}`} onClick={() => setFolder(f.id)}>
            <f.icon size={15} strokeWidth={1.8} /> {f.label}
            <span className="side-count">{albums.filter((a) => f.id === "all" || a.kind === f.id).length}</span>
          </button>
        ))}
      </aside>
      <div className="files-main" data-scroll>
        <div className="files-path mono">~/albums/{folder === "all" ? "" : folder}</div>
        <div className="files-grid">
          {list.map((a, i) => (
            <motion.button
              key={a.id}
              className="file"
              onClick={() => open("album", a.id)}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03, duration: 0.35 }}
            >
              <AlbumIcon album={a} size={66} />
              <span className="file-name">{a.title}</span>
              <span className="file-meta">{a.period}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
