import { motion } from "motion/react";
import { ChevronsUp, FileText, Folder, Mail, UserRound, Users } from "lucide-react";
import { albums } from "../data/albums";
import { profile } from "../data/profile";
import { useOS } from "../os/store";

export function FilesApp({ initial }: { initial?: string }) {
  const folder = initial === "project" ? "project" : "career";
  const open = useOS((s) => s.open);
  const list = albums.filter((a) => a.kind === folder);
  const label = folder === "career" ? "My Career" : "My Projects";

  return (
    <div className="files">
      <aside className="xp-pane">
        <section className="xp-box">
          <h4>{folder === "career" ? "Career Tasks" : "Project Tasks"} <ChevronsUp size={12} /></h4>
          <div>
            <button onClick={() => open("about")}><UserRound size={13} /> View my profile</button>
            <button onClick={() => open("contact")}><Mail size={13} /> Send me a message</button>
            <button onClick={() => open("welcome")}><FileText size={13} /> Read me</button>
          </div>
        </section>
        <section className="xp-box">
          <h4>Other Places <ChevronsUp size={12} /></h4>
          <div>
            <button onClick={() => open("files", folder === "career" ? "project" : "career")}><Folder size={13} /> {folder === "career" ? "My Projects" : "My Career"}</button>
            <button onClick={() => open("people")}><Users size={13} /> People</button>
          </div>
        </section>
        <section className="xp-box">
          <h4>Details <ChevronsUp size={12} /></h4>
          <div>
            <p><b>{label}</b><br />{list.length} albums<br />{profile.role}</p>
          </div>
        </section>
      </aside>
      <div className="files-main">
        <div className="files-head">{folder === "career" ? "Chapters (oldest first)" : "Selected work"}</div>
        <div className="files-grid" data-scroll>
          {list.map((a, i) => (
            <motion.button
              key={a.id}
              className="file"
              onClick={() => open("album", a.id)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.04 }}
            >
              <img src="/xp/icons/folder.png" width={40} height={40} alt="" />
              <span className="file-text">
                <span className="file-name">{a.title}</span>
                <span className="file-meta">{a.subtitle}</span>
                <span className="file-meta">{a.period}</span>
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
