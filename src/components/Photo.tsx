import { useState } from "react";
import { motion } from "motion/react";
import { ImageIcon } from "lucide-react";
import type { Photo as PhotoT } from "../data/types";

interface Props {
  photo: PhotoT;
  tone: string;
  className?: string;
  layoutId?: string;
  /** Show the expected file path in the placeholder (helps when adding pictures). */
  hint?: boolean;
  fit?: "cover" | "contain";
  style?: React.ComponentProps<typeof motion.div>["style"];
}

export function Photo({ photo, tone, className = "", layoutId, hint, fit = "cover", style }: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <motion.div
      layoutId={layoutId}
      className={`photo ${className}`}
      style={{ ...style, ["--tone" as string]: tone }}
      transition={{ type: "spring", stiffness: 260, damping: 32 }}
    >
      {!failed ? (
        <img
          src={photo.src}
          alt={photo.caption ?? ""}
          loading="lazy"
          draggable={false}
          style={{ objectFit: fit }}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="photo-ph" aria-label="Photo placeholder">
          <ImageIcon size={22} strokeWidth={1.4} />
          {hint && <span className="photo-ph-path">{photo.src}</span>}
        </div>
      )}
    </motion.div>
  );
}
