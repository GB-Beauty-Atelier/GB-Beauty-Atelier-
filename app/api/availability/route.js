import { NextResponse } from "next/server";
import { SERVICES } from "../../../lib/data";
import { freeSlots, windowsFor, nextDays } from "../../../lib/slots";
import { getBookings, getOverrides } from "../../../lib/supabase";
export const dynamic="force-dynamic";
export async function GET(req){
  const {searchParams}=new URL(req.url);
  // Prenotazione multipla: ?services=id1,id2 — compatibile anche con ?service=id
  const ids=[...new Set((searchParams.get("services")||searchParams.get("service")||"")
    .split(",").map(s=>s.trim()).filter(Boolean))];
  const services=ids.map(id=>SERVICES.find(s=>s.id===id));
  if(!ids.length||services.some(s=>!s||s.onRequest))
    return NextResponse.json({error:"Servizio non valido"},{status:400});
  const duration=services.reduce((a,s)=>a+s.duration,0);
  const price=services.reduce((a,s)=>a+s.price,0);
  const [bookings,overrides]=await Promise.all([getBookings(),getOverrides()]);
  const days=nextDays(42).map(date=>({
    date,
    closed: windowsFor(date,overrides).length===0,
    slots: freeSlots(date,duration,bookings,overrides)
  }));
  return NextResponse.json({days,duration,price});
}
