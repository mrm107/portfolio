import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Download, MapPin, Send } from "lucide-react";
import { profile } from "../data/profile";
import { initials } from "../data/people";
import type { LinkKind } from "../data/types";
import { LINK_LABEL, LinkIcon } from "../components/LinkIcon";
import { ACCENTS, WALLPAPERS, useOS, type Accent } from "../os/store";

const rise = (d = 0) => ({ initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.45, delay: d } });

/* ------------------------------------------------------------------ About */
export function AboutApp() {
  const [ok, setOk] = useState(true);
  return (
    <div className="doc" data-scroll>
      <motion.div className="pd-head" {...rise()}>
        <span className="avatar lg">{ok ? <img src={profile.avatar} alt="" onError={() => setOk(false)} /> : <span>{initials(profile.name)}</span>}</span>
        <div>
          <h2 className="display sm">{profile.name}</h2>
          <p className="lead">{profile.role} · {profile.company}</p>
          <p className="loc"><MapPin size={12} /> {profile.location}</p>
        </div>
      </motion.div>
      {profile.bio.map((p, i) => <motion.p key={i} className="body" {...rise(0.05 + i * 0.05)}>{p}</motion.p>)}
      <h3 className="sub-h">Stack</h3>
      <div className="skills">
        {profile.skills.map((s, i) => (
          <motion.div key={s.group} className="skill-row" {...rise(0.15 + i * 0.05)}>
            <span className="skill-group">{s.group}</span>
            <div className="chips">{s.items.map((x) => <span key={x}>{x}</span>)}</div>
          </motion.div>
        ))}
      </div>
      <a className="btn-ghost" href={profile.resume} target="_blank" rel="noreferrer"><Download size={14} /> Résumé</a>
    </div>
  );
}

/* ------------------------------------------------------------------ Contact */
export function ContactApp() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); } catch { /* clipboard unavailable */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get("body") ?? ""}\n\n— ${f.get("name") ?? ""}`;
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent(String(f.get("subject") || "Hello"))}&body=${encodeURIComponent(body)}`;
  };
  const links = (Object.entries(profile.links) as [LinkKind, string][]).filter(([k]) => k !== "email");

  return (
    <div className="contact">
      <form className="compose" onSubmit={send}>
        <div className="field"><label>To</label><span className="to">{profile.email}
          <button type="button" className="icon-btn xs" onClick={copy} aria-label="Copy email">{copied ? <Check size={12} /> : <Copy size={12} />}</button></span></div>
        <div className="field"><label htmlFor="c-name">From</label><input id="c-name" name="name" placeholder="Your name" /></div>
        <div className="field"><label htmlFor="c-sub">Subject</label><input id="c-sub" name="subject" placeholder="Let’s build something" /></div>
        <textarea name="body" placeholder="Write your message…" aria-label="Message" />
        <div className="compose-foot"><button className="btn-primary" type="submit"><Send size={14} /> Send</button></div>
      </form>
      <aside className="contact-links">
        <span className="eyebrow">Elsewhere</span>
        <ul className="link-list">
          {links.map(([k, url]) => (
            <li key={k}><a href={url} target="_blank" rel="noreferrer">
              <span className="ll-icon"><LinkIcon kind={k} size={15} /></span>
              <span className="ll-label">{LINK_LABEL[k]}</span>
              <ArrowUpRight size={15} className="ll-arrow" />
            </a></li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

/* ------------------------------------------------------------------ Settings */
export function SettingsApp() {
  const { accent, setAccent, wallpaper, setWallpaper, closeAll } = useOS();
  return (
    <div className="doc" data-scroll>
      <h3 className="sub-h first">Accent</h3>
      <div className="swatches">
        {(Object.keys(ACCENTS) as Accent[]).map((a) => (
          <button key={a} className={`swatch ${a === accent ? "on" : ""}`} style={{ background: ACCENTS[a] }} onClick={() => setAccent(a)} aria-label={a} title={a}>
            {a === accent && <Check size={14} color="#0d0d0c" />}
          </button>
        ))}
      </div>
      <h3 className="sub-h">Wallpaper</h3>
      <div className="walls">
        {WALLPAPERS.map((w) => (
          <button key={w} className={`wall-opt ${w === wallpaper ? "on" : ""}`} onClick={() => setWallpaper(w)}>
            <span className={`wall-prev wp-${w}`} />
            <span>{w[0].toUpperCase() + w.slice(1)}</span>
          </button>
        ))}
      </div>
      <h3 className="sub-h">Session</h3>
      <div className="row">
        <button className="btn-ghost" onClick={closeAll}>Close all windows</button>
        <button className="btn-ghost" onClick={() => { sessionStorage.clear(); location.reload(); }}>Restart</button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Welcome */
const KEYS: [string[], string][] = [
  [["Ctrl", "K"], "open Start and search"],
  [["Double-click"], "open a desktop icon"],
  [["Alt", "Enter"], "terminal"],
  [["Alt", "Q"], "close window"],
  [["←", "→"], "turn pages inside an album"],
];

export function WelcomeApp() {
  const { open } = useOS();
  const acts: Record<number, () => void> = { 2: () => open("files", "career"), 3: () => open("files", "project"), 4: () => open("people"), 5: () => open("contact") };
  const go: [number, string, string][] = [
    [2, "Career", "From university to CTO, chapter by chapter"],
    [3, "Projects", "The product and client work I built"],
    [4, "People", "Friends and colleagues, with their links"],
    [5, "Contact", "Send me a message"],
  ];
  return (
    <div className="doc welcome" data-scroll>
      <motion.div {...rise()}>
        <span className="eyebrow">~/README.md</span>
        <h1 className="display sm" style={{ marginTop: 8 }}>Welcome, guest.</h1>
      </motion.div>
      <motion.p className="body" {...rise(0.05)}>{profile.intro}</motion.p>
      <h3 className="sub-h">Start here</h3>
      <div className="ws-links">
        {go.map(([n, name, d], i) => (
          <motion.button key={n} className="ws-link" onClick={acts[n]} {...rise(0.1 + i * 0.04)}>
            <span className="ws-num">{n - 1}</span>
            <span><b>{name}</b><small>{d}</small></span>
            <ArrowUpRight size={14} className="ll-arrow" />
          </motion.button>
        ))}
      </div>
      <h3 className="sub-h">Keybindings</h3>
      <div className="keys">
        {KEYS.map(([k, d]) => (
          <div key={d}><span className="kbds">{k.map((x) => <kbd key={x}>{x}</kbd>)}</span><span>{d}</span></div>
        ))}
      </div>
      <p className="caption">Every career chapter and project is an icon on the desktop — double-click one to open its album.</p>
    </div>
  );
}
