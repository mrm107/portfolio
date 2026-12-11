/** Windows XP sound effects (files in /public/xp/sounds). */
export type Sound =
  | "startup" | "logon" | "logoff" | "shutdown" | "balloon" | "click" | "minimize"
  | "restore" | "ding" | "error" | "recycle" | "notify" | "menu";

const cache = new Map<Sound, HTMLAudioElement>();
const KEY = "xp-muted";

export const isMuted = () => localStorage.getItem(KEY) === "1";
export const setMuted = (m: boolean) => localStorage.setItem(KEY, m ? "1" : "0");

export function play(name: Sound, volume = 0.6) {
  if (isMuted()) return;
  let a = cache.get(name);
  if (!a) { a = new Audio(`/xp/sounds/${name}.wav`); cache.set(name, a); }
  a.volume = volume;
  a.currentTime = 0;
  a.play().catch(() => { /* blocked until the first user interaction */ });
}
