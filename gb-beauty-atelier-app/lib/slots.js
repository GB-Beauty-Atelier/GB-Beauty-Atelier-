import { WEEK_HOURS, DEFAULT_OVERRIDES } from "./data";
export const fmt = m => String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
export function windowsFor(dateStr, overrides={}) {
  const all = { ...DEFAULT_OVERRIDES, ...overrides };
  if (dateStr in all) return all[dateStr];
  const d = new Date(dateStr+"T12:00:00");
  const h = WEEK_HOURS[d.getDay()];
  return h ? [h] : [];
}
export function freeSlots(dateStr, duration, bookings=[], overrides={}) {
  const slots=[];
  for (const [start,end] of windowsFor(dateStr,overrides)) {
    for (let t=start; t+duration<=end; t+=30) {
      const clash = bookings.some(b=>b.date===dateStr && t < b.start_min+b.duration && b.start_min < t+duration);
      if (!clash) slots.push(t);
    }
  }
  return slots;
}
export function nextDays(n=42){
  const out=[]; const today=new Date(); today.setHours(12,0,0,0);
  for(let i=0;i<n;i++){ const d=new Date(today); d.setDate(d.getDate()+i);
    out.push(d.toISOString().slice(0,10)); }
  return out;
}
