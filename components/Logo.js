import Link from "next/link";

export function Logo({ compact = false }) {
  return (
    <Link className="brand" href="/" aria-label="Auralis Travel Studio home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 64 64" role="img">
          <path d="M13 38.5c10-17 25.5-23 39-20.5-9.6 5.6-17.5 14.4-23.1 28.5-2.7-6.2-7.7-9.3-15.9-8z" />
          <path d="M24 34.7c7.1-6.5 14.6-9.9 23.1-10.5-6.5 4.3-10.6 9.3-14.3 17.7-2-3.6-4.7-5.9-8.8-7.2z" />
        </svg>
      </span>
      {!compact && (
        <span className="brand-copy">
          <strong>Auralis</strong>
          <small>Travel Studio</small>
        </span>
      )}
    </Link>
  );
}
