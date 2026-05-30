export const contact = {
  email: "castarokio@gmail.com",
  phone: "+213540211250",
  whatsapp: "213540211250",
  city: "Algiers, Algeria"
};

export const categories = [
  {
    slug: "study-abroad",
    title: "Study Abroad",
    frTitle: "Etudes a l'etranger",
    focus: true,
    description:
      "Country-specific study offers for Algerian students who need a clear admissions and visa preparation path.",
    filters: ["country", "budget", "education", "language"]
  },
  {
    slug: "tourism",
    title: "Tourism Trips",
    frTitle: "Voyages touristiques",
    focus: true,
    description:
      "Trip packages and travel planning options by destination, season, budget and travel style.",
    filters: ["country", "budget", "travelDate"]
  },
  {
    slug: "visa",
    title: "Visa Assistance",
    frTitle: "Assistance visa",
    description:
      "Visa file preparation offers by destination and purpose, with document checklists before appointment day.",
    filters: ["country", "visaType", "travelDate"]
  },
  {
    slug: "flight",
    title: "Flight Booking",
    frTitle: "Reservation de vols",
    description:
      "Flight request offers for common routes, luggage needs and travel timing.",
    filters: ["country", "budget", "travelDate"]
  },
  {
    slug: "hotel",
    title: "Hotel Booking",
    frTitle: "Reservation d'hotel",
    description:
      "Hotel stay requests based on city area, guest count, comfort level and visa file needs.",
    filters: ["country", "budget", "travelDate"]
  },
  {
    slug: "hajj-omra",
    title: "Hajj & Omra",
    frTitle: "Hajj & Omra",
    description:
      "Religious travel packages with budget, room type, period and group coordination filters.",
    filters: ["budget", "travelDate"]
  }
];

