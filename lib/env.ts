/**
 * Centralised, validated access to environment variables.
 * Server-only values are read lazily so missing payment config doesn't
 * break unrelated pages.
 */
function required(name: string, value: string | undefined) {
  if (!value) throw new Error(`Missing environment variable: ${name}. See .env.example.`);
  return value;
}

export function supabaseUrl() {
  const raw = required("NEXT_PUBLIC_SUPABASE_URL", process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL).trim();
  // Only the project origin is valid; a pasted ".../rest/v1/" breaks every query.
  try {
    return new URL(raw).origin;
  } catch {
    return raw.replace(/\/+$/, "");
  }
}

export function supabaseAnonKey() {
  return required(
    "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.SUPABASE_ANON_KEY
  ).trim();
}

export function supabaseServiceRoleKey() {
  return required("SUPABASE_SERVICE_ROLE_KEY", process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export function appUrl() {
  const url = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  return url.replace(/\/+$/, "");
}
