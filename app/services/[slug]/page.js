import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Banknote, CheckCircle2, Clock, MapPin } from "lucide-react";
import { ApplicationFlow } from "@/components/ApplicationFlow";
import { getCategory, getOffer, offers } from "@/lib/data";

export function generateStaticParams() {
  return offers.map((offer) => ({ slug: offer.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const offer = getOffer(slug);
  if (!offer) return {};
  return {
    title: offer.title,
    description: offer.short
  };
}

export default async function OfferDetailPage({ params }) {
  const { slug } = await params;
  const offer = getOffer(slug);
  if (!offer) notFound();
  const category = getCategory(offer.category);

  return (
    <>
      <section className="detail-hero page-top">
        <div className="detail-image">
          <Image src={offer.image} alt={`${offer.title} offer`} fill priority sizes="100vw" />
        </div>
        <div className="container detail-hero-grid">
          <div>
            <Link className="text-link back-link" href="/services"><ArrowLeft size={16} /> Back to offers</Link>
            <p className="eyebrow">{category?.title} / {offer.frTitle}</p>
            <h1>{offer.title}</h1>
            <p>{offer.overview}</p>
            <div className="hero-actions">
              <a className="btn primary" href="#apply">
                Start this request <ArrowRight size={17} />
              </a>
              <Link className="btn light" href="/contact">
                Contact on WhatsApp
              </Link>
            </div>
          </div>
          <aside className="detail-summary">
            <h2>Offer snapshot</h2>
            <p>{offer.short}</p>
            <div className="offer-meta stacked">
              <span><MapPin size={15} /> {offer.country}</span>
              <span><Banknote size={15} /> {offer.priceLabel}</span>
              <span><Clock size={15} /> {offer.timeline}</span>
            </div>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container detail-grid">
          <InfoBlock title="Requirements" items={offer.requirements} />
          <InfoBlock title="Documents needed" items={offer.documents} />
          <InfoBlock title="What is included" items={offer.included} />
          <div className="info-block process-block">
            <h2>Process steps</h2>
            {offer.steps.map((step, index) => (
              <article key={step}>
                <strong>{index + 1}</strong>
                <span>{step}</span>
              </article>
            ))}
          </div>
          <div className="info-block faq-block">
            <h2>Questions clients ask</h2>
            {offer.faqs.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft-band" id="apply">
        <div className="container section-head">
          <div>
            <p className="eyebrow">Application and payment workflow</p>
            <h2>Continue with {offer.title}</h2>
            <p>
              This section makes the frontend feel backend-ready: selected offer,
              documents, payment method, proof upload, review and success state.
            </p>
          </div>
        </div>
        <div className="container">
          <Suspense fallback={<div className="application-card">Loading workflow...</div>}>
            <ApplicationFlow offerSlug={offer.slug} />
          </Suspense>
        </div>
      </section>
    </>
  );
}

function InfoBlock({ title, items }) {
  return (
    <div className="info-block">
      <h2>{title}</h2>
      {items.map((item) => (
        <p key={item}><CheckCircle2 size={17} /> {item}</p>
      ))}
    </div>
  );
}
