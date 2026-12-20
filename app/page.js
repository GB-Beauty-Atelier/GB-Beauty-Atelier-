"use client";
import { useEffect, useState } from "react";
import { SERVICES, CATEGORIES, STUDIO } from "../lib/data";
import { fmt } from "../lib/slots";

const dayLabel = d => new Date(d+"T12:00:00").toLocaleDateString("it-IT",{weekday:"short",day:"numeric",month:"short"});
export default function Home(){
  const [step,setStep]=useState(1),[selected,setSelected]=useState([]),[days,setDays]=useState([]),
        [date,setDate]=useState(null),[slot,setSlot]=useState(null),[name,setName]=useState(""),
        [phone,setPhone]=useState(""),[booking,setBooking]=useState(null),[err,setErr]=useState(""),[busy,setBusy]=useState(false);
  const services=SERVICES.filter(s=>selected.includes(s.id));
  const totalDuration=services.reduce((a,s)=>a+s.duration,0);
  const totalPrice=services.reduce((a,s)=>a+s.price,0);
  const fromPrice=services.some(s=>s.fromPrice);
  const servicesLabel=services.map(s=>s.name).join(" + ");
  useEffect(()=>{ if(step===2&&selected.length){
    setDays([]); setDate(null); setSlot(null);
    fetch("/api/availability?services="+selected.join(",")).then(r=>r.json()).then(d=>setDays(d.days||[]));
  }},[step,selected]);
  const waLink=(msg)=>"https://wa.me/"+STUDIO.whatsapp+"?text="+encodeURIComponent(msg);
  function toggle(s){
    setSelected(prev=>prev.includes(s.id)?prev.filter(id=>id!==s.id):[...prev,s.id]);
  }
  async function submit(){
    setBusy(true); setErr("");
    const r=await fetch("/api/bookings",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({serviceIds:selected,date,startMin:slot,name,phone})});
    const d=await r.json(); setBusy(false);
    if(!r.ok){ setErr(d.error||"Errore, riprova."); return; }
    setBooking(d.booking); setStep(4);
  }
  async function confirmWa(){
    await fetch("/api/confirm",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({id:booking.id,phone})});
    setStep(5);
  }
  const msg=booking?`Ciao GB Beauty Atelier! Sono ${name}, confermo la prenotazione: ${servicesLabel}, ${dayLabel(date)} alle ${fmt(slot)} (durata totale ${totalDuration} minuti).`:"";
  return <main className="wrap">
    <div className="peony" style={{top:0,left:-8}}>🌸</div>
    <div className="peony" style={{bottom:0,right:-8}}>🌸</div>
    <header className="hero">
      <div className="gb">✦ GB ✦</div>
      <div className="script">Beauty Atelier</div>
      <div className="sub">Prenota il tuo appuntamento</div>
      <div className="goldline"/>
      <p className="small">Lun 9–13 · Mar–Ven 9–19 · Sab 9–14 · Domenica chiuso<br/>WhatsApp 346 858 8539</p>
    </header>

    {step===1 && <>
      <p className="small" style={{textAlign:"center"}}>Scegli uno o più trattamenti: li faremo di seguito, in un unico appuntamento.</p>
      {CATEGORIES.map(cat=><section key={cat}>
      <div className="cat">{cat}</div>
      {SERVICES.filter(s=>s.category===cat).map(s=>
        s.onRequest
        ? <a key={s.id} className="service" style={{textDecoration:"none"}}
            href={waLink("Ciao GB Beauty Atelier! Vorrei informazioni su: "+s.name)} target="_blank" rel="noreferrer">
            <span><b>♡ {s.name}</b><br/><span className="small">Su richiesta — scrivici su WhatsApp</span></span>
            <span className="price">{s.price?("da "+s.price+" €"):""}</span></a>
        : <button key={s.id} className={"service"+(selected.includes(s.id)?" sel":"")} aria-pressed={selected.includes(s.id)} onClick={()=>toggle(s)}>
            <span><b>{selected.includes(s.id)?"✓":"♡"} {s.name}</b><br/><span className="small">{s.duration} minuti{s.note?" · "+s.note:""}</span></span>
            <span className="price">{s.fromPrice?"da ":""}{s.price} €</span></button>)}
      </section>)}
      <div className="summary">
        <span>{selected.length?`${selected.length} trattament${selected.length===1?"o":"i"} · ${totalDuration} minuti · ${fromPrice?"da ":""}${totalPrice} €`:"Nessun trattamento selezionato"}</span>
        <button className="btn" style={{marginTop:8}} disabled={!selected.length} onClick={()=>setStep(2)}>
          Scegli giorno e ora</button>
      </div>
    </>}

    {step===2 && <section>
      <h2>{servicesLabel}</h2>
      <p className="small">Durata totale {totalDuration} minuti · {fromPrice?"da ":""}{totalPrice} € · Scegli il giorno</p>
      <div className="chips">{days.map(d=>
        <button key={d.date} className={"chip"+(date===d.date?" sel":"")} disabled={d.closed||!d.slots.length}
          onClick={()=>{setDate(d.date);setSlot(null);}}>
          {dayLabel(d.date)}{d.closed?" · chiuso":(!d.slots.length?" · pieno":"")}</button>)}
      </div>
      {date && <><p className="small">Scegli l'orario di inizio (fine prevista {slot!==null?fmt(slot+totalDuration):"—"})</p><div className="chips">
        {(days.find(d=>d.date===date)?.slots||[]).map(t=>
          <button key={t} className={"chip"+(slot===t?" sel":"")} onClick={()=>setSlot(t)}>{fmt(t)}</button>)}
      </div></>}
      <button className="btn" disabled={slot===null} onClick={()=>setStep(3)}>Continua</button>
      <button className="btn ghost" onClick={()=>setStep(1)}>Indietro</button>
    </section>}

    {step===3 && <section>
      <h2>I tuoi dati</h2>
      <p>{servicesLabel}<br/>{dayLabel(date)} alle {fmt(slot)}–{fmt(slot+totalDuration)} · {totalDuration} minuti · {fromPrice?"da ":""}{totalPrice} €</p>
      <input placeholder="Nome e cognome" value={name} onChange={e=>setName(e.target.value)}/>
      <input placeholder="Numero WhatsApp" inputMode="tel" value={phone} onChange={e=>setPhone(e.target.value)}/>
      <p className="small">⚠️ Ultimo passo obbligatorio: dopo la prenotazione dovrai confermare su WhatsApp, altrimenti l'appuntamento non è valido.</p>
      {err&&<p className="err">{err}</p>}
      <button className="btn" disabled={busy||!name.trim()||!phone.trim()} onClick={submit}>
        {busy?"Prenotazione in corso…":"Prenota"}</button>
      <button className="btn ghost" onClick={()=>setStep(2)}>Indietro</button>
    </section>}

    {step===4 && <section className="card">
      <h2>Ultimo passo obbligatorio 💬</h2>
      <p>La tua prenotazione è <b>in attesa di conferma WhatsApp</b>. Tocca il pulsante verde e invia il messaggio già pronto allo studio: solo così l'appuntamento sarà confermato.</p>
      <p>{servicesLabel} · {dayLabel(date)} alle {fmt(slot)}–{fmt(slot+totalDuration)}</p>
      <a className="btn wa" href={waLink(msg)} target="_blank" rel="noreferrer" onClick={confirmWa}>
        Conferma su WhatsApp</a>
    </section>}

    {step===5 && <section className="card">
      <h2 className="ok">Appuntamento confermato! 🌸</h2>
      <p>{servicesLabel} · {dayLabel(date)} alle {fmt(slot)}–{fmt(slot+totalDuration)}<br/>Ti aspettiamo da GB Beauty Atelier.</p>
      <button className="btn ghost" onClick={()=>location.reload()}>Nuova prenotazione</button>
    </section>}
  </main>;
}
