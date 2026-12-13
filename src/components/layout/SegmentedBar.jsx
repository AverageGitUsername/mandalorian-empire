export default function SegmentedBar({
  value = 0,
  tone = 'bone',
  segments = 18,
  compact = false
}) {
  const count = Math.max(1, Number(segments) || 18);
  const clamped = Math.max(0, Math.min(100, Number(value) || 0));
  const litCount = Math.round((clamped / 100) * count);

  return (
    <div
      className={`seg-bar${compact ? ' is-compact' : ''} tone-${tone}`}
      style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      {Array.from({ length: count }, (_, idx) => (
        <span
          key={idx}
          className={`seg-cell${idx < litCount ? ' is-lit' : ''}`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
