/**
 * Kar'ta Beskar (Mandalorian Iron Heart) — hexagonal diamond with vertical slit,
 * matching the chestplate centerpiece in Char.jpg.
 */
export default function KarTaBeskar({ size = 14, className = '' }) {
  const width = Math.round(size * 0.85);
  return (
    <svg
      className={`karta-beskar ${className}`.trim()}
      viewBox="0 0 20 24"
      width={width}
      height={size}
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10 1L18.5 7.5L15.5 19.5L10 23L4.5 19.5L1.5 7.5L10 1ZM8.6 6.2V17.8H11.4V6.2H8.6Z"
      />
    </svg>
  );
}
