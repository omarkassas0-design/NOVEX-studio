"use client";
import {createClient} from "@supabase/supabase-js";
let db:ReturnType<typeof createClient>|null=null;
export function supabase(){const u=process.env.NEXT_PUBLIC_SUPABASE_URL,k=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;if(!u||!k)return null;if(!db)db=createClient(u,k);return db;}
