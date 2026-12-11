/**
 * AI receptionist ("coming soon") page: form options and copy that other files share.
 * No path-alias or relative imports here: tests/receptionist.test.ts imports this file directly.
 *
 * Only list what the brief allows. Don't add features, a launch date, a price,
 * an accuracy rate, customers or testimonials (CPA s41: no misleading claims).
 */

export const RECEPTIONIST_PATH = "/studio/ai-receptionist";
/** Anchor of the waitlist form on the page. */
export const WAITLIST_ANCHOR = "waitlist";

export const RECEPTIONIST_TRADES = [
  { value: "plumber", label: "Plumber" },
  { value: "electrician", label: "Electrician" },
  { value: "appliance_repair", label: "Appliance repairs" },
  { value: "handyman", label: "Handyman" },
  { value: "pest_control", label: "Pest control" },
  { value: "cleaning", label: "Cleaning" },
  { value: "other", label: "Other" },
] as const;
export type ReceptionistTrade = (typeof RECEPTIONIST_TRADES)[number]["value"];

export const MISSED_CALLS = [
  { value: "0-5", label: "0 to 5" },
  { value: "6-15", label: "6 to 15" },
  { value: "16+", label: "16 or more" },
  { value: "not_sure", label: "Not sure" },
] as const;
export type MissedCalls = (typeof MISSED_CALLS)[number]["value"];

export const RECEPTIONIST_FAQ = [
  {
    q: "When will it launch?",
    a: "We're inviting waitlist members in stages. Join the waitlist and we'll let you know when it's your turn.",
  },
  {
    q: "What will it cost?",
    a: "Pricing will be shared with the waitlist first. Joining is free and commits you to nothing.",
  },
  {
    q: "Will callers know it's AI?",
    a: "Yes. Callers are told they're speaking to an AI assistant.",
  },
  {
    q: "Does it speak Afrikaans or isiXhosa?",
    a: "English first. We're testing more languages.",
  },
] as const;
