import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Banknote, Clock, MapPin } from "lucide-react";
import { getCategory } from "@/lib/data";

export function ServiceCard({ service, featured = false }) {
  const category = getCategory(service.category);

  return (
    <article className={`service-card ${featured ? "featured" : ""}`}>
      <div className="service-media">
        <Image
          src={service.image}
          alt={`${service.title} offer`}
          width={640}
          height={475}
          sizes="(max-width: 980px) 100vw, 33vw"
        />
      </div>
      <div className="service-card-body">
        <div className="service-card-top">
          <span>{category?.title || "Travel offer"}</span>
          <MapPin size={16} />
        </div>
        <h2>{service.title}</h2>
        <p>{service.short}</p>
        <div className="offer-meta">
          <span><MapPin size={15} /> {service.country}</span>
          <span><Banknote size={15} /> {service.priceLabel}</span>
          <span><Clock size={15} /> {service.timeline}</span>
        </div>
        <div className="card-actions">
          <Link className="btn subtle" href={`/services/${service.slug}`}>
            View more details <ArrowRight size={16} />
          </Link>
          <Link className="text-link" href={`/services/${service.slug}#apply`}>
            Apply
          </Link>
        </div>
      </div>
    </article>
  );
}
