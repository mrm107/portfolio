import { useEffect, useRef, useState, type ReactNode } from "react";
import { albums } from "../data/albums";
import { people } from "../data/people";
import { profile } from "../data/profile";
import { useOS, type AppId } from "../os/store";

type Line = { id: number; node: ReactNode };
let seq = 0;

const APP_NAMES: AppId[] = ["files", "people", "contact", "about", "settings"];

export function TerminalApp({ focused }: { focused: boolean }) {
  const { open, setWallpaper, wallpaper, closeAll } = useOS();
  const [lines, setLines] = useState<Line[]>(() => [
    { id: seq++, node: <span><b className="t-hl">{profile.name}</b> shell — type <b className="t-cmd">help</b> to get started.</span> },
  ]);
  const [value, setValue] = useState("");
  const [hist, setHist] = useState<string[]>([]);
  const [hi, setHi] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => { if (focused) input.current?.focus(); }, [focused]);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [lines]);

  const print = (...nodes: ReactNode[]) => setLines((l) => [...l, ...nodes.map((node) => ({ id: seq++, node }))]);

  const cmds: Record<string, { desc: string; run: (args: string[]) => void }> = {
    help: {
      desc: "list commands",
      run: () => print(
        <div className="t-table">
          {Object.entries(cmds).map(([k, c]) => <div key={k}><b className="t-cmd">{k}</b><span>{c.desc}</span></div>)}
        </div>,
      ),
    },
    whoami: { desc: "who is this", run: () => print(<span><b className="t-hl">{profile.name}</b> — {profile.role} at {profile.company}</span>) },
    albums: {
      desc: "list all albums",
      run: () => print(
        <div className="t-table">
          {albums.map((a) => <div key={a.id}><b className="t-cmd">{a.id}</b><span>{a.title} <i className="t-dim">{a.period}</i></span></div>)}
        </div>,
        <span className="t-dim">open one with: open &lt;album-id&gt;</span>,
      ),
    },
    people: {
      desc: "list the people in my albums",
      run: () => print(
        <div className="t-table">
          {people.map((p) => <div key={p.username}><b className="t-cmd">@{p.username}</b><span>{p.name} <i className="t-dim">{p.roles.join(", ")}</i></span></div>)}
        </div>,
      ),
    },
    open: {
      desc: "open an album or app",
      run: ([t]) => {
        if (!t) return print(<span className="t-err">usage: open &lt;album-id | {APP_NAMES.join(" | ")}&gt;</span>);
        if (albums.some((a) => a.id === t)) { open("album", t); return print(<span className="t-dim">opening album {t}…</span>); }
        if ((APP_NAMES as string[]).includes(t)) { open(t as AppId); return print(<span className="t-dim">opening {t}…</span>); }
        if (t.startsWith("@") && people.some((p) => p.username === t.slice(1))) { open("people", t.slice(1)); return; }
        print(<span className="t-err">open: nothing called “{t}”. Try ‘albums’.</span>);
      },
    },
    skills: {
      desc: "tech stack",
      run: () => print(
        <div className="t-table">
          {profile.skills.map((s) => <div key={s.group}><b className="t-cmd">{s.group}</b><span>{s.items.join(" · ")}</span></div>)}
        </div>,
      ),
    },
    contact: { desc: "how to reach me", run: () => { print(<span>{profile.email}</span>); open("contact"); } },
    wallpaper: {
      desc: "cycle wallpaper",
      run: () => {
        const ws = ["graphite", "dots", "horizon"] as const;
        const n = ws[(ws.indexOf(wallpaper) + 1) % ws.length];
        setWallpaper(n);
        print(<span className="t-dim">wallpaper → {n}</span>);
      },
    },
    clear: { desc: "clear the screen", run: () => setLines([]) },
    reset: { desc: "close every window", run: () => closeAll() },
  };

  const run = (raw: string) => {
    const line = raw.trim();
    print(<span><span className="t-prompt">guest ~</span> {line}</span>);
    if (!line) return;
    setHist((h) => [...h, line]);
    setHi(hist.length + 1);
    const [c, ...args] = line.split(/\s+/);
    const cmd = cmds[c.toLowerCase()];
    if (cmd) cmd.run(args);
    else if (c === "sudo") print(<span className="t-err">permission denied — but you can still <b className="t-cmd">contact</b> me.</span>);
    else print(<span className="t-err">command not found: {c}</span>);
  };

  return (
    <div className="term" onClick={() => !getSelection()?.toString() && input.current?.focus()} data-scroll>
      {lines.map((l) => <div key={l.id} className="t-line">{l.node}</div>)}
      <div className="t-input">
        <span className="t-prompt">guest ~</span>
        <input
          ref={input}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          spellCheck={false}
          autoComplete="off"
          aria-label="Terminal input"
          onKeyDown={(e) => {
            if (e.key === "Enter") { run(value); setValue(""); }
            else if (e.key === "ArrowUp") { e.preventDefault(); const i = Math.max(0, hi - 1); setHi(i); setValue(hist[i] ?? ""); }
            else if (e.key === "ArrowDown") { e.preventDefault(); const i = Math.min(hist.length, hi + 1); setHi(i); setValue(hist[i] ?? ""); }
            else if (e.key === "Tab") {
              e.preventDefault();
              const pool = [...Object.keys(cmds), ...albums.map((a) => `open ${a.id}`)];
              const m = pool.filter((c) => c.startsWith(value));
              if (m.length === 1) setValue(m[0] + " ");
              else if (m.length > 1) print(<span className="t-dim">{m.join("   ")}</span>);
            }
          }}
        />
      </div>
      <div ref={end} />
    </div>
  );
}
