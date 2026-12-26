type Tile = string | Tile[];
type Box = { name: string; x: number; y: number; width: number };

const GAP = 0.03;

/**
 * Places uncropped photos of mixed sizes so every edge lines up.
 * Lists alternate between rows and columns. Units are fractions of the total width.
 */
export function mosaic(layout: Tile[], ratio: (name: string) => number) {
  const boxes: Box[] = [];

  // Any tile's width is a * height + b, once its gaps are counted.
  const line = (tile: Tile, isRow: boolean): [number, number] => {
    if (typeof tile === "string") return [ratio(tile), 0];
    const parts = tile.map((t) => line(t, !isRow));
    const gaps = GAP * (tile.length - 1);
    if (isRow) return [sum(parts.map(([a]) => a)), sum(parts.map(([, b]) => b)) + gaps];
    const a = 1 / sum(parts.map(([a]) => 1 / a));
    return [a, a * (sum(parts.map(([a, b]) => b / a)) - gaps)];
  };

  const place = (tile: Tile, isRow: boolean, x: number, y: number, width: number): number => {
    const [a, b] = line(tile, isRow);
    const height = (width - b) / a;
    if (typeof tile === "string") {
      boxes.push({ name: tile, x, y, width });
    } else if (isRow) {
      for (const t of tile) {
        const [a, b] = line(t, false);
        place(t, false, x, y, a * height + b);
        x += a * height + b + GAP;
      }
    } else {
      for (const t of tile) y += place(t, true, x, y, width) + GAP;
    }
    return height;
  };

  const height = place(layout, false, 0, 0, 1);
  return { boxes, height };
}

const sum = (values: number[]) => values.reduce((total, n) => total + n, 0);
