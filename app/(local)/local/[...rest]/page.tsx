import { notFound } from "next/navigation";

/** Unknown /local/… paths show the section's own not-found page. */
export default function LocalCatchAll() {
  notFound();
}
