import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check, ChevronsUp, Copy, Download, MapPin, Send } from "lucide-react";
import { profile } from "../data/profile";
import { initials } from "../data/people";
import type { LinkKind } from "../data/types";
import { LINK_LABEL, LinkIcon } from "../components/LinkIcon";
import { WALLPAPERS, useOS } from "../os/store";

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
  const { wallpaper, setWallpaper, closeAll, open } = useOS();
  const [cat, setCat] = useState<null | "appearance" | "sounds">(null);
  const [muted, setMutedState] = useState(() => localStorage.getItem("xp-muted") === "1");
  const toggleSound = (m: boolean) => { localStorage.setItem("xp-muted", m ? "1" : "0"); setMutedState(m); };
  const WALL_NAMES: Record<string, string> = { bliss: "Bliss", bloom: "Azure", slate: "Slate" };
  return (
    <div className="cpl">
      <aside className="xp-pane">
        <section className="xp-box xp-box-main">
          <h4><img src="/xp/icons/control.png" width={30} height={30} alt="" /> Control Panel <ChevronsUp size={12} /></h4>
          <div><button onClick={() => setCat(null)}><img src="/xp/icons/control.png" width={16} height={16} alt="" /> Switch to category view</button></div>
        </section>
        <section className="xp-box">
          <h4>See also <ChevronsUp size={12} /></h4>
          <div>
            <button onClick={() => open("about")}><img src="/xp/icons/computer.png" width={16} height={16} alt="" /> About this portfolio</button>
            <button onClick={() => open("contact")}><img src="/xp/icons/mail.png" width={16} height={16} alt="" /> Report an issue</button>
            <button onClick={() => open("welcome")}><img src="/xp/icons/help.png" width={16} height={16} alt="" /> Help and Support</button>
          </div>
        </section>
      </aside>
      <section className="cpl-main" data-scroll>
        <img className="cpl-watermark" src="/xp/icons/control.png" alt="" />
        {cat === null && (
          <>
            <h2 className="cpl-title">Pick a category</h2>
            <div className="cpl-cats">
              <button onClick={() => setCat("appearance")}><img src="/xp/icons/computer.png" width={48} height={48} alt="" /><u>Appearance and Themes</u></button>
              <button onClick={() => setCat("sounds")}><img src="/xp/icons/volume.png" width={48} height={48} alt="" /><u>Sounds</u></button>
              <button onClick={() => open("people")}><img src="/xp/icons/people.png" width={48} height={48} alt="" /><u>User Accounts (People)</u></button>
              <button onClick={() => { closeAll(); }}><img src="/xp/icons/logoff.png" width={48} height={48} alt="" /><u>Close all windows</u></button>
            </div>
          </>
        )}
        {cat === "appearance" && (
          <>
            <h2 className="cpl-title">Appearance and Themes</h2>
            <p className="cpl-sub">Choose a desktop background</p>
            <div className="walls">
              {WALLPAPERS.map((w) => (
                <button key={w} className={`wall-opt ${w === wallpaper ? "on" : ""}`} onClick={() => setWallpaper(w)}>
                  <span className={`wall-prev wp-${w}`} />
                  <span>{WALL_NAMES[w] ?? w}</span>
                </button>
              ))}
            </div>
          </>
        )}
        {cat === "sounds" && (
          <>
            <h2 className="cpl-title">Sounds</h2>
            <label className="cpl-check"><input type="checkbox" checked={!muted} onChange={(e) => toggleSound(!e.target.checked)} /> Play Windows XP sounds</label>
          </>
        )}
      </section>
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

/* ------------------------------------------------------------------ Recycle Bin */
export function RecycleApp() {
  const [msg, setMsg] = useState<string | null>(null);
  return (
    <div className="doc recycle" data-scroll>
      <div className="rb-file">
        <img src="/xp/icons/doc.png" width={32} height={32} alt="" />
        <span><b>my-old-career-plan.txt</b><small>Deleted [2020] · Original location: High school</small></span>
      </div>
      <p className="body">Before university I studied a completely different field. Then I discovered Computer Engineering — and this plan ended up here.</p>
      <div className="row">
        <button className="btn-ghost" onClick={() => { import("../os/sound").then((s) => s.play("error")); setMsg("Cannot restore: some decisions are final. Computer Engineering it is."); }}>Restore this item</button>
        <button className="btn-ghost" onClick={() => { import("../os/sound").then((s) => s.play("recycle")); setMsg("The Recycle Bin is protected — this file is part of my story."); }}>Empty the Recycle Bin</button>
      </div>
      {msg && <p className="rb-msg"><img src="/xp/icons/info.png" width={16} height={16} alt="" /> {msg}</p>}
    </div>
  );
}
