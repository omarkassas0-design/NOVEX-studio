import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let browserClient: SupabaseClient | null = null;

export function supabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  if (!browserClient) {
    browserClient = createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
      global: { headers: { "x-application-name": "novex-studio" } },
    });
  }
  return browserClient;
}

export type Project = {
  id: string;
  slug: string;
  title: string;
  category: string | null;
  description: string | null;
  cover_image: string | null;
  live_url: string | null;
  content: string | null;
  featured: boolean;
  sort_order: number;
};

export type Service = {
  id: string;
  name: string;
  name_ar: string | null;
  description: string | null;
  description_ar: string | null;
  active: boolean;
  sort_order: number;
};
