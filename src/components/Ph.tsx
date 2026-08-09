import { isPlaceholder } from "../config/site";

/** Renders a value, or an unmissable yellow flag while it is still a
 *  placeholder. Replace the value in src/config/site.ts to clear it. */
export function Ph({ value }: { value: string }) {
  if (isPlaceholder(value)) return <span className="ph-badge">{value}</span>;
  return <>{value}</>;
}

/** Standalone yellow note for missing assets (images, photos). */
export function PhNote({ label, className = "" }: { label: string; className?: string }) {
  return (
    <span className={`ph-badge inline-block !whitespace-normal ${className}`} role="note">
      {label}
    </span>
  );
}
