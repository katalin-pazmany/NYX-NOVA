// One-off: cut the "NYX NOVA" eclipse artwork out of its square canvas.
//
// First attempt used a luminance-based cutout (alpha = max(r,g,b)), but the
// inner black disc behind the wordmark and the outer black square corners
// are the same color — impossible to tell apart by brightness. That faded
// the disc along with the background, which isn't what was wanted: the
// disc and the glow "shades" around it should stay exactly as designed,
// fully opaque; only the flat black square outside the eclipse should go
// transparent.
//
// The artwork's radial glow is inscribed in the square (it fades to ~black
// right at each edge's midpoint; the corners beyond that circle are already
// solid black with no gradient reaching them) — so a plain circular mask,
// keeping the source pixels untouched inside and dropping everything
// outside, does exactly that with no visible seam.
import sharp from "sharp";

const SRC = "NYX NOVA logo.png";
const OUT = "public/nyx-nova-mark-glow.png";
const SIZE = 1400; // decorative footer asset — full 2000px isn't needed

const circleMask = Buffer.from(
  `<svg width="${SIZE}" height="${SIZE}">
     <circle cx="${SIZE / 2}" cy="${SIZE / 2}" r="${SIZE / 2 - 2}" fill="#fff"/>
   </svg>`
);

await sharp(SRC)
  .resize(SIZE, SIZE, { fit: "cover" })
  .ensureAlpha()
  .composite([{ input: circleMask, blend: "dest-in" }])
  .png({ compressionLevel: 9 })
  .toFile(OUT);

console.log(`Wrote ${OUT} (${SIZE}x${SIZE})`);
