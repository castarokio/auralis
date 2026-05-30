import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Plane, ShieldCheck } from "lucide-react";
import { Finder } from "@/components/Finder";
import { ServiceCard } from "@/components/ServiceCard";
import { offers } from "@/lib/data";

export default function HomePage() {
  const focusOffers = offers.filter((offer) =>
    ["study-in-france", "study-in-turkey", "turkey-tourism-trip", "dubai-tourism-trip"].includes(offer.slug)
  );

  return (
    <>
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy reveal">
            <p className="eyebrow">Travel agency demo / Agence de voyage</p>
            <h1>Study abroad and travel planning from Algiers, handled with clarity.</h1>
            <p>
              Auralis Travel Studio helps clients compare destinations, prepare
              documents, and move from interest to a real application or booking
              without vague promises.
            </p>
            <div className="hero-actions">
              <Link className="btn primary" href="/program-finder">
                Find your offer <ArrowRight size={17} />
              </Link>
              <Link className="btn light" href="/services">
                Browse offers
              </Link>
            </div>
          </div>
          <div className="hero-panel reveal delay-1">
            <div className="route-card">
              <span className="route-code">ALG</span>
              <div />
              <span className="route-code">WORLD</span>
            </div>
            <h2>Categories lead to exact offers</h2>
            <div className="hero-mini-list">
              <span><Compass size={18} /> Study Abroad / Etudes</span>
              <span><Plane size={18} /> Tourism Trips / Voyages</span>
            </div>
            <p>
              The website keeps every visitor close to a practical next step:
              apply, book, ask on WhatsApp, or request a consultation.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container section-head">
          <div>
            <p className="eyebrow">Featured offers</p>
          <h2>Offer cards that feel ready for a booking system</h2>
          </div>
          <Link className="text-link" href="/services">View all offers</Link>
        </div>
        <div className="container service-grid two">
          {focusOffers.map((offer) => (
            <ServiceCard key={offer.slug} service={offer} featured />
          ))}
        </div>
      </section>

      <section className="section soft-band">
        <div className="container split">
          <div>
            <p className="eyebrow">Why this converts</p>
            <h2>Less confusion before contact, more qualified WhatsApp messages.</h2>
            <p>
              The visitor sees the service structure before submitting anything:
              requirements, documents, payment proof, and the expected follow-up.
              That makes the contact more serious and easier for an agency to handle.
            </p>
            <div className="check-list">
              <span><CheckCircle2 size={18} /> No fake numbers or invented partnerships</span>
              <span><CheckCircle2 size={18} /> Category-to-offer logic like a backend catalog</span>
              <span><CheckCircle2 size={18} /> Offer-specific request and payment workflow</span>
            </div>
          </div>
          <div className="process-stack">
            {["Choose service", "Prepare documents", "Upload proof", "Agency follows up"].map((item, index) => (
              <article key={item}>
                <strong>0{index + 1}</strong>
                <span>{item}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Finder embedded />
        </div>
      </section>

      <section className="section final-cta">
        <div className="container final-cta-inner">
          <ShieldCheck size={36} />
          <h2>Ready to turn interest into a request?</h2>
          <p>
            The demo feels like a full catalog and booking system: offer pages,
            application steps, document uploads, payment proof UI and WhatsApp contact.
          </p>
          <Link className="btn primary" href="/program-finder">Choose an offer</Link>
        </div>
      </section>
    </>
  );
}
