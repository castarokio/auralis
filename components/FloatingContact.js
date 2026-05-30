"use client";

import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { contact } from "@/lib/data";

export function FloatingContact() {
  const [open, setOpen] = useState(false);
  const message = encodeURIComponent("Hello, I want information about your travel offers.");

  return (
    <>
      <button className="floating-contact" type="button" onClick={() => setOpen(true)}>
        <MessageCircle size={20} />
        WhatsApp
      </button>
      {open && (
        <div className="modal-layer" role="dialog" aria-modal="true" aria-labelledby="whatsapp-title">
          <button className="modal-backdrop" aria-label="Close WhatsApp panel" onClick={() => setOpen(false)} />
          <div className="modal-card">
            <button className="icon-btn modal-close" type="button" aria-label="Close" onClick={() => setOpen(false)}>
              <X size={20} />
            </button>
            <p className="eyebrow">Direct contact</p>
            <h2 id="whatsapp-title">Continue on WhatsApp</h2>
            <p>
              Send the agency your destination, travel purpose and expected date.
              A short, clear request gets a faster answer.
            </p>
            <a className="btn primary full" href={`https://wa.me/${contact.whatsapp}?text=${message}`} target="_blank" rel="noreferrer">
              Open WhatsApp
            </a>
            <a className="text-link centered" href={`mailto:${contact.email}`}>
              Or email {contact.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
