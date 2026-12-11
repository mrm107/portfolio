export type LinkKind = "linkedin" | "github" | "x" | "telegram" | "instagram" | "email" | "website";

export type Links = Partial<Record<LinkKind, string>>;

export interface Person {
  name: string;
  username: string;
  role: string;
  /** Path inside /public, e.g. "/people/username.jpg". Initials are shown if missing. */
  avatar?: string;
  links: Links;
}

export interface Photo {
  /** Path inside /public, e.g. "/albums/product/cover.jpg". A placeholder is shown until the file exists. */
  src: string;
  caption?: string;
}

export interface Chapter {
  title: string;
  text: string;
  photo: Photo;
}

export interface Album {
  id: string;
  kind: "career" | "project";
  title: string;
  subtitle: string;
  period: string;
  role: string;
  /** Muted accent used for placeholders and details. */
  tone: string;
  cover: Photo;
  summary: string;
  tags: string[];
  highlights?: string[];
  story: Chapter[];
  gallery: Photo[];
  team: Person[];
  link?: { label: string; url: string };
  /** Position on the desk (desktop layout), in % of the canvas, plus rotation in degrees. */
  desk: { x: number; y: number; r: number };
}
