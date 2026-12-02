import "server-only";
import { createClient } from "@supabase/supabase-js";
import { supabaseServiceRoleKey, supabaseUrl } from "@/lib/env";
import type { Database } from "./types";

/**
 * Service-role client. BYPASSES RLS – use only on the server for:
 *  - creating pending orders (after verifying the user and price)
 *  - the Payfast ITN webhook (marking orders paid, creating enrollments)
 *  - signing Storage URLs after an access check
 * Never import this into a Client Component.
 */
export function createAdminClient() {
  return createClient<Database>(supabaseUrl(), supabaseServiceRoleKey(), {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
