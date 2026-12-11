import type { Album } from "../data/types";
import { Photo } from "../components/Photo";

/** A small stacked-photo icon representing an album. */
export function AlbumIcon({ album, size = 64 }: { album: Album; size?: number }) {
  return (
    <span className="album-icon" style={{ width: size, height: size * 1.12, ["--tone" as string]: album.tone }}>
      <span className="ai-back ai-b2" />
      <span className="ai-back ai-b1" />
      <span className="ai-front">
        <Photo photo={album.cover} tone={album.tone} />
      </span>
    </span>
  );
}
