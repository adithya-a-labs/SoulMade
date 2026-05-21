import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.SUPABASE_URL as string;
const serviceRoleKey = import.meta.env.SUPABASE_SERVICE_ROLE_KEY as string | undefined;
const anonKey = import.meta.env.SUPABASE_ANON_KEY as string;

/**
 * Admin client that bypasses Row Level Security.
 * Requires SUPABASE_SERVICE_ROLE_KEY to be set in Replit secrets.
 * Falls back to anon key (limited by RLS) if the service role key is absent.
 */
export const supabaseAdmin = createClient(
  supabaseUrl,
  serviceRoleKey ?? anonKey,
  { auth: { persistSession: false } }
);

export const hasServiceRole = Boolean(serviceRoleKey);
