"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Upload, X } from "lucide-react";
import { getOffer, offers, paymentMethods } from "@/lib/data";

const steps = ["Request", "Traveler", "Documents", "Payment", "Review"];

export function ApplicationFlow({ offerSlug }) {
  const searchParams = useSearchParams();
  const selected = offerSlug || searchParams.get("offer") || offers[0].slug;
  const initialOffer = getOffer(selected) || offers[0];
  const [step, setStep] = useState(0);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    offer: initialOffer.slug,
    destination: initialOffer.country,
    fullName: "",
    phone: "",
    email: "",
    language: "French",
    languageLevel: "B1",
    hasProof: false,
    travelDate: "",
    notes: "",
    paymentMethod: "CCP"
  });

  const offer = useMemo(() => getOffer(form.offer) || offers[0], [form.offer]);

  const update = (key, value) => {
    setForm((current) => {
      if (key === "offer") {
        const nextOffer = getOffer(value) || offers[0];
        return {
          ...current,
          offer: nextOffer.slug,
          destination: nextOffer.country
        };
      }
      return { ...current, [key]: value };
    });
  };

  const move = (direction) => {
    setStep((current) => Math.min(Math.max(current + direction, 0), steps.length - 1));
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
  };

  return (
    <section className="application-shell">
      <div className="stepper" aria-label="Application progress">
        {steps.map((label, index) => (
          <button
            key={label}
            className={index === step ? "active" : index < step ? "done" : ""}
            type="button"
            onClick={() => setStep(index)}
          >
            <span>{index < step ? <Check size={14} /> : index + 1}</span>
            {label}
          </button>
        ))}
      </div>

      <div className="application-card">
        {step === 0 && (
          <div className="form-grid">
            <div className="form-intro">
              <p className="eyebrow">Step 1</p>
              <h1>Confirm the selected offer</h1>
              <p>
                This workflow is attached to the offer page, like a backend product
                request. The visitor does not need to search again from the navbar.
              </p>
            </div>
            <label>
              Selected offer
              <select value={form.offer} onChange={(event) => update("offer", event.target.value)}>
                {offers.map((item) => (
                  <option key={item.slug} value={item.slug}>{item.title}</option>
                ))}
              </select>
            </label>
            <label>
              Destination
              <input value={offer.country} readOnly />
            </label>
            <label>
              Expected travel date
              <input type="month" value={form.travelDate} onChange={(event) => update("travelDate", event.target.value)} />
            </label>
            <div className="country-note">
              <strong>{offer.priceLabel}</strong>
              <span>{offer.timeline}</span>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="form-grid">
            <div className="form-intro">
              <p className="eyebrow">Step 2</p>
              <h1>Traveler information</h1>
              <p>Keep the details simple and contactable. The agency follows up by WhatsApp or email.</p>
            </div>
            <label>
              Full name
              <input autoComplete="name" value={form.fullName} onChange={(event) => update("fullName", event.target.value)} />
            </label>
            <label>
              Phone / WhatsApp
              <input autoComplete="tel" value={form.phone} onChange={(event) => update("phone", event.target.value)} />
            </label>
            <label>
              Email
              <input autoComplete="email" spellCheck="false" value={form.email} onChange={(event) => update("email", event.target.value)} />
            </label>
            <div className="inline-fields">
              <label>
                Spoken language
                <select value={form.language} onChange={(event) => update("language", event.target.value)}>
                  {["Arabic", "French", "English", "Kabyle", "Spanish", "German", "Italian", "Turkish"].map((language) => (
                    <option key={language}>{language}</option>
                  ))}
                </select>
              </label>
              <label>
                Level
                <select value={form.languageLevel} onChange={(event) => update("languageLevel", event.target.value)}>
                  {["A1", "A2", "B1", "B2", "C1", "C2"].map((level) => (
                    <option key={level}>{level}</option>
                  ))}
                </select>
              </label>
            </div>
            <label className="check-row">
              <input type="checkbox" checked={form.hasProof} onChange={(event) => update("hasProof", event.target.checked)} />
              I have a language proof or test result
            </label>
            {form.hasProof && <UploadBox label="Upload language proof" />}
          </div>
        )}

        {step === 2 && (
          <div className="form-grid">
            <div className="form-intro">
              <p className="eyebrow">Step 3</p>
              <h1>Documents</h1>
              <p>{offer.title} usually starts with these documents. Missing files can be added later.</p>
            </div>
            {offer.documents.slice(0, 5).map((document) => (
              <UploadBox key={document} label={document} />
            ))}
          </div>
        )}

        {step === 3 && (
          <div className="form-grid">
            <div className="form-intro">
              <p className="eyebrow">Step 4</p>
              <h1>Payment method</h1>
              <p>
                Payment proof is part of the offer workflow, but the client is
                reminded that the agency validates the request before final confirmation.
              </p>
            </div>
            <div className="payment-options">
              {paymentMethods.map((method) => (
                <label key={method.name} className={form.paymentMethod === method.name ? "payment-option active" : "payment-option"}>
                  <input
                    type="radio"
                    name="payment"
                    value={method.name}
                    checked={form.paymentMethod === method.name}
                    onChange={(event) => update("paymentMethod", event.target.value)}
                  />
                  <strong>{method.name}</strong>
                  <span>{method.details}</span>
                  <small>{method.note}</small>
                </label>
              ))}
            </div>
            <UploadBox label="Payment proof upload" />
          </div>
        )}

        {step === 4 && (
          <div className="review-panel">
            <p className="eyebrow">Step 5</p>
            <h1>Review request</h1>
            <div className="review-grid">
              <span>Offer</span><strong>{offer.title}</strong>
              <span>Destination</span><strong>{offer.country}</strong>
              <span>Traveler</span><strong>{form.fullName || "Not filled yet"}</strong>
              <span>Contact</span><strong>{form.phone || form.email || "Not filled yet"}</strong>
              <span>Payment</span><strong>{form.paymentMethod}</strong>
            </div>
            <label>
              Extra notes
              <textarea value={form.notes} onChange={(event) => update("notes", event.target.value)} placeholder="Tell the agency about timing, budget, or special constraints." />
            </label>
            <button className="btn primary full" type="button" onClick={() => setSuccess(true)}>
              Submit request
            </button>
          </div>
        )}

        <div className="step-actions">
          <button className="btn ghost" type="button" onClick={() => move(-1)} disabled={step === 0}>
            <ChevronLeft size={16} /> Previous
          </button>
          {step < steps.length - 1 && (
            <button className="btn primary" type="button" onClick={() => move(1)}>
              Continue <ChevronRight size={16} />
            </button>
          )}
        </div>
      </div>

      {success && (
        <div className="modal-layer" role="dialog" aria-modal="true" aria-labelledby="success-title">
          <button className="modal-backdrop" aria-label="Close success" onClick={() => setSuccess(false)} />
          <div className="modal-card">
            <button className="icon-btn modal-close" type="button" aria-label="Close" onClick={() => setSuccess(false)}>
              <X size={20} />
            </button>
            <span className="success-mark"><Check size={28} /></span>
            <h2 id="success-title">Request prepared</h2>
            <p>
              In a live website, the agency dashboard would receive this request
              by email or notification and attach it to the selected offer.
            </p>
            <button className="btn primary full" type="button" onClick={() => setSuccess(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

function UploadBox({ label }) {
  return (
    <label className="upload-box">
      <Upload size={18} />
      <span>{label}</span>
      <small>PDF, JPG or PNG</small>
      <input type="file" />
    </label>
  );
}
