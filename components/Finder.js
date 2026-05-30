"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, SlidersHorizontal, X } from "lucide-react";
import { categories, findMatches, getCountriesForCategory } from "@/lib/data";

const initialFilters = {
  category: "study-abroad",
  country: "",
  budget: "",
  language: "",
  education: "",
  visaType: "",
  travelDate: ""
};

export function Finder({ embedded = false }) {
  const [filters, setFilters] = useState(initialFilters);
  const [open, setOpen] = useState(false);
  const matches = useMemo(() => findMatches(filters), [filters]);
  const activeCategory = categories.find((category) => category.slug === filters.category);
  const countries = useMemo(
    () => getCountriesForCategory(filters.category),
    [filters.category]
  );

  const update = (key, value) => {
    setFilters((current) => {
      const next = { ...current, [key]: value };
      if (key === "category") {
        next.country = "";
        next.language = "";
        next.education = "";
        next.visaType = "";
      }
      return next;
    });
    setOpen(true);
  };

  const supports = (filter) => activeCategory?.filters.includes(filter);

  return (
    <section className={embedded ? "finder-card embedded" : "finder-card"}>
      <div className="finder-head">
        <span className="mini-icon"><SlidersHorizontal size={18} /></span>
        <div>
          <p className="eyebrow">Offer finder / Outil de choix</p>
          <h2>Choose a category, then compare real offers</h2>
          <p>
            Results are offer-level cards. For example, Study Abroad shows
            country offers like Study in France, not one generic service.
          </p>
        </div>
      </div>
      <div className="finder-grid">
        <label>
          Service category
          <select value={filters.category} onChange={(event) => update("category", event.target.value)}>
            {categories.map((category) => (
              <option key={category.slug} value={category.slug}>{category.title}</option>
            ))}
          </select>
        </label>
        {supports("country") && (
          <label>
            Country / destination
            <select value={filters.country} onChange={(event) => update("country", event.target.value)}>
              <option value="">All available</option>
              {countries.map((country) => (
                <option key={country} value={country}>{country}</option>
              ))}
            </select>
          </label>
        )}
        {supports("budget") && (
          <label>
            Budget range
            <select value={filters.budget} onChange={(event) => update("budget", event.target.value)}>
              <option value="">Any budget</option>
              <option value="low">Careful budget</option>
              <option value="medium">Balanced</option>
              <option value="high">Premium comfort</option>
            </select>
          </label>
        )}
        {supports("language") && (
          <label>
            Language level
            <select value={filters.language} onChange={(event) => update("language", event.target.value)}>
              <option value="">Not sure</option>
              {["A1", "A2", "B1", "B2", "C1"].map((level) => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
          </label>
        )}
        {supports("education") && (
          <label>
            Education level
            <select value={filters.education} onChange={(event) => update("education", event.target.value)}>
              <option value="">Any level</option>
              <option value="bac">Baccalaureate</option>
              <option value="licence">Licence</option>
              <option value="master">Master</option>
            </select>
          </label>
        )}
        {supports("visaType") && (
          <label>
            Visa type
            <select value={filters.visaType} onChange={(event) => update("visaType", event.target.value)}>
              <option value="">Any visa type</option>
              <option value="tourism">Tourist visa</option>
              <option value="study">Study visa</option>
              <option value="business">Business visa</option>
            </select>
          </label>
        )}
        {supports("travelDate") && (
          <label>
            Travel date
            <input value={filters.travelDate} onChange={(event) => update("travelDate", event.target.value)} type="month" />
          </label>
        )}
      </div>
      <div className="finder-actions">
        <button className="btn ghost" type="button" onClick={() => setFilters(initialFilters)}>
          Reset filters
        </button>
        <button className="btn primary" type="button" onClick={() => setOpen(true)}>
          Show offers
        </button>
      </div>

      {open && (
        <div className="result-layer" role="dialog" aria-modal="true" aria-labelledby="finder-results-title">
          <button className="result-backdrop" aria-label="Close results" onClick={() => setOpen(false)} />
          <aside className="result-panel">
            <div className="result-head">
              <div>
                <p className="eyebrow">Matching offers</p>
                <h2 id="finder-results-title">{activeCategory?.title}</h2>
              </div>
              <button className="icon-btn" type="button" aria-label="Close results" onClick={() => setOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="result-list">
              {matches.length === 0 && (
                <article className="empty-result">
                  <h3>No offer matches these filters</h3>
                  <p>Change the country, budget or level. The demo should not pretend every agency sells every destination.</p>
                </article>
              )}
              {matches.map((offer) => (
                <article key={offer.slug} className="result-item">
                  <Image src={offer.image} alt="" width={216} height={216} sizes="108px" />
                  <div>
                    <h3>{offer.title}</h3>
                    <p>{offer.short}</p>
                    <small>{offer.country} · {offer.priceLabel}</small>
                    <Link href={`/services/${offer.slug}`}>
                      View more details <ArrowRight size={15} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            <Link className="btn primary full" href="/contact">
              Ask on WhatsApp before choosing
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}
