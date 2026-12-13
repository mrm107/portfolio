import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, RotateCw } from "lucide-react";

/** Sites that refuse to be shown inside an <iframe> (X-Frame-Options / CSP frame-ancestors). */
const NO_EMBED = ["linkedin.com", "github.com", "x.com", "twitter.com", "instagram.com", "facebook.com", "google.com", "t.me", "telegram.org", "medium.com", "youtube.com", "stackoverflow.com"];
const blocked = (url: string) => {
  try {
    const h = new URL(url, location.href).hostname.replace(/^www\./, "");
    return NO_EMBED.some((d) => h === d || h.endsWith("." + d));
  } catch { return false; }
};
const normalize = (s: string) => {
  const t = s.trim();
  if (!t) return t;
  if (/^(https?:|\/|\.)/i.test(t)) return t;
  return "https://" + t;
};

export function BrowserApp({ url }: { url?: string }) {
  const [hist, setHist] = useState<string[]>(url ? [url] : []);
  const [idx, setIdx] = useState(url ? 0 : -1);
  const [input, setInput] = useState(url ?? "");
  const [reload, setReload] = useState(0);
  const first = useRef(true);
  const cur = hist[idx];

  // a new link was opened into this (already open) browser window
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (url) go(url);
  }, [url]); // eslint-disable-line react-hooks/exhaustive-deps

  function go(u: string) {
    const n = normalize(u);
    if (!n) return;
    setHist((h) => [...h.slice(0, idx + 1), n]);
    setIdx((i) => i + 1);
    setInput(n);
  }
  const step = (d: number) => { const i = idx + d; setIdx(i); setInput(hist[i]); };
  const external = () => cur && window.open(cur, "_blank", "noopener");

  return (
    <div className="browser">
      <form className="br-bar" onSubmit={(e) => { e.preventDefault(); go(input); }}>
        <button type="button" disabled={idx <= 0} onClick={() => step(-1)} title="Back"><ArrowLeft size={15} /></button>
        <button type="button" disabled={idx >= hist.length - 1} onClick={() => step(1)} title="Forward"><ArrowRight size={15} /></button>
        <button type="button" disabled={!cur} onClick={() => setReload((r) => r + 1)} title="Refresh"><RotateCw size={14} /></button>
        <input value={input} onChange={(e) => setInput(e.target.value)} onFocus={(e) => e.currentTarget.select()} placeholder="Type an address…" aria-label="Address" />
        <button type="submit">Go</button>
        <button type="button" disabled={!cur} onClick={external} title="Open in your own browser"><ExternalLink size={14} /></button>
      </form>
      <div className="br-view">
        {!cur ? (
          <div className="br-msg"><b>Blank page</b><p>Type an address above, or click any link in the portfolio.</p></div>
        ) : blocked(cur) ? (
          <div className="br-msg">
            <b>This site can’t be shown in here</b>
            <p><code>{new URL(cur, location.href).hostname}</code> doesn’t allow being embedded in other pages.</p>
            <button className="btn-primary" onClick={external}><ExternalLink size={14} /> Open in your browser</button>
          </div>
        ) : (
          <iframe key={`${cur}#${reload}`} src={cur} title={cur} referrerPolicy="no-referrer"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads" />
        )}
      </div>
    </div>
  );
}
