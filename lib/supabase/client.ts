"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "./types";
import { supabaseAnonKey, supabaseUrl } from "@/lib/env";

/** Supabase client for Client Components (auth forms). Uses the public anon key; RLS protects data. */
export function createClient() {
  return createBrowserClient<Database>(
    supabaseUrl(),
    supabaseAnonKey()
  );
}
