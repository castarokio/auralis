import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { categories, contact } from "@/lib/data";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p>
            A bilingual travel and study-abroad agency demo built for serious
            client presentations in Algeria.
          </p>
        </div>
        <div>
          <h2>Services</h2>
          {categories.slice(0, 5).map((service) => (
            <Link key={service.slug} href={`/services#${service.slug}`}>
              {service.title}
            </Link>
          ))}
        </div>
        <div>
          <h2>Contact</h2>
          <a href={`tel:${contact.phone}`}><Phone size={16} /> {contact.phone}</a>
          <a href={`mailto:${contact.email}`}><Mail size={16} /> {contact.email}</a>
          <span><MapPin size={16} /> {contact.city}</span>
        </div>
      </div>
    </footer>
  );
}
