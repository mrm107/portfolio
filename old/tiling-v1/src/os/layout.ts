export interface Rect { x: number; y: number; w: number; h: number }

/**
 * Tiling layout: 1 → full, 2 → split, 3+ → main tile on the left, the rest stacked on the right.
 * Wide/short areas split horizontally; narrow areas split vertically.
 */
export function tile(n: number, W: number, H: number, gap = 10): Rect[] {
  if (n <= 0) return [];
  if (n === 1) return [{ x: 0, y: 0, w: W, h: H }];
  const vertical = W < 900;
  if (vertical) {
    const h = (H - gap * (n - 1)) / n;
    return Array.from({ length: n }, (_, i) => ({ x: 0, y: i * (h + gap), w: W, h }));
  }
  const mainW = n === 2 ? (W - gap) / 2 : Math.round((W - gap) * 0.56);
  const sideW = W - mainW - gap;
  const rest = n - 1;
  const sideH = (H - gap * (rest - 1)) / rest;
  return [
    { x: 0, y: 0, w: mainW, h: H },
    ...Array.from({ length: rest }, (_, i) => ({ x: mainW + gap, y: i * (sideH + gap), w: sideW, h: sideH })),
  ];
}
