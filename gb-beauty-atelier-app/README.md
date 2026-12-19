# GB Beauty Atelier — Prenotazioni online

Sito di prenotazione pubblicabile su internet, identico nel funzionamento e nello
stile al prototipo creato in Muse: le clienti scelgono servizio, giorno e ora
libera; lo slot prenotato sparisce per le altre; la conferma su WhatsApp verso
lo studio (346 858 8539) è obbligatoria; l'agenda è privata e protetta da password.

Stack: **Next.js** (sito) + **Supabase** (database gratuito) + **Vercel**
(pubblicazione gratuita). Costo: **0 €/mese** con il link gratuito di Vercel.

---

## Cosa serve (una sola volta, circa 20 minuti)

1. Un account **Supabase** gratuito → https://supabase.com
2. Un account **Vercel** gratuito → https://vercel.com
3. (Consigliato) Un account **GitHub** gratuito → https://github.com
   per caricare il codice e collegarlo a Vercel.

## Passo 1 — Crea il database su Supabase

1. Vai su https://supabase.com → **Start your project** → registrati (va bene
   anche con Google).
2. **New project**: nome `gb-beauty-atelier`, scegli una password per il
   database (salvala), regione **Frankfurt (eu-central-1)** o la più vicina.
3. Attendi circa 2 minuti che il progetto sia pronto.
4. Nel menu a sinistra apri **SQL Editor** → **New query**.
5. Apri il file `supabase/schema.sql` di questo progetto, copia tutto il
   contenuto, incollalo nell'editor e premi **Run**. Deve dire "Success".
6. Vai in **Project Settings → API** e copia due valori:
   - **Project URL** (tipo `https://abcd1234.supabase.co`)
   - **service_role key** (la chiave segreta: non condividerla mai in pubblico)

## Passo 2 — Metti il codice su GitHub

1. Registrati su https://github.com se non hai un account.
2. **New repository**: nome `gb-beauty-atelier`, privato o pubblico a scelta.
3. Carica tutti i file di questa cartella nel repository
   (pulsante **uploading an existing file**, trascina i file).
   Non caricare mai un file `.env.local` con le chiavi vere.

## Passo 3 — Pubblica su Vercel

1. Vai su https://vercel.com → registrati **con GitHub** (così sono già collegati).
2. **Add New → Project** → importa il repository `gb-beauty-atelier`.
3. Prima di premere Deploy, apri **Environment Variables** e inserisci:

   | Nome | Valore |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | il Project URL copiato da Supabase |
   | `SUPABASE_SERVICE_ROLE_KEY` | la service_role key di Supabase |
   | `AGENDA_PASSWORD` | una password a scelta per l'agenda privata |
   | `NEXT_PUBLIC_WHATSAPP_NUMBER` | `393468588539` |

4. Premi **Deploy** e attendi circa 1 minuto.
5. Vercel ti dà il link pubblico, tipo
   `https://gb-beauty-atelier.vercel.app` — **questo è il link da condividere**.

## Passo 4 — Collega il link a WhatsApp Business e Instagram

- **WhatsApp Business**: Strumenti attività → Profilo → inserisci il link come
  sito web. Poi Strumenti attività → Messaggio di benvenuto, con testo:
  "Ciao! Per prenotare il tuo appuntamento scegli giorno e ora qui: [link]"
- **Instagram**: Modifica profilo → Link → incolla il link di prenotazione.

## Come si usa

- **Clienti**: aprono il link, scelgono servizio → giorno → ora libera,
  inseriscono nome e numero, poi devono toccare il pulsante verde e inviare
  il messaggio WhatsApp già pronto allo studio. Senza quel passaggio la
  prenotazione resta "in attesa" e non è confermata.
- **Estetista (agenda privata)**: apri `https://IL-TUO-LINK/agenda`, inserisci
  la password scelta (`AGENDA_PASSWORD`). Vedi le prenotazioni con stato
  "In attesa WhatsApp" o "Confermata", puoi annullare (lo slot torna libero)
  e impostare giorni speciali: fascia libera ridotta oppure giorno chiuso.

## Già impostato nel codice

- 29 servizi in 7 categorie (Sguardo, Beauty, Trucco Semipermanente PMU,
  Mani e Piedi, Benessere, Hair) con durate e prezzi del listino.
  Make up sposa e capelli sono "su richiesta" via WhatsApp.
- Orari: lun 9–13, mar–ven 9–19, sab 9–14, domenica chiuso.
- Eccezioni già inserite: 22/12/2026 solo 12–15; 23–24/12 completo;
  25–27/12 chiuso; 28/12 12–19; 29/12 14–19; 30/12–3/1 chiuso;
  4/1 9–17; 5/1 14–19; 12/1 9–13 e 17–19; 13/1 9–13; 14/1 dalle 13;
  20/1 dalle 11:30; 23/1 completo. Si modificano in `lib/data.js`
  oppure dall'agenda (sezione "Giorni speciali").

## Modifiche future

- Servizi, prezzi, orari: file `lib/data.js`. Dopo la modifica, ricarica il
  file su GitHub: Vercel ripubblica da solo in circa un minuto.
- Dominio personalizzato (es. `gb-beauty-atelier.it`, circa 10–15 €/anno):
  su Vercel, Project → Settings → Domains, e segui le istruzioni.

## Provare in locale (facoltativo)

```bash
npm install
cp .env.example .env.local   # poi inserisci i valori veri
npm run dev                  # apri http://localhost:3000
```

Senza variabili Supabase il sito gira in modalità demo: le prenotazioni
restano solo in memoria e si perdono al riavvio. Per l'uso vero servono
Supabase e le variabili d'ambiente qui sopra.

## Note oneste

- I promemoria WhatsApp automatici il giorno prima **non** sono inclusi:
  WhatsApp li fa inviare solo tramite servizi ufficiali a pagamento per
  messaggio. La conferma obbligatoria della cliente, invece, funziona già.
- La password agenda è una protezione semplice, adatta a un piccolo studio:
  non condividerla e non usare la stessa password di altri account.
