"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

/**
 * Shows Google's map only after a tap, so nothing loads from Google until
 * the visitor asks for it. The area served is written above it in text.
 */
export function MapFacade({ query }: { query: string }) {
  const [open, setOpen] = useState(false);
  if (open) {
    return (
      <div className="pl-map" style={{ padding: 0 }}>
        <iframe
          title={`Map of ${query}`}
          src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    );
  }
  return (
    <div className="pl-map">
      <div className="pl-stack">
        <p className="pl-small pl-muted">The map loads from Google when you tap the button.</p>
        <button type="button" className="pl-btn pl-btn-outline" onClick={() => setOpen(true)}>
          <MapPin aria-hidden="true" />
          Show map
        </button>
      </div>
    </div>
  );
}
