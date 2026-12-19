export const STUDIO = { name: "GB Beauty Atelier", whatsapp: "393468588539" };
// Orari settimanali in minuti dalla mezzanotte. 0=domenica ... 6=sabato. null=chiuso.
export const WEEK_HOURS = { 0:null, 1:[540,780], 2:[540,1140], 3:[540,1140], 4:[540,1140], 5:[540,1140], 6:[540,840] };
// Eccezioni datate: windows = finestre libere; [] = chiuso/completo.
export const DEFAULT_OVERRIDES = {
  "2026-12-22": [[720,900]],
  "2026-12-23": [], "2026-12-24": [],
  "2026-12-25": [], "2026-12-26": [], "2026-12-27": [],
  "2026-12-28": [[720,1140]],
  "2026-12-29": [[840,1140]],
  "2026-12-30": [], "2026-12-31": [],
  "2027-01-01": [], "2027-01-02": [], "2027-01-03": [],
  "2027-01-04": [[540,1020]],
  "2027-01-05": [[840,1140]],
  "2027-01-12": [[540,780],[1020,1140]],
  "2027-01-13": [[540,780]],
  "2027-01-14": [[780,1140]],
  "2027-01-20": [[690,1140]],
  "2027-01-23": []
};
const S=(id,category,name,duration,price,extra={})=>({id,category,name,duration,price,...extra});
export const SERVICES = [
  S("extension-ciglia","Sguardo","Extension ciglia",120,50),
  S("laminazione-ciglia","Sguardo","Laminazione ciglia",60,40),
  S("laminazione-sopracciglia","Sguardo","Laminazione sopracciglia",40,30),
  S("epilazione-sopracciglia","Sguardo","Epilazione sopracciglia",30,10),
  S("tinta-sopracciglia","Sguardo","Tinta sopracciglia",30,20),
  S("dep-gamba-totale","Beauty","Depilazione gamba totale",60,35),
  S("dep-mezza-gamba","Beauty","Depilazione mezza gamba",30,18),
  S("dep-inguine-totale","Beauty","Depilazione inguine totale",30,20),
  S("dep-inguine-parziale","Beauty","Depilazione inguine parziale",30,15),
  S("dep-braccia","Beauty","Depilazione braccia",30,25),
  S("gemme-dentali","Beauty","Gemme dentali",60,50,{fromPrice:true}),
  S("armocromia","Beauty","Armocromia",90,100,{fromPrice:true}),
  S("makeup-eventi","Beauty","Make up eventi",60,50,{fromPrice:true}),
  S("makeup-sposa","Beauty","Make up sposa (2 prove + evento)",0,250,{fromPrice:true,onRequest:true}),
  S("pmu-sopracciglia","Trucco Semipermanente (PMU)","PMU Sopracciglia",180,200,{note:"Ritocco 100 €"}),
  S("pmu-labbra","Trucco Semipermanente (PMU)","PMU Labbra",180,200,{note:"Ritocco 100 €"}),
  S("infracigliare","Trucco Semipermanente (PMU)","Infracigliare / Eyeliner",120,100,{note:"Ritocco 60 €"}),
  S("manicure-semipermanente","Mani e Piedi","Manicure semipermanente",80,25),
  S("manicure-gel","Mani e Piedi","Manicure gel",120,35),
  S("ricostruzione-unghie","Mani e Piedi","Ricostruzione unghie",140,50),
  S("pedicure-estetica","Mani e Piedi","Pedicure estetica",75,25),
  S("pedicure-curativa","Mani e Piedi","Pedicure curativa",75,35),
  S("mass-rilassante-30","Benessere","Massaggio rilassante 30 min",30,40),
  S("mass-rilassante-60","Benessere","Massaggio rilassante 60 min",60,60),
  S("mass-antistress-30","Benessere","Massaggio antistress 30 min",30,40),
  S("mass-antistress-60","Benessere","Massaggio antistress 60 min",60,60),
  S("mass-linfodrenante-30","Benessere","Massaggio linfodrenante 30 min",30,40),
  S("mass-linfodrenante-60","Benessere","Massaggio linfodrenante 60 min",60,60),
  S("capelli","Hair","Piega e servizi capelli (con Pamela Hairstyle)",0,0,{onRequest:true})
];
export const CATEGORIES = [...new Set(SERVICES.map(s=>s.category))];
