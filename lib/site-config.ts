import { brand } from "./brand";

/**
 * Business details used across the site, legal pages and footer.
 *
 * ⚠️ Fill in the [bracketed] values before going live. ECTA s43 requires a
 * website that sells online to display the supplier's full legal name,
 * legal status, physical address, contact details and registration number.
 * POPIA requires a named Information Officer registered with the
 * Information Regulator.
 */
export const siteConfig = {
  name: brand.skills.name,
  tagline: brand.skills.tagline,
  description:
    "Free courses, live workshops and in-person Setup Days that help South African tradespeople and service businesses stop missing jobs on WhatsApp.",
  legalEntity: "[Legal entity name] (Pty) Ltd",
  registrationNumber: "[Company registration number]",
  vatNumber: "" as string, // leave empty if not VAT-registered
  physicalAddress: "[Physical address], Cape Town, Western Cape, South Africa",
  contactEmail: "hello@[your-domain].co.za",
  privacyEmail: "privacy@[your-domain].co.za",
  informationOfficer: "[Information Officer name]",
  communityUrl: "", // e.g. WhatsApp Community invite link – hidden when empty
  /** Optional Studio WhatsApp number, e.g. "082 123 4567". The "Rather WhatsApp us?" link on Book a call shows only when this is filled in. */
  whatsappNumber: "" as string,
  legalLastUpdated: "6 December 2026",
};

/**
 * Real testimonials only. Leave empty until you have written permission
 * from customers – fabricated reviews breach the Consumer Protection Act
 * (s41, false or misleading representations).
 */
export const testimonials: { quote: string; name: string; business: string }[] = [];
