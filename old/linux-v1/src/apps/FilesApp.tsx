import { motion } from "motion/react";
import { albums } from "../data/albums";
import { AlbumIcon } from "../os/AlbumIcon";
import { useOS } from "../os/store";

export function FilesApp({ initial }: { initial?: string }) {
  const folder = initial === "project" ? "project" : "career";
  const open = useOS((s) => s.open);
  const list = albums.filter((a) => a.kind === folder);

  return (
    <div className="files">
      <div className="files-path">
        <span className="t-dim">~/albums/</span>
        {(["career", "project"] as const).map((f) => (
          <button key={f} className={f === folder ? "on" : ""} onClick={() => f !== folder && open("files", f)}>
            {f === "career" ? "career" : "projects"}
          </button>
        ))}
        <span className="files-count">{list.length} albums</span>
      </div>
      <div className="files-grid" data-scroll>
        {list.map((a, i) => (
          <motion.button
            key={a.id}
            className="file"
            onClick={() => open("album", a.id)}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 + i * 0.04, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <AlbumIcon album={a} size={70} />
            <span className="file-name">{a.title}</span>
            <span className="file-meta">{a.period}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