export const offers = [
  {
    slug: "study-in-france",
    category: "study-abroad",
    title: "Study in France",
    frTitle: "Etudier en France",
    country: "France",
    priceLabel: "Consultation-based",
    budget: "medium",
    language: ["B1", "B2", "C1"],
    education: ["bac", "licence", "master"],
    timeline: "Campus France and school intake planning",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1400&q=85",
    short:
      "A structured France study file with program selection, document checklist and Campus France preparation.",
    overview:
      "For students in Algeria targeting France through public universities, private schools or pathway programs. The offer focuses on file clarity before submission: profile review, realistic destination fit, missing documents and the next deadline.",
    requirements: ["Valid passport", "Latest diploma or transcript", "French level or study plan", "Preferred intake", "Budget range"],
    documents: ["Diplomas", "Transcripts", "Passport scan", "CV", "Motivation letter draft", "Language certificate if available"],
    included: ["Program shortlist", "Document checklist", "Campus France preparation", "Application file structure", "Visa file guidance"],
    steps: ["Profile review", "Program matching", "Document preparation", "Application support", "Visa preparation"],
    faqs: ["Can I apply without a language test?", "Which intake should I target?", "Can the agency review missing documents?"]
  },
  {
    slug: "study-in-turkey",
    category: "study-abroad",
    title: "Study in Turkey",
    frTitle: "Etudier en Turquie",
    country: "Turkey",
    priceLabel: "Contact for quote",
    budget: "medium",
    language: ["A2", "B1", "B2"],
    education: ["bac", "licence", "master"],
    timeline: "Private university and scholarship route review",
    image:
      "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1400&q=85",
    short:
      "Turkey university options with language route advice, admission file structure and visa reminders.",
    overview:
      "A practical option for students comparing accessible private universities, English or Turkish tracks, and admission timing.",
    requirements: ["Passport", "Diploma or latest transcript", "Preferred field", "Budget range", "Language preference"],
    documents: ["Passport", "Diploma", "Transcript", "Photo", "Email and phone contact"],
    included: ["University shortlist", "Admission guidance", "Document checklist", "Language route advice", "Visa preparation reminders"],
    steps: ["Field selection", "University shortlist", "Admission file", "Offer review", "Visa guidance"],
    faqs: ["Are English programs available?", "Can I start with a language year?", "How fast can I receive an admission answer?"]
  },
  {
    slug: "study-in-canada",
    category: "study-abroad",
    title: "Study in Canada",
    frTitle: "Etudier au Canada",
    country: "Canada",
    priceLabel: "Eligibility review first",
    budget: "high",
    language: ["B2", "C1"],
    education: ["bac", "licence", "master"],
    timeline: "College or university route with budget screening",
    image:
      "https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=1400&q=85",
    short:
      "Canada study route review with stronger budget and language readiness screening before application.",
    overview:
      "For students who need a serious eligibility review before spending time on a Canada file. The offer checks study objective, funds, language level and timeline.",
    requirements: ["Passport", "Academic record", "English or French level", "Financial readiness", "Study objective"],
    documents: ["Diplomas", "Transcripts", "Passport", "Language proof if available", "Bank readiness notes"],
    included: ["Eligibility review", "School route advice", "Document checklist", "SOP guidance", "Study permit preparation notes"],
    steps: ["Eligibility check", "School matching", "File preparation", "Admission route", "Study permit checklist"],
    faqs: ["Is Canada realistic for my budget?", "Do I need IELTS?", "Which intake is better?"]
  },
  {
    slug: "study-in-germany",
    category: "study-abroad",
    title: "Study in Germany",
    frTitle: "Etudier en Allemagne",
    country: "Germany",
    priceLabel: "Contact for quote",
    budget: "medium",
    language: ["B1", "B2", "C1"],
    education: ["bac", "licence", "master"],
    timeline: "Language and admission requirement review",
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1400&q=85",
    short:
      "Germany study preparation focused on admission requirements, language path and document readiness.",
    overview:
      "For students comparing German-taught and English-taught options. The service clarifies whether the profile is ready or needs language preparation first.",
    requirements: ["Academic level", "German or English level", "Preferred field", "Passport", "Budget readiness"],
    documents: ["Diplomas", "Transcripts", "Passport", "Language proof", "CV"],
    included: ["Requirement review", "Language path advice", "Document checklist", "Program matching", "Visa preparation notes"],
    steps: ["Academic review", "Language route", "Program shortlist", "Document structure", "Visa checklist"],
    faqs: ["Can I apply with English only?", "Do I need a blocked account?", "What language level is expected?"]
  },
  {
    slug: "study-in-italy",
    category: "study-abroad",
    title: "Study in Italy",
    frTitle: "Etudier en Italie",
    country: "Italy",
    priceLabel: "Contact for quote",
    budget: "medium",
    language: ["B1", "B2", "C1"],
    education: ["bac", "licence", "master"],
    timeline: "University admission and scholarship timing review",
    image:
      "https://images.unsplash.com/photo-1529260830199-42c24126f198?auto=format&fit=crop&w=1400&q=85",
    short:
      "Italy admission guidance with scholarship timing, document preparation and visa file reminders.",
    overview:
      "For students considering Italian universities and scholarships, with attention to deadlines and legalized documents.",
    requirements: ["Academic record", "Preferred city or field", "Language level", "Passport", "Financial readiness"],
    documents: ["Diplomas", "Transcripts", "Passport", "CV", "Motivation letter draft"],
    included: ["University route advice", "Deadline mapping", "Document checklist", "Scholarship timing notes", "Visa checklist"],
    steps: ["Profile review", "Deadline check", "University selection", "Document preparation", "Visa preparation"],
    faqs: ["Are scholarships possible?", "Can I study in English?", "When should I start?"]
  },
  {
    slug: "study-in-malta",
    category: "study-abroad",
    title: "Study in Malta",
    frTitle: "Etudier a Malte",
    country: "Malta",
    priceLabel: "Contact for quote",
    budget: "medium",
    language: ["A2", "B1", "B2"],
    education: ["bac", "licence"],
    timeline: "English pathway and school admission review",
    image:
      "https://images.unsplash.com/photo-1518425033873-3a64d352ced4?auto=format&fit=crop&w=1400&q=85",
    short:
      "Malta study and English pathway options for students who need a practical European route.",
    overview:
      "A route for students looking for English study paths, language improvement and a smaller destination than classic university markets.",
    requirements: ["Passport", "Study goal", "English level", "Budget range", "Travel timing"],
    documents: ["Passport", "Academic documents", "Photo", "Language proof if available", "Contact information"],
    included: ["School route advice", "English path guidance", "Document checklist", "Admission preparation", "Visa reminders"],
    steps: ["Goal review", "School shortlist", "Document check", "Admission route", "Visa notes"],
    faqs: ["Is Malta good for English?", "Can I start with language study?", "What budget should I prepare?"]
  },
  {
    slug: "study-in-belgium",
    category: "study-abroad",
    title: "Study in Belgium",
    frTitle: "Etudier en Belgique",
    country: "Belgium",
    priceLabel: "Contact for quote",
    budget: "medium",
    language: ["B1", "B2", "C1"],
    education: ["bac", "licence", "master"],
    timeline: "French-speaking and English route review",
    image:
      "https://images.unsplash.com/photo-1491557345352-5929e343eb89?auto=format&fit=crop&w=1400&q=85",
    short:
      "Belgium study route support with deadline, language and document readiness review.",
    overview:
      "For students comparing French-speaking and English-taught study routes in Belgium with a realistic application timeline.",
    requirements: ["Academic level", "Language level", "Preferred field", "Passport", "Budget range"],
    documents: ["Diplomas", "Transcripts", "Passport", "Language proof", "CV"],
    included: ["Route review", "Deadline notes", "Document checklist", "Application guidance", "Visa preparation notes"],
    steps: ["Profile review", "Program direction", "Document preparation", "Application support", "Visa checklist"],
    faqs: ["Is French required?", "Can I apply after Licence?", "What documents need translation?"]
  },
  {
    slug: "study-in-luxembourg",
    category: "study-abroad",
    title: "Study in Luxembourg",
    frTitle: "Etudier au Luxembourg",
    country: "Luxembourg",
    priceLabel: "Limited eligibility review",
    budget: "high",
    language: ["B2", "C1"],
    education: ["licence", "master"],
    timeline: "Selective route and eligibility review",
    image:
      "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=1400&q=85",
    short:
      "Luxembourg study eligibility review for stronger profiles and multilingual study expectations.",
    overview:
      "A selective route for students who need confirmation before committing to a Luxembourg application strategy.",
    requirements: ["Strong academic profile", "Language readiness", "Preferred field", "Passport", "Financial readiness"],
    documents: ["Diplomas", "Transcripts", "Passport", "CV", "Language proof if available"],
    included: ["Eligibility review", "Program fit check", "Document checklist", "Timeline notes", "Visa preparation notes"],
    steps: ["Eligibility screening", "Program check", "Document preparation", "Application plan", "Visa checklist"],
    faqs: ["Is Luxembourg selective?", "Which languages matter?", "Is it suitable after Licence?"]
  },
  {
    slug: "turkey-tourism-trip",
    category: "tourism",
    title: "Turkey Tourism Trip",
    frTitle: "Voyage touristique Turquie",
    country: "Turkey",
    priceLabel: "Contact for quote",
    budget: "medium",
    timeline: "Seasonal city break and family travel planning",
    image:
      "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=1400&q=85",
    short:
      "Turkey trip planning with flight, hotel and city stay options adapted to the travel date.",
    overview:
      "For couples, families and small groups who want a clean Turkey trip plan without comparing random offers.",
    requirements: ["Travel dates", "Number of travelers", "Passport validity", "Preferred city", "Budget range"],
    documents: ["Passport", "Traveler names", "Travel dates", "Hotel preference", "Payment proof after confirmation"],
    included: ["Trip option shortlist", "Flight and hotel coordination", "Area advice", "Travel checklist", "WhatsApp follow-up"],
    steps: ["Travel brief", "Date check", "Offer shortlist", "Payment proof", "Final confirmation"],
    faqs: ["Can you prepare family trips?", "Are flights included?", "Can dates be changed?"]
  },
  {
    slug: "dubai-tourism-trip",
    category: "tourism",
    title: "Dubai Tourism Trip",
    frTitle: "Voyage touristique Dubai",
    country: "UAE",
    priceLabel: "Contact for quote",
    budget: "high",
    timeline: "Short stay planning with hotel area selection",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=85",
    short:
      "Dubai travel planning focused on hotel area, flight timing and clear booking confirmation.",
    overview:
      "A practical Dubai package request for travelers who want flight, hotel and visa reminders handled together.",
    requirements: ["Passport", "Travel dates", "Guest count", "Hotel comfort level", "Budget range"],
    documents: ["Passport", "Photos if visa is needed", "Traveler names", "Travel dates", "Payment proof after confirmation"],
    included: ["Flight and hotel options", "Area advice", "Visa reminders", "Booking coordination", "Final confirmation"],
    steps: ["Travel brief", "Package shortlist", "Client validation", "Payment proof", "Booking confirmation"],
    faqs: ["Which Dubai area is best?", "Can I request a family hotel?", "Is visa support included?"]
  },
  {
    slug: "france-tourist-visa",
    category: "visa",
    title: "France Tourist Visa File",
    frTitle: "Dossier visa touristique France",
    country: "France",
    priceLabel: "File review first",
    budget: "medium",
    visaType: "tourism",
    timeline: "Appointment-based preparation",
    image:
      "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?auto=format&fit=crop&w=1400&q=85",
    short:
      "France tourist visa file preparation with document review before appointment day.",
    overview:
      "For travelers who need a clean France short-stay file and want to understand missing documents before the appointment.",
    requirements: ["Passport", "Travel purpose", "Employment or study status", "Travel dates", "Financial documents"],
    documents: ["Passport", "Photos", "Bank statements", "Work or study proof", "Travel insurance", "Booking proof if used"],
    included: ["Visa type check", "Document checklist", "File review", "Appointment preparation", "Final day checklist"],
    steps: ["Purpose check", "Checklist", "Document review", "Appointment preparation", "Final verification"],
    faqs: ["Do I need confirmed bookings?", "Can you review my bank documents?", "How early should I prepare?"]
  },
  {
    slug: "canada-visitor-visa",
    category: "visa",
    title: "Canada Visitor Visa File",
    frTitle: "Dossier visa visiteur Canada",
    country: "Canada",
    priceLabel: "Eligibility review first",
    budget: "high",
    visaType: "tourism",
    timeline: "Online file and purpose review",
    image:
      "https://images.unsplash.com/photo-1503614472-8c93d56cd587?auto=format&fit=crop&w=1400&q=85",
    short:
      "Canada visitor visa preparation with purpose, ties and document consistency review.",
    overview:
      "A document-heavy visa request where consistency matters. The offer helps organize purpose, travel logic and supporting documents.",
    requirements: ["Passport", "Travel purpose", "Family or work ties", "Financial readiness", "Travel history if available"],
    documents: ["Passport", "Financial documents", "Employment or study proof", "Invitation if any", "Travel plan notes"],
    included: ["Eligibility review", "Document checklist", "Purpose consistency review", "Online file guidance", "Final checklist"],
    steps: ["Profile review", "Purpose structure", "Document preparation", "File guidance", "Final review"],
    faqs: ["Can I apply without invitation?", "What documents prove ties?", "Is travel history required?"]
  },
  {
    slug: "international-flight-request",
    category: "flight",
    title: "International Flight Request",
    frTitle: "Demande de vol international",
    country: "Multiple destinations",
    priceLabel: "Quote after route check",
    budget: "medium",
    timeline: "Live fare availability",
    image:
      "https://images.unsplash.com/photo-1530521954074-e64f6810b32d?auto=format&fit=crop&w=1400&q=85",
    short:
      "Flight search request with route, luggage and stopover comparison before booking.",
    overview:
      "For clients who want the agency to compare real flight options instead of browsing confusing fare conditions.",
    requirements: ["Departure city", "Destination", "Travel date", "Passenger names", "Luggage needs"],
    documents: ["Passport details", "Travel dates", "Contact number", "Payment proof after approval"],
    included: ["Route comparison", "Luggage condition review", "Stopover explanation", "Booking coordination", "Ticket delivery"],
    steps: ["Route request", "Fare comparison", "Client approval", "Payment proof", "Ticket confirmation"],
    faqs: ["Can I reserve before payment?", "Are luggage conditions included?", "Can dates be flexible?"]
  },
  {
    slug: "hotel-stay-request",
    category: "hotel",
    title: "Hotel Stay Request",
    frTitle: "Demande de reservation hotel",
    country: "Multiple destinations",
    priceLabel: "Quote after stay details",
    budget: "medium",
    timeline: "Availability-based hotel selection",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85",
    short:
      "Hotel request based on destination, guest count, location needs and comfort level.",
    overview:
      "A stay request for travelers who want an agency shortlist instead of picking a hotel blindly.",
    requirements: ["Destination", "Check-in and check-out", "Guest count", "Room type", "Preferred area"],
    documents: ["Guest names", "Travel dates", "Passport details if required", "Payment proof after confirmation"],
    included: ["Area advice", "Hotel shortlist", "Room type guidance", "Booking coordination", "Confirmation follow-up"],
    steps: ["Stay brief", "Hotel shortlist", "Client validation", "Payment proof", "Booking confirmation"],
    faqs: ["Can you choose hotels near transport?", "Can I request family rooms?", "Can hotel proof support a visa file?"]
  },
  {
    slug: "omra-economy-package",
    category: "hajj-omra",
    title: "Omra Economy Package",
    frTitle: "Pack Omra economique",
    country: "Saudi Arabia",
    priceLabel: "Budget package quote",
    budget: "low",
    timeline: "Seasonal departure dates",
    image:
      "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1400&q=85",
    short:
      "Economy Omra request with shared room preference, group dates and document reminders.",
    overview:
      "For travelers who prioritize budget and clear group coordination for Omra departure periods.",
    requirements: ["Passport validity", "Travel period", "Room preference", "Traveler age", "Contact number"],
    documents: ["Passport", "Photos", "Civil documents if requested", "Health documents if required", "Payment proof after confirmation"],
    included: ["Package explanation", "Document checklist", "Group coordination", "Travel schedule guidance", "WhatsApp updates"],
    steps: ["Eligibility check", "Package selection", "Document review", "Payment proof", "Departure preparation"],
    faqs: ["Are departures fixed?", "Can families travel together?", "What room options exist?"]
  },
  {
    slug: "omra-comfort-package",
    category: "hajj-omra",
    title: "Omra Comfort Package",
    frTitle: "Pack Omra confort",
    country: "Saudi Arabia",
    priceLabel: "Comfort package quote",
    budget: "high",
    timeline: "Hotel comfort and group timing review",
    image:
      "https://images.unsplash.com/photo-1564769625392-651b7b3267f6?auto=format&fit=crop&w=1400&q=85",
    short:
      "Comfort Omra request with stronger hotel preference, room choice and schedule clarity.",
    overview:
      "For clients who want clearer hotel comfort and organized support during religious travel preparation.",
    requirements: ["Passport validity", "Travel period", "Room preference", "Hotel comfort expectation", "Traveler count"],
    documents: ["Passport", "Photos", "Civil documents if requested", "Health documents if required", "Payment proof after confirmation"],
    included: ["Comfort package explanation", "Room preference review", "Document checklist", "Group coordination", "Departure guidance"],
    steps: ["Travel period check", "Package selection", "Document review", "Payment proof", "Departure preparation"],
    faqs: ["Can I choose hotel level?", "Are private rooms possible?", "When are departures confirmed?"]
  }
];

