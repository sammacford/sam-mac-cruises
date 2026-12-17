/**
 * Plainly-marked stand-in for photography.
 *
 * Chad creates all pictures for Sam's businesses, and real ship photography
 * is used wherever a real ship is shown. Until that art lands, every image
 * slot on this site is one of these labeled placeholders — the site never
 * ships stock filler or unlabeled stand-ins.
 */
export function PlaceholderImage({
  label,
  aspect = "16 / 9",
}: {
  /** What the final photograph will show, e.g. "Carnival Horizon at sea". */
  label: string;
  aspect?: string;
}) {
  return (
    <div
      className="image-placeholder"
      role="img"
      aria-label={`Photo placeholder: ${label}`}
      style={{ aspectRatio: aspect }}
    >
      <span>Photo placeholder — {label}</span>
      <small>Final photography to come</small>
    </div>
  );
}
