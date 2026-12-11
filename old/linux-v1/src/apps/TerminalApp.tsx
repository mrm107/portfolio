import { useEffect, useRef, useState, type ReactNode } from "react";
import { albums } from "../data/albums";
import { people } from "../data/people";
import { profile } from "../data/profile";
import type { LinkKind } from "../data/types";
import { LINK_LABEL } from "../components/LinkIcon";
import { useOS, WORKSPACES, type AppId } from "../os/store";
import { HOME, complete, lookup, pretty, resolve, type Node } from "./vfs";

type Line = { id: number; node: ReactNode };
let seq = 0;

const LOGO = String.raw`  ┌──────────┐
  │          │
  │     ┌────┼─────┐
  │     │    │     │
  │     │    │     │
  └─────┼────┘     │
        │          │
        └──────────┘`;

export function Neofetch() {
  const skills = profile.skills.reduce((n, s) => n + s.items.length, 0);
  const rows: [string, string][] = [
    ["OS", `${profile.firstName}OS x86_64`],
    ["Host", profile.company],
    ["Kernel", "cto-[2025]-lts"],
    ["Uptime", "coding since [2020]"],
    ["Packages", `${skills} (skills), ${albums.length} (albums)`],
    ["Shell", "bash 5.2"],
    ["WM", "tiling, gaps on"],
    ["Role", profile.role],
    ["Location", profile.location],
  ];
  return (
    <div className="neofetch">
      <pre className="nf-logo">{LOGO}</pre>
      <div className="nf-info">
        <div><b className="t-acc">guest</b>@<b className="t-acc">portfolio</b></div>
        <div className="t-dim">─────────────────</div>
        {rows.map(([k, v]) => <div key={k}><b className="t-acc">{k}</b>: {v}</div>)}
        <div className="nf-colors">{Array.from({ length: 8 }, (_, i) => <i key={i} />)}</div>
      </div>
    </div>
  );
}

const linkRow = (k: LinkKind, url: string) => (
  <div key={k}><b className="t-key">{LINK_LABEL[k].padEnd(10)}</b> <a href={url} target="_blank" rel="noreferrer" className="t-link">{url.replace(/^mailto:/, "")}</a></div>
);

