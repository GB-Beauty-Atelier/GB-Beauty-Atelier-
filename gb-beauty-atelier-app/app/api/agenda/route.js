import { NextResponse } from "next/server";
import { db, demo, getBookings, getOverrides } from "../../../lib/supabase";
export const dynamic="force-dynamic";
function auth(req){ return req.headers.get("x-agenda-password")===process.env.AGENDA_PASSWORD && !!process.env.AGENDA_PASSWORD; }
export async function GET(req){
  if(!auth(req)) return NextResponse.json({error:"Password errata"},{status:401});
  const [bookings,overrides]=await Promise.all([getBookings(),getOverrides()]);
  return NextResponse.json({bookings,overrides});
}
export async function DELETE(req){
  if(!auth(req)) return NextResponse.json({error:"Password errata"},{status:401});
  const {id}=await req.json(); const c=db();
  if(!c){ demo.bookings=demo.bookings.filter(b=>b.id!==id); return NextResponse.json({ok:true}); }
  const {error}=await c.from("bookings").delete().eq("id",id);
  if(error) return NextResponse.json({error:error.message},{status:500});
  return NextResponse.json({ok:true});
}
export async function PUT(req){ // imposta eccezione giorno: {date, windows:[[start,end],...]} oppure windows:[] chiuso
  if(!auth(req)) return NextResponse.json({error:"Password errata"},{status:401});
  const {date,windows}=await req.json(); const c=db();
  if(!c){ demo.overrides[date]=windows; return NextResponse.json({ok:true}); }
  const {error}=await c.from("day_overrides").upsert({date,windows});
  if(error) return NextResponse.json({error:error.message},{status:500});
  return NextResponse.json({ok:true});
}
