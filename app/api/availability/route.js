import { NextResponse } from "next/server";
import { SERVICES } from "../../../lib/data";
import { freeSlots, windowsFor, nextDays } from "../../../lib/slots";
import { getBookings, getOverrides } from "../../../lib/supabase";
export const dynamic="force-dynamic";
export async function GET(req){
  const {searchParams}=new URL(req.url);
  const service=SERVICES.find(s=>s.id===searchParams.get("service"));
  if(!service||service.onRequest) return NextResponse.json({error:"Servizio non valido"},{status:400});
  const [bookings,overrides]=await Promise.all([getBookings(),getOverrides()]);
  const days=nextDays(42).map(date=>({
    date,
    closed: windowsFor(date,overrides).length===0,
    slots: freeSlots(date,service.duration,bookings,overrides)
  }));
  return NextResponse.json({days});
}
