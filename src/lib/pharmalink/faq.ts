/** Questions and answers shown on the About page. The assistant reuses these fixed answers. */
export const FAQ = [
  {
    q: "Where does the stock information come from?",
    a: "Each participating pharmacy records its medicines, deliveries, sales and returns in the PharmaLink inventory and point-of-sale system. Every change updates what you see here.",
  },
  {
    q: "Is a medicine guaranteed to be there when I arrive?",
    a: "No. The site shows what the pharmacy last recorded, and stock can sell out in the meantime. For urgent needs, call the pharmacy before you go.",
  },
  {
    q: "Can I order or pay online?",
    a: "No. PharmaLink only shows availability and location. You buy and pay at the pharmacy counter as usual.",
  },
  {
    q: "Why don't I see prices?",
    a: "Each pharmacy sets its own prices. PharmaLink focuses on whether a medicine is available, not on price comparison.",
  },
  {
    q: "What does “Rx” mean?",
    a: "The medicine needs a doctor’s prescription. Bring your prescription to the pharmacy.",
  },
  {
    q: "Does PharmaLink keep my location?",
    a: "No. If you tap “Use my location”, your browser shares it with this page only to sort pharmacies by distance. It is not sent to our database or stored.",
  },
  {
    q: "My pharmacy wants to join. Who do we contact?",
    a: "PharmaLink is in its pilot phase with selected independent pharmacies in Trece Martires City, Tanza and General Trias City. Contact the PharmaLink team at the Lyceum of the Philippines University – Cavite.",
  },
];

/** Shown on the About page only when the optional AI assistant is switched on. */
export const AI_FAQ = {
  q: "Does PharmaLink use AI?",
  a: "There is an optional assistant that turns a question written in everyday language into a medicine search. What you type in it is sent to Google Gemini to understand the question. Your location is never sent. It answers only from the stock the pharmacies have recorded and gives no medical advice. The normal search box works without it.",
};
