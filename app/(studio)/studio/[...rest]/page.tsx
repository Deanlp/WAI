import { notFound } from "next/navigation";

// Unknown /studio/* addresses show the Studio "not found" page inside the Studio layout.
export default function StudioCatchAll() {
  notFound();
}
