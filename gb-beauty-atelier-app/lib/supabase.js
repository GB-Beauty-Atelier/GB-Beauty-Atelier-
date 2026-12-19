import { createClient } from "@supabase/supabase-js";
export function db(){
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL, key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!url||!key||url.includes("IL-TUO")) return null; // modalità demo senza database
  return createClient(url,key,{auth:{persistSession:false}});
}
// Archivio demo in memoria (solo per provare in locale senza Supabase)
globalThis.__demo = globalThis.__demo || { bookings:[], overrides:{} };
export const demo = globalThis.__demo;
export async function getBookings(){
  const c=db(); if(!c) return demo.bookings;
  const {data,error}=await c.from("bookings").select("*").order("date").order("start_min");
  if(error) throw error; return data||[];
}
export async function getOverrides(){
  const c=db(); if(!c) return demo.overrides;
  const {data,error}=await c.from("day_overrides").select("*");
  if(error) throw error;
  const out={}; (data||[]).forEach(r=>out[r.date]=r.windows); return out;
}
