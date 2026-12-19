import { NextResponse } from "next/server";
import { db, demo } from "../../../lib/supabase";
export const dynamic="force-dynamic";
export async function POST(req){
  const {id,phone}=await req.json();
  const c=db();
  if(!c){ const b=demo.bookings.find(x=>x.id===id&&x.customer_phone===phone);
    if(!b) return NextResponse.json({error:"Prenotazione non trovata"},{status:404});
    b.status="confirmed"; return NextResponse.json({ok:true}); }
  const {data,error}=await c.from("bookings").update({status:"confirmed"})
    .eq("id",id).eq("customer_phone",phone).select().single();
  if(error||!data) return NextResponse.json({error:"Prenotazione non trovata"},{status:404});
  return NextResponse.json({ok:true});
}
