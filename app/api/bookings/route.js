import { NextResponse } from "next/server";
import { SERVICES } from "../../../lib/data";
import { freeSlots } from "../../../lib/slots";
import { db, demo, getBookings, getOverrides } from "../../../lib/supabase";
export const dynamic="force-dynamic";
export async function POST(req){
  const body=await req.json();
  const {date,startMin,name,phone}=body;
  // Prenotazione multipla: serviceIds=[...] — compatibile anche con serviceId singolo
  const ids=[...new Set(Array.isArray(body.serviceIds)&&body.serviceIds.length
    ? body.serviceIds : (body.serviceId?[body.serviceId]:[]))];
  const services=ids.map(id=>SERVICES.find(s=>s.id===id));
  if(!ids.length||services.some(s=>!s||s.onRequest)||!date||!name?.trim()||!phone?.trim())
    return NextResponse.json({error:"Dati mancanti"},{status:400});
  const duration=services.reduce((a,s)=>a+s.duration,0);
  const price=services.reduce((a,s)=>a+s.price,0);
  const [bookings,overrides]=await Promise.all([getBookings(),getOverrides()]);
  if(!freeSlots(date,duration,bookings,overrides).includes(startMin))
    return NextResponse.json({error:"Questo orario è appena stato prenotato. Scegline un altro."},{status:409});
  // Nessuna migrazione DB: elenco servizi in service_name, durata e prezzo totali.
  const row={service_id:ids.join("+"),service_name:services.map(s=>s.name).join(" + "),
    duration,price,date,start_min:startMin,customer_name:name.trim(),
    customer_phone:phone.trim(),status:"pending_whatsapp"};
  const c=db();
  if(!c){ const b={id:crypto.randomUUID(),...row}; demo.bookings.push(b); return NextResponse.json({booking:b}); }
  const {data,error}=await c.from("bookings").insert(row).select().single();
  if(error) return NextResponse.json({error:error.message},{status:500});
  return NextResponse.json({booking:data});
}
