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
  name: "MAI Academy",
  tagline: "Turn more WhatsApp messages into paid jobs",
  description:
    "Short, plain-language AI courses that help South African service businesses reply faster, quote faster and get paid faster. On your phone, on a data budget.",
  legalEntity: "[Legal entity name] (Pty) Ltd",
  registrationNumber: "[Company registration number]",
  vatNumber: "" as string, // leave empty if not VAT-registered
  physicalAddress: "[Physical address], Cape Town, Western Cape, South Africa",
  contactEmail: "hello@[your-domain].co.za",
  privacyEmail: "privacy@[your-domain].co.za",
  informationOfficer: "[Information Officer name]",
  communityUrl: "", // e.g. WhatsApp Community invite link – hidden when empty
  /** Days after purchase within which a full refund is offered (business decision – confirm). */
  refundWindowDays: 7,
  legalLastUpdated: "2 December 2026",
};

/**
 * Real testimonials only. Leave empty until you have written permission
 * from customers – fabricated reviews breach the Consumer Protection Act
 * (s41, false or misleading representations).
 */
export const testimonials: { quote: string; name: string; business: string }[] = [];