export const paymentMethods = [
  {
    name: "CCP",
    details: "0044197170 cle 33",
    note: "Shown after the selected offer is reviewed by the agency."
  },
  {
    name: "RIP",
    details: "Provided after validation",
    note: "Bank transfer details are shared only when the agency validates the request."
  },
  {
    name: "Pay at the office",
    details: "Algiers office appointment",
    note: "The client schedules an office visit and brings the required documents."
  }
];

export function getCategory(slug) {
  return categories.find((category) => category.slug === slug);
}

export function getOffer(slug) {
  return offers.find((offer) => offer.slug === slug);
}

export function getOffersByCategory(categorySlug) {
  return offers.filter((offer) => offer.category === categorySlug);
}

export function getCountriesForCategory(categorySlug) {
  return Array.from(
    new Set(getOffersByCategory(categorySlug).map((offer) => offer.country))
  ).sort();
}

export function findMatches(filters) {
  const filtered = offers.filter((offer) => {
    if (filters.category && offer.category !== filters.category) return false;
    if (filters.country && offer.country !== filters.country) return false;
    if (filters.budget && offer.budget !== filters.budget) return false;
    if (filters.language && offer.language && !offer.language.includes(filters.language)) return false;
    if (filters.education && offer.education && !offer.education.includes(filters.education)) return false;
    if (filters.visaType && offer.visaType && offer.visaType !== filters.visaType) return false;
    return true;
  });

  return filtered.slice(0, 3);
}