export function TerminalApp({ focused }: { focused: boolean }) {
  const { open, switchWs, close, setWallpaper, wallpaper } = useOS();
  const [cwd, setCwd] = useState(HOME);
  const [lines, setLines] = useState<Line[]>(() => [
    { id: seq++, node: <Prompt cwd={HOME} cmd="neofetch" /> },
    { id: seq++, node: <Neofetch /> },
    { id: seq++, node: <span className="t-dim">Type <b className="t-cmd">help</b> for commands — try <b className="t-cmd">ls albums/career</b> or <b className="t-cmd">open product</b>.</span> },
  ]);
  const [value, setValue] = useState("");
  const [hist, setHist] = useState<string[]>([]);
  const [hi, setHi] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => { if (focused) input.current?.focus({ preventScroll: true }); }, [focused]);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [lines]);

  const print = (...nodes: ReactNode[]) => setLines((l) => [...l, ...nodes.map((node) => ({ id: seq++, node }))]);
  const err = (msg: string) => print(<span className="t-err">{msg}</span>);

  const listDir = (node: Node & { kind: "dir" }, long: boolean) => {
    const entries = Object.entries(node.children);
    if (!long) {
      return print(
        <div className="t-ls">{entries.map(([n, c]) => <span key={n} className={c.kind === "dir" ? "t-dir" : n.endsWith(".album") ? "t-album" : ""}>{n}{c.kind === "dir" ? "/" : ""}</span>)}</div>,
      );
    }
    print(
      <div>
        <div className="t-dim">total {entries.length}</div>
        {entries.map(([n, c]) => (
          <div key={n}>
            <span className="t-dim">{c.kind === "dir" ? "drwxr-xr-x" : "-r--r--r--"}  guest guest  </span>
            <span className={c.kind === "dir" ? "t-dir" : n.endsWith(".album") ? "t-album" : ""}>{n}</span>
          </div>
        ))}
      </div>,
    );
  };

  const catFile = (node: Node & { kind: "file" }) => {
    switch (node.type) {
      case "readme":
        return print(<div>
          <b className="t-acc"># {profile.name}</b>{"\n"}{profile.intro}{"\n\n"}
          <span className="t-dim">Workspaces:</span> {WORKSPACES.map((w) => `${w.n}:${w.name}`).join("  ")}{"\n"}
          <span className="t-dim">Switch with Alt+1…5 or click the bar. Open the launcher with Alt+D.</span>
        </div>);
      case "about":
        return print(<div><b className="t-acc"># About</b>{"\n"}{profile.bio.join("\n\n")}</div>);
      case "contact":
        return print(<div>
          <b className="t-acc"># Contact</b>
          {linkRow("email", `mailto:${profile.email}`)}
          {(Object.entries(profile.links) as [LinkKind, string][]).filter(([k]) => k !== "email").map(([k, u]) => linkRow(k, u))}
        </div>);
      case "skills":
        return print(<pre className="t-json">{"{\n"}{profile.skills.map((s, i) => (
          <span key={s.group}>  <span className="t-key">"{s.group}"</span>: [{s.items.map((x, j) => <span key={x}><span className="t-str">"{x}"</span>{j < s.items.length - 1 ? ", " : ""}</span>)}]{i < profile.skills.length - 1 ? "," : ""}{"\n"}</span>
        ))}{"}"}</pre>);
      case "album": {
        const a = albums.find((x) => x.id === node.ref)!;
        return print(<div>
          <b className="t-acc">{a.title}</b> <span className="t-dim">— {a.subtitle}</span>{"\n"}
          <span className="t-key">period</span> {a.period}   <span className="t-key">role</span> {a.role}{"\n"}
          {a.summary}{"\n"}
          <span className="t-dim">{a.story.length} chapters · {a.gallery.length} photos · {a.team.length} people — run </span><b className="t-cmd">open {a.id}</b>
        </div>);
      }
      case "person": {
        const p = people.find((x) => x.username === node.ref)!;
        return print(<div>
          <b className="t-acc">{p.name}</b> <span className="t-dim">@{p.username}</span>{"\n"}
          <span className="t-key">role</span> {p.roles.join(", ")}{"\n"}
          <span className="t-key">albums</span> {p.albums.map((a) => a.id).join(", ")}
          {(Object.entries(p.links) as [LinkKind, string][]).map(([k, u]) => linkRow(k, u))}
        </div>);
      }
    }
  };

  /** open <album-id | app | path | @user> */
  const openTarget = (t: string) => {
    if (albums.some((a) => a.id === t)) return open("album", t);
    if (t.startsWith("@") && people.some((p) => p.username === t.slice(1))) return open("people", t.slice(1));
    const apps: AppId[] = ["people", "contact", "about", "settings", "welcome"];
    if ((apps as string[]).includes(t)) return open(t as AppId);
    const node = lookup(resolve(cwd, t));
    if (node?.kind === "file") {
      if (node.type === "album") return open("album", node.ref);
      if (node.type === "person") return open("people", node.ref);
      if (node.type === "contact") return open("contact");
      if (node.type === "about" || node.type === "skills") return open("about");
    }
    if (node?.kind === "dir") {
      const abs = resolve(cwd, t);
      if (abs.endsWith("/career")) return open("files", "career");
      if (abs.endsWith("/projects")) return open("files", "project");
      if (abs.endsWith("/people")) return open("people");
    }
    err(`xdg-open: ${t}: no application knows how to open this`);
  };

  const cmds: Record<string, { desc: string; run: (a: string[]) => void }> = {
    help: { desc: "show this help", run: () => print(<div className="t-table">{Object.entries(cmds).map(([k, c]) => <div key={k}><b className="t-cmd">{k}</b><span className="t-dim">{c.desc}</span></div>)}</div>) },
    ls: {
      desc: "list directory  (ls -l for details)",
      run: (a) => {
        const long = a.includes("-l") || a.includes("-la") || a.includes("-al");
        const target = a.find((x) => !x.startsWith("-"));
        const node = lookup(resolve(cwd, target ?? "."));
        if (!node) return err(`ls: cannot access '${target}': No such file or directory`);
        if (node.kind === "file") return print(<span>{target}</span>);
        listDir(node, long);
      },
    },
    cd: {
      desc: "change directory",
      run: ([t]) => {
        const abs = resolve(cwd, t ?? "~");
        const node = lookup(abs);
        if (!node) return err(`cd: ${t}: No such file or directory`);
        if (node.kind !== "dir") return err(`cd: ${t}: Not a directory`);
        setCwd(abs);
      },
    },
    pwd: { desc: "print working directory", run: () => print(<span>{cwd}</span>) },
    cat: {
      desc: "print a file",
      run: ([t]) => {
        if (!t) return err("cat: missing operand");
        const node = lookup(resolve(cwd, t));
        if (!node) return err(`cat: ${t}: No such file or directory`);
        if (node.kind === "dir") return err(`cat: ${t}: Is a directory`);
        catFile(node);
      },
    },
    open: { desc: "open an album, person, app or file in a window", run: ([t]) => (t ? openTarget(t) : err("usage: open <album-id | @user | path | contact>")) },
    tree: {
      desc: "show the file tree",
      run: () => {
        const out: ReactNode[] = [];
        const walk = (n: Node, prefix: string) => {
          if (n.kind !== "dir") return;
          const e = Object.entries(n.children);
          e.forEach(([name, c], i) => {
            const last = i === e.length - 1;
            out.push(<div key={prefix + name}><span className="t-dim">{prefix}{last ? "└── " : "├── "}</span><span className={c.kind === "dir" ? "t-dir" : ""}>{name}</span></div>);
            walk(c, prefix + (last ? "    " : "│   "));
          });
        };
        walk(lookup(cwd)!, "");
        print(<div><span className="t-dir">{pretty(cwd)}</span>{out}</div>);
      },
    },
    neofetch: { desc: "system info", run: () => print(<Neofetch />) },
    whoami: { desc: "who am i", run: () => print(<span>guest <span className="t-dim">— but this machine belongs to {profile.name}</span></span>) },
    uname: { desc: "kernel info", run: () => print(<span>{profile.firstName}OS portfolio cto-[2025]-lts #1 SMP x86_64 GNU/Linux</span>) },
    ws: { desc: "switch workspace (ws 1-5)", run: ([n]) => (Number(n) >= 1 && Number(n) <= 5 ? switchWs(Number(n)) : err("usage: ws <1-5>")) },
    wallpaper: {
      desc: "cycle wallpaper",
      run: () => {
        const all = ["night", "grid", "dusk"] as const;
        const n = all[(all.indexOf(wallpaper) + 1) % all.length];
        setWallpaper(n);
        print(<span className="t-dim">wallpaper set to {n}</span>);
      },
    },
    history: { desc: "command history", run: () => print(<div>{hist.map((h, i) => <div key={i}><span className="t-dim">{String(i + 1).padStart(4)}  </span>{h}</div>)}</div>) },
    echo: { desc: "print text", run: (a) => print(<span>{a.join(" ")}</span>) },
    date: { desc: "current date", run: () => print(<span>{new Date().toString()}</span>) },
    clear: { desc: "clear the screen", run: () => setLines([]) },
    exit: { desc: "close the terminal", run: () => close("terminal") },
  };

  const run = (raw: string) => {
    const line = raw.trim();
    print(<Prompt cwd={cwd} cmd={line} />);
    if (!line) return;
    const nh = [...hist, line];
    setHist(nh);
    setHi(nh.length);
    const [c, ...args] = line.split(/\s+/);
    if (c === "sudo") return err(`[sudo] password for guest: \nguest is not in the sudoers file. This incident will be reported. — try 'open contact' instead`);
    if (c === "rm") return err("rm: cannot remove: Read-only file system (my history stays as it is)");
    if (c === "xdg-open") return cmds.open.run(args);
    const cmd = cmds[c];
    if (cmd) cmd.run(args);
    else err(`bash: ${c}: command not found`);
  };

  const tab = () => {
    const parts = value.split(" ");
    if (parts.length === 1) {
      const m = Object.keys(cmds).filter((c) => c.startsWith(parts[0]));
      if (m.length === 1) setValue(m[0] + " ");
      else if (m.length > 1) print(<Prompt cwd={cwd} cmd={value} />, <div className="t-ls">{m.map((x) => <span key={x}>{x}</span>)}</div>);
      return;
    }
    const last = parts[parts.length - 1];
    const pool = parts[0] === "open" ? [...complete(cwd, last), ...albums.map((a) => a.id).filter((id) => id.startsWith(last))] : complete(cwd, last);
    if (pool.length === 1) setValue([...parts.slice(0, -1), pool[0]].join(" ") + (pool[0].endsWith("/") ? "" : " "));
    else if (pool.length > 1) print(<Prompt cwd={cwd} cmd={value} />, <div className="t-ls">{pool.map((x) => <span key={x}>{x}</span>)}</div>);
  };

  return (
    <div className="term" onMouseUp={() => !getSelection()?.toString() && input.current?.focus({ preventScroll: true })} data-scroll>
      {lines.map((l) => <div key={l.id} className="t-line">{l.node}</div>)}
      <div className="t-input">
        <PromptLabel cwd={cwd} />
        <input
          ref={input}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          aria-label="Terminal input"
          onKeyDown={(e) => {
            if (e.key === "Enter") { run(value); setValue(""); }
            else if (e.key === "ArrowUp") { e.preventDefault(); const i = Math.max(0, hi - 1); setHi(i); setValue(hist[i] ?? ""); }
            else if (e.key === "ArrowDown") { e.preventDefault(); const i = Math.min(hist.length, hi + 1); setHi(i); setValue(hist[i] ?? ""); }
            else if (e.key === "Tab") { e.preventDefault(); tab(); }
            else if (e.key === "l" && e.ctrlKey) { e.preventDefault(); setLines([]); }
            else if (e.key === "c" && e.ctrlKey && !getSelection()?.toString()) { print(<Prompt cwd={cwd} cmd={value + "^C"} />); setValue(""); }
          }}
        />
      </div>
      <div ref={end} />
    </div>
  );
}

function PromptLabel({ cwd }: { cwd: string }) {
  return <span className="t-prompt"><b className="t-acc">guest@portfolio</b>:<b className="t-dir">{pretty(cwd)}</b>$</span>;
}
function Prompt({ cwd, cmd }: { cwd: string; cmd: string }) {
  return <span><PromptLabel cwd={cwd} /> {cmd}</span>;
}
