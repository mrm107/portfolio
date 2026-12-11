import { useMemo, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Album } from "../data/types";
import { Photo } from "./Photo";

type Filter = "all" | "career" | "project";

interface Props {
  albums: Album[];
  filter: Filter;
  openId: string | null;
  onOpen: (id: string) => void;
  mobile: boolean;
}

const pad = (n: number) => String(n).padStart(2, "0");

/* ------------------------------------------------------------------ stack */

function AlbumStack({
  album, index, dim, hidden, onOpen, px, py, compact,
}: {
  album: Album; index: number; dim: boolean; hidden: boolean; onOpen: () => void;
  px?: MotionValue<number>; py?: MotionValue<number>; compact?: boolean;
}) {
  const depth = 8 + (index % 3) * 7;
  const zero = useMotionValue(0);
  const x = useTransform(px ?? zero, (v) => v * -depth);
  const y = useTransform(py ?? zero, (v) => v * -depth);
  const { r } = album.desk;
  const back = album.gallery.slice(0, 2);

  return (
    <motion.div className="stack-wrap" style={{ x, y }}>
      <motion.button
        className={`stack ${compact ? "stack-compact" : ""}`}
        onClick={onOpen}
        aria-label={`Open album: ${album.title}`}
        initial={{ opacity: 0, y: 30, scale: 0.92 }}
        animate={{ opacity: dim ? 0.16 : 1, y: 0, scale: dim ? 0.94 : 1, filter: dim ? "grayscale(1)" : "grayscale(0)" }}
        transition={{ delay: compact ? 0 : 0.15 + index * 0.06, type: "spring", stiffness: 180, damping: 22 }}
        whileHover="hover"
        whileFocus="hover"
        whileTap={{ scale: 0.97 }}
        tabIndex={dim ? -1 : 0}
      >
        <div className="stack-photos">
          {back.map((ph, i) => (
            <motion.div
              key={i}
              className="stack-back"
              style={{ zIndex: i }}
              initial={false}
              variants={{
                hover: { rotate: r + (i === 0 ? -11 : 9), x: i === 0 ? -26 : 24, y: -6 },
              }}
              animate={{ rotate: r + (i === 0 ? -4 : 3), x: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              <Photo photo={ph} tone={album.tone} />
            </motion.div>
          ))}
          <motion.div
            className="stack-front"
            variants={{ hover: { y: -8, rotate: 0 } }}
            initial={false}
            animate={{ y: 0, rotate: r }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            style={{ visibility: hidden ? "hidden" : "visible" }}
          >
            {!hidden && <Photo photo={album.cover} tone={album.tone} layoutId={`cover-${album.id}`} />}
            <span className="stack-count">{album.gallery.length + album.story.length + 1}</span>
          </motion.div>
        </div>
        <div className="stack-label">
          <span className="stack-index">
            {pad(index + 1)} <i style={{ background: album.tone }} /> {album.kind === "career" ? "Career" : "Project"}
          </span>
          <span className="stack-title">{album.title}</span>
          <span className="stack-sub">{album.period}</span>
        </div>
      </motion.button>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ thread */

function Thread({ albums }: { albums: Album[] }) {
  const order = ["beginning", "first-team", "core", "product", "cto"];
  const pts = order.map((id) => albums.find((a) => a.id === id)).filter(Boolean).map((a) => a!.desk);
  if (pts.length < 2) return null;
  // smooth curve through points (Catmull-Rom → Bézier)
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${p2.x} ${p2.y}`;
  }
  return (
    <svg className="thread" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
      <motion.path
        d={d}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2.2, delay: 0.6, ease: [0.65, 0, 0.35, 1] }}
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ desk */

export function Desk({ albums, filter, openId, onOpen, mobile }: Props) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 50, damping: 18 });
  const py = useSpring(my, { stiffness: 50, damping: 18 });

  if (mobile) return <MobileDeck albums={albums} filter={filter} openId={openId} onOpen={onOpen} />;

  return (
    <div
      className="desk"
      onPointerMove={(e) => {
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      <Thread albums={albums} />
      {albums.map((a, i) => (
        <div key={a.id} className="desk-slot" style={{ left: `${a.desk.x}%`, top: `${a.desk.y}%` }}>
          <AlbumStack
            album={a}
            index={i}
            dim={filter !== "all" && a.kind !== filter}
            hidden={openId === a.id}
            onOpen={() => onOpen(a.id)}
            px={px}
            py={py}
          />
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ mobile */

function MobileDeck({ albums, filter, openId, onOpen }: Omit<Props, "mobile">) {
  const list = useMemo(
    () => albums.map((a, i) => ({ a, i })).filter(({ a }) => filter === "all" || a.kind === filter),
    [albums, filter],
  );
  const [pos, setPos] = useState({ i: 0, dir: 0 });
  const idx = Math.min(pos.i, list.length - 1);
  const go = (d: number) => setPos(({ i }) => ({ i: (i + d + list.length) % list.length, dir: d }));
  const cur = list[idx];

  return (
    <div className="deck">
      <div className="deck-stage">
        <AnimatePresence mode="popLayout" custom={pos.dir} initial={false}>
          <motion.div
            key={cur.a.id}
            custom={pos.dir}
            className="deck-card"
            variants={{
              enter: (d: number) => ({ x: d >= 0 ? 260 : -260, opacity: 0, rotate: d >= 0 ? 8 : -8 }),
              center: { x: 0, opacity: 1, rotate: 0 },
              exit: (d: number) => ({ x: d >= 0 ? -260 : 260, opacity: 0, rotate: d >= 0 ? -8 : 8 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.5}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60 || info.velocity.x < -400) go(1);
              else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
            }}
          >
            <AlbumStack album={cur.a} index={cur.i} dim={false} hidden={openId === cur.a.id} onOpen={() => onOpen(cur.a.id)} compact />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="deck-nav">
        <button className="icon-btn" onClick={() => go(-1)} aria-label="Previous album"><ArrowLeft size={18} /></button>
        <div className="dots">
          {list.map(({ a }, j) => (
            <button key={a.id} className={j === idx ? "on" : ""} onClick={() => setPos({ i: j, dir: j > idx ? 1 : -1 })} aria-label={a.title} />
          ))}
        </div>
        <button className="icon-btn" onClick={() => go(1)} aria-label="Next album"><ArrowRight size={18} /></button>
      </div>
    </div>
  );
}
