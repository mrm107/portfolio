import { FaGithub, FaInstagram, FaLinkedinIn, FaTelegram, FaXTwitter } from "react-icons/fa6";
import { Globe, Mail } from "lucide-react";
import type { LinkKind } from "../data/types";

export const LINK_LABEL: Record<LinkKind, string> = {
  linkedin: "LinkedIn",
  github: "GitHub",
  x: "X",
  telegram: "Telegram",
  instagram: "Instagram",
  email: "Email",
  website: "Website",
};

export function LinkIcon({ kind, size = 16 }: { kind: LinkKind; size?: number }) {
  switch (kind) {
    case "linkedin": return <FaLinkedinIn size={size} />;
    case "github": return <FaGithub size={size} />;
    case "x": return <FaXTwitter size={size} />;
    case "telegram": return <FaTelegram size={size} />;
    case "instagram": return <FaInstagram size={size} />;
    case "email": return <Mail size={size} strokeWidth={1.8} />;
    default: return <Globe size={size} strokeWidth={1.8} />;
  }
}
