// A decorative barcode drawn from text: guard bars at both ends and three
// bars per character, sized from its bits. It isn't scannable; it's a label.
export interface Bar {
  x: number;
  w: number;
}

export function barcode(text: string) {
  const bars: Bar[] = [
    { x: 0, w: 1 },
    { x: 2, w: 1 },
  ];
  let x = 5;
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    for (let b = 0; b < 3; b++) {
      const w = 1 + (((code >> (b * 2)) & 3) % 3);
      bars.push({ x, w });
      x += w + 1 + ((code >> (b + 4)) & 1);
    }
  }
  bars.push({ x: x + 1, w: 1 }, { x: x + 3, w: 1 });
  return { bars, width: x + 4 };
}
