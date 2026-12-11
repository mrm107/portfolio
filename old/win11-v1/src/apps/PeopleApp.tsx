import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowUpRight, Search } from "lucide-react";
import { initials, people } from "../data/people";
import type { LinkKind } from "../data/types";
import { LINK_LABEL, LinkIcon } from "../components/LinkIcon";
import { AlbumIcon } from "../os/AlbumIcon";
import { useOS } from "../os/store";

function Avatar({ src, name, lg }: { src?: string; name: string; lg?: boolean }) {
  const [ok, setOk] = useState(true);
  return (
    <span className={`avatar ${lg ? "lg" : ""}`}>
      {src && ok ? <img src={src} alt="" onError={() => setOk(false)} /> : <span>{initials(name)}</span>}
    </span>
  );
}

export function PeopleApp({ initial }: { initial?: string }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<string | null>(initial ?? null);
  const open = useOS((s) => s.open);
  const list = people.filter((p) => (p.name + p.username + p.roles.join()).toLowerCase().includes(q.toLowerCase()));
  const person = people.find((p) => p.username === sel);

  return (
    <div className={`people ${person ? "has-sel" : ""}`}>
      <aside className="people-list">
        <label className="search">
          <Search size={14} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search people" aria-label="Search people" />
        </label>
        <div className="people-items" data-scroll>
          {list.map((p) => (
            <button key={p.username} className={`people-item ${sel === p.username ? "on" : ""}`} onClick={() => setSel(p.username)}>
              <Avatar src={p.avatar} name={p.name} />
              <span><b>{p.name}</b><small>@{p.username}</small></span>
            </button>
          ))}
          {!list.length && <p className="empty">No one matches “{q}”.</p>}
        </div>
      </aside>

      <section className="people-detail" data-scroll>
        <AnimatePresence mode="wait">
          {person ? (
            <motion.div key={person.username} className="pd" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <button className="btn-ghost back" onClick={() => setSel(null)}><ArrowLeft size={14} /> All people</button>
              <div className="pd-head">
                <Avatar src={person.avatar} name={person.name} lg />
                <div>
                  <h2 className="display sm">{person.name}</h2>
                  <span className="handle">@{person.username}</span>
                  <p className="lead">{person.roles.join(" · ")}</p>
                </div>
              </div>
              <h3 className="sub-h">Reach out</h3>
              <ul className="link-list">
                {(Object.entries(person.links) as [LinkKind, string][]).map(([k, url]) => (
                  <li key={k}>
                    <a href={url} target="_blank" rel="noreferrer">
                      <span className="ll-icon"><LinkIcon kind={k} size={15} /></span>
                      <span className="ll-label">{LINK_LABEL[k]}</span>
                      <ArrowUpRight size={15} className="ll-arrow" />
                    </a>
                  </li>
                ))}
              </ul>
              <h3 className="sub-h">Worked together on</h3>
              <div className="pd-albums">
                {person.albums.map((a) => (
                  <button key={a.id} className="pd-album" onClick={() => open("album", a.id)}>
                    <AlbumIcon album={a} size={40} />
                    <span><b>{a.title}</b><small>{a.period}</small></span>
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div key="empty" className="pd-empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <span className="eyebrow">{people.length} people</span>
              <h2 className="display sm">The people behind the work</h2>
              <p className="body">Friends and colleagues I’ve built things with. Pick someone to see how to reach them and what we made together.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
