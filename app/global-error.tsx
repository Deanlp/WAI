"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en-ZA">
      <body style={{ fontFamily: "system-ui, sans-serif", padding: "3rem 1rem", textAlign: "center", background: "#fff", color: "#111827" }}>
        <h1>Something went wrong</h1>
        <p>Please check your connection and try again.</p>
        <button onClick={reset} style={{ padding: ".75rem 1.25rem", borderRadius: 8, background: "#0b63bf", color: "#fff", border: 0, fontWeight: 600 }}>
          Try again
        </button>
      </body>
    </html>
  );
}
