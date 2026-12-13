/**
 * Canonical Mando'a vector alphabet traced from _refs/Alphabet.png (16x24 grid per glyph).
 */
const MANDOA_PATHS = {
  A: 'M4 2L5 17L2 14L2 4ZM10 2L13 2L13 22L9 22L9 8Z',
  B: 'M4 2L12 2L12 4L9 4L9 10L13 10L13 13L9 13L9 22L2 15L6 15L6 4L4 4Z',
  C: 'M8 2L14 2L14 4L11 4L11 6L14 6L14 8L10 8L5 17L5 20L13 20L13 22L2 22L2 16L9 5L9 4L8 4Z',
  D: 'M2 2L6 2L6 19L9 19L9 2L13 2L13 19L15 19L15 22L2 22L2 19L3 19Z',
  E: 'M4 2L12 2L12 4L10 4L10 13L8 22L6 13L6 4L4 4Z',
  F: 'M4 2L13 2L13 6L10 6L10 4L8 4L8 13L6 22L4 13Z',
  G: 'M6 2L9 2L9 10L14 19L14 22L5 22L5 19L11 19L7 11L7 4L6 4ZM2 18L4 16L4 18ZM5 18L7 16L7 18Z',
  H: 'M2 2L5 5L2 5ZM7 2L10 5L7 5ZM12 2L15 5L12 5ZM2 7L14 7L14 22L10 22L10 12L6 12L6 19L3 19L3 17L4 17L4 10L2 10Z',
  I: 'M9 2L13 2L13 22L10 22L10 16L3 21L2 19L10 13L10 4L9 4Z',
  J: 'M3 2L13 2L13 4L11 4L11 22L6 16L6 4L3 4Z',
  K: 'M9 2L13 2L13 22L9 22L9 14L3 14L3 11L8 11L3 6L5 4L9 8L9 4ZM3 17L9 17L9 19L3 19Z',
  L: 'M5 2L13 2L14 4L9 7L9 22L5 22L5 17L3 17L3 15L5 15L5 13L3 13L3 11L5 11L5 9L3 9L3 7L5 7Z',
  M: 'M4 2L14 2L14 5L8 15L8 22L5 22L5 14L10 5L4 5Z',
  N: 'M8 2L14 2L14 4L11 4L11 22L8 22ZM3 11L6 8L6 13Z',
  O: 'M3 2L6 2L6 12L10 12L10 2L14 2L14 22L10 22L10 15L3 15Z',
  P: 'M6 2L12 2L12 22L4 14L8 14L8 4L6 4Z',
  Q: 'M8 2L13 2L13 22L9 22L9 14L4 14L4 11L9 11L9 9L4 9L4 6L9 6L9 4L8 4Z',
  R: 'M5 2L11 2L11 4L9 4L9 10L14 10L14 12L9 12L9 15L14 15L14 17L9 17L9 22L5 22L5 17L3 15L3 10L5 9Z',
  S: 'M7 2L10 2L10 7L14 4L15 6L10 10L10 22L7 22L7 12L2 15L1 13L7 9Z',
  T: 'M10 2L14 2L14 4L6 19L14 19L14 22L2 22L2 18L10 4Z',
  U: 'M4 2L8 2L8 11L13 11L13 14L8 14L8 19L14 19L14 22L4 22Z',
  V: 'M3 2L12 2L14 9L12 16L14 22L3 22L3 20L8 16L10 9L7 4L3 4Z',
  W: 'M3 2L7 2L7 7L14 18L14 22L4 22L4 19L10 19L4 9Z',
  X: 'M4 2L12 2L12 4L10 4L10 20L12 20L12 22L4 22L4 20L6 20L6 4L4 4Z',
  Y: 'M3 2L8 2L8 10L14 10L14 13L8 13L8 20L4 22L4 4L3 4Z',
  Z: 'M10 2L10 11L14 11L6 22L6 13L2 13Z'
};

export default function MandoaGlyphs({
  text = 'VEKSIS',
  height = 14,
  className = '',
  ariaHidden = true
}) {
  const letters = text
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .split('');

  if (letters.length === 0) return null;

  const stride = 18;
  const totalWidth = letters.length * stride - 2;
  const computedWidth = Math.round((totalWidth / 24) * height);

  return (
    <svg
      className={`mandoa-glyphs ${className}`.trim()}
      viewBox={`0 0 ${totalWidth} 24`}
      width={computedWidth}
      height={height}
      fill="currentColor"
      aria-hidden={ariaHidden}
      role={ariaHidden ? undefined : 'img'}
      aria-label={ariaHidden ? undefined : `Mando'a: ${text}`}
    >
      {letters.map((ch, idx) => {
        const d = MANDOA_PATHS[ch];
        if (!d) return null;
        return <path key={`${ch}-${idx}`} d={d} transform={`translate(${idx * stride} 0)`} />;
      })}
    </svg>
  );
}
