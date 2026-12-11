import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Download, MapPin, X } from "lucide-react";
import { profile } from "../data/profile";
import type { LinkKind } from "../data/types";
import { LINK_LABEL, LinkIcon } from "./LinkIcon";

export type PanelKind = "about" | "contact";

const ease = [0.22, 1, 0.36, 1] as const;

export function Panel({ kind, onClose, onSwitch }: { kind: PanelKind; onClose: () => void; onSwitch: (k: PanelKind) => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);

  return (
    <>
      <motion.div className="scrim" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
      <motion.aside
        className="panel"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.6, ease }}
        role="dialog"
        aria-modal="true"
        aria-label={kind === "about" ? "About" : "Contact"}
      >
        <header className="panel-top">
          <div className="seg small">
            {(["about", "contact"] as const).map((k) => (
              <button key={k} className={k === kind ? "on" : ""} onClick={() => onSwitch(k)}>
                {k === kind && <motion.span layoutId="panel-seg" className="seg-pill" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                <span>{k === "about" ? "About" : "Contact"}</span>
              </button>
            ))}
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close panel"><X size={18} /></button>
        </header>
        <motion.div key={kind} className="panel-body" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease }}>
          {kind === "about" ? <About /> : <Contact />}
        </motion.div>
      </motion.aside>
    </>
  );
}

function Avatar() {
  const [ok, setOk] = useState(true);
  return (
    <div className="avatar lg">
      {ok ? <img src={profile.avatar} alt={profile.name} onError={() => setOk(false)} /> : <span>{profile.name.replace(/[[\]]/g, "").split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>}
    </div>
  );
}

function About() {
  return (
    <>
      <div className="about-head">
        <Avatar />
        <div>
          <h2 className="display sm">{profile.name}</h2>
          <p className="lead">{profile.role} at {profile.company}</p>
          <p className="loc"><MapPin size={13} /> {profile.location}</p>
        </div>
      </div>
      {profile.bio.map((p, i) => <p key={i} className="body">{p}</p>)}
      <h3 className="panel-h">Stack</h3>
      <div className="skills">
        {profile.skills.map((s) => (
          <div key={s.group} className="skill-row">
            <span className="skill-group">{s.group}</span>
            <div className="chips">{s.items.map((i) => <span key={i}>{i}</span>)}</div>
          </div>
        ))}
      </div>
      <a className="btn-ghost wide" href={profile.resume} target="_blank" rel="noreferrer"><Download size={15} /> Download résumé</a>
    </>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); } catch { /* ignore */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  const links = Object.entries(profile.links).filter(([k]) => k !== "email") as [LinkKind, string][];

  return (
    <>
      <h2 className="display">Let’s talk.</h2>
      <p className="body">Whether it’s a product, a technical challenge, or a conversation about engineering — my inbox is open.</p>
      <div className="email-box">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <button className="icon-btn" onClick={copy} aria-label="Copy email">
          {copied ? <Check size={16} /> : <Copy size={16} />}
        </button>
      </div>
      <ul className="link-list">
        {links.map(([k, url], i) => (
          <motion.li key={k} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.05, duration: 0.5, ease }}>
            <a href={url} target="_blank" rel="noreferrer">
              <span className="ll-icon"><LinkIcon kind={k} /></span>
              <span className="ll-label">{LINK_LABEL[k]}</span>
              <ArrowUpRight size={16} className="ll-arrow" />
            </a>
          </motion.li>
        ))}
      </ul>
    </>
  );
}
