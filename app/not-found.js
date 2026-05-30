import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section page-top compact-page">
      <div className="container narrow text-center">
        <p className="eyebrow">Page not found</p>
        <h1>This route is not available.</h1>
        <p className="muted">
          Return to the travel studio homepage and continue from a working page.
        </p>
        <Link className="btn primary" href="/">
          Back home
        </Link>
      </div>
    </section>
  );
}
