import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { contact } from "@/lib/data";

export const metadata = {
  title: "Contact",
  description: "Contact Auralis Travel Studio by WhatsApp, phone or email."
};

export default function ContactPage() {
  const message = encodeURIComponent("Hello, I want information about your travel offers.");

  return (
    <section className="section page-top contact-page">
      <div className="container contact-grid">
        <div>
          <p className="eyebrow">Contact / Rendez-vous</p>
          <h1>Send a clear request and get the right service path.</h1>
          <p>
            Mention your destination, purpose, expected travel date and whether
            you already have documents ready.
          </p>
          <a className="btn primary" href={`https://wa.me/${contact.whatsapp}?text=${message}`} target="_blank" rel="noreferrer">
            <MessageCircle size={18} /> Contact on WhatsApp
          </a>
        </div>
        <aside className="contact-card">
          <a href={`tel:${contact.phone}`}><Phone size={18} /> {contact.phone}</a>
          <a href={`mailto:${contact.email}`}><Mail size={18} /> {contact.email}</a>
          <span><MapPin size={18} /> {contact.city}</span>
        </aside>
      </div>
    </section>
  );
}
