"use client";
import { useState } from "react";
import { fmt } from "../../lib/slots";
export default function Agenda(){
  const [pw,setPw]=useState(""),[data,setData]=useState(null),[err,setErr]=useState(""),
        [ovDate,setOvDate]=useState(""),[ovFrom,setOvFrom]=useState("09:00"),[ovTo,setOvTo]=useState("19:00");
  const headers=()=>({"Content-Type":"application/json","x-agenda-password":pw});
  async function load(){
    const r=await fetch("/api/agenda",{headers:headers()}); const d=await r.json();
    if(!r.ok){setErr(d.error);return;} setErr(""); setData(d);
  }
  async function cancel(id){ await fetch("/api/agenda",{method:"DELETE",headers:headers(),body:JSON.stringify({id})}); load(); }
  async function setOverride(windows){
    await fetch("/api/agenda",{method:"PUT",headers:headers(),body:JSON.stringify({date:ovDate,windows})}); load();
  }
  const toMin=t=>{const[a,b]=t.split(":").map(Number);return a*60+b;};
  return <main className="wrap">
    <header className="hero"><div className="gb">✦ GB ✦</div>
      <div className="script">Beauty Atelier</div><div className="sub">Agenda privata</div></header>
    {!data ? <section className="card">
      <input type="password" placeholder="Password agenda" value={pw} onChange={e=>setPw(e.target.value)}/>
      {err&&<p className="err">{err}</p>}
      <button className="btn" onClick={load}>Apri agenda</button>
    </section> : <>
      <section className="card"><h2>Prenotazioni</h2>
        {data.bookings.length===0&&<p>Nessuna prenotazione.</p>}
        {data.bookings.map(b=><div className="row" key={b.id}>
          <span><b>{b.date} · {fmt(b.start_min)}–{fmt(b.start_min+b.duration)}</b><br/>{b.service_name}<br/>
            <span className="small">{b.duration} minuti · {b.price} € · {b.customer_name} · {b.customer_phone}</span></span>
          <span style={{textAlign:"right"}}>
            <span className={"tag"+(b.status==="confirmed"?" conf":"")}>
              {b.status==="confirmed"?"Confermata":"In attesa WhatsApp"}</span><br/>
            <button className="chip" style={{marginTop:8}} onClick={()=>cancel(b.id)}>Annulla</button>
          </span></div>)}
      </section>
      <section className="card"><h2>Giorni speciali</h2>
        <p className="small">Imposta una finestra libera o chiudi un giorno (ferie, completo).</p>
        <input type="date" value={ovDate} onChange={e=>setOvDate(e.target.value)}/>
        <div style={{display:"flex",gap:8}}>
          <input type="time" value={ovFrom} onChange={e=>setOvFrom(e.target.value)}/>
          <input type="time" value={ovTo} onChange={e=>setOvTo(e.target.value)}/>
        </div>
        <button className="btn" disabled={!ovDate} onClick={()=>setOverride([[toMin(ovFrom),toMin(ovTo)]])}>
          Libera solo questa fascia</button>
        <button className="btn ghost" disabled={!ovDate} onClick={()=>setOverride([])}>
          Chiudi tutto il giorno</button>
        {Object.entries(data.overrides).sort().map(([d,w])=>
          <div className="row" key={d}><span>{d}</span>
          <span className="small">{w.length?w.map(x=>fmt(x[0])+"–"+fmt(x[1])).join(", "):"chiuso/completo"}</span></div>)}
      </section>
    </>}
  </main>;
}
