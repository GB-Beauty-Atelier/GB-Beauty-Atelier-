import { NextResponse } from "next/server";
import { SERVICES } from "../../../lib/data";
import { freeSlots } from "../../../lib/slots";
import { db, demo, getBookings, getOverrides } from "../../../lib/supabase";
export const dynamic="force-dynamic";
export async function POST(req){
  const {serviceId,date,startMin,name,phone}=await req.json();
  const service=SERVICES.find(s=>s.id===serviceId);
  if(!service||service.onRequest||!date||!name?.trim()||!phone?.trim())
    return NextResponse.json({error:"Dati mancanti"},{status:400});
  const [bookings,overrides]=await Promise.all([getBookings(),getOverrides()]);
  if(!freeSlots(date,service.duration,bookings,overrides).includes(startMin))
    return NextResponse.json({error:"Questo orario è appena stato prenotato. Scegline un altro."},{status:409});
  const row={service_id:service.id,service_name:service.name,duration:service.duration,
    price:service.price,date,start_min:startMin,customer_name:name.trim(),
    customer_phone:phone.trim(),status:"pending_whatsapp"};
  const c=db();
  if(!c){ const b={id:crypto.randomUUID(),...row}; demo.bookings.push(b); return NextResponse.json({booking:b}); }
  const {data,error}=await c.from("bookings").insert(row).select().single();
  if(error) return NextResponse.json({error:error.message},{status:500});
  return NextResponse.json({booking:data});
}
