import { ServiceCard } from "@/components/ServiceCard";
import { categories, getOffersByCategory, offers } from "@/lib/data";

export const metadata = {
  title: "Services",
  description: "Travel agency categories and offer-level pages for study abroad, tourism, visa, flights, hotels, Hajj and Omra."
};

export default function ServicesPage() {
  return (
    <section className="section page-top">
      <div className="container section-head">
        <div>
          <p className="eyebrow">Services / Prestations</p>
          <h1>Choose a category, then open the exact offer</h1>
          <p>
            This structure is closer to a real travel agency system: categories
            contain offer pages, and every offer has its own workflow.
          </p>
        </div>
      </div>

      <div className="container category-strip">
        {categories.map((category) => (
          <a key={category.slug} href={`#${category.slug}`}>
            <strong>{category.title}</strong>
            <span>{getOffersByCategory(category.slug).length} offers</span>
          </a>
        ))}
      </div>

      {categories.map((category) => {
        const categoryOffers = offers.filter((offer) => offer.category === category.slug);
        if (categoryOffers.length === 0) return null;
        return (
          <section className="offer-section" id={category.slug} key={category.slug}>
            <div className="container section-head compact">
              <div>
                <p className="eyebrow">{category.frTitle}</p>
                <h2>{category.title}</h2>
                <p>{category.description}</p>
              </div>
            </div>
            <div className="container service-grid">
              {categoryOffers.map((offer) => (
                <ServiceCard key={offer.slug} service={offer} />
              ))}
            </div>
          </section>
        );
      })}
    </section>
  );
}
