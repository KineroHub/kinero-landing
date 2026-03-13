# 🚀 ISTRUZIONI RAPIDE PER DEPLOY SU GITHUB PAGES

## ✅ COSA FARE ADESSO (5 MINUTI)

### STEP 1: Scarica tutti i file da Figma Make

Nell'interfaccia di Figma Make dove stai leggendo questo:
- Cerca il pulsante **"Share"** o **"Export"** in alto a destra
- Clicca e seleziona **"Download code"** o **"Export project"**
- Salva il file ZIP sul tuo PC
- **Estrai tutto** in una cartella (es: `C:\Users\TuoNome\Desktop\kinero-project`)

---

### STEP 2: Crea un account GitHub (se non ce l'hai)

1. Vai su **https://github.com/signup**
2. Inserisci email, password, username
3. Verifica l'email
4. **ANNOTA IL TUO USERNAME** (ti servirà dopo)

---

### STEP 3: Crea il repository

1. Vai su **https://github.com/new**
2. **Nome repository:** `kinero.io` (esattamente così, minuscolo)
3. **Visibilità:** Public ✅
4. **NON** spuntare nulla (README, .gitignore, ecc.)
5. Clicca **"Create repository"**

---

### STEP 4: Carica i file

Nella pagina che si apre:

1. Clicca sul link blu **"uploading an existing file"**
2. Apri la cartella dove hai estratto i file
3. **Seleziona TUTTI i file e cartelle** (Ctrl+A)
4. **Trascinali** nell'area grigia su GitHub
5. ⏳ Aspetta che carichi (può durare 1-2 minuti)
6. In basso, scrivi: `Initial commit`
7. Clicca **"Commit changes"** (verde)

⏳ **Aspetta che finisca il caricamento**

---

### STEP 5: Attiva GitHub Pages

1. Nel repository, clicca **"Settings"** (in alto)
2. Nel menu a sinistra, clicca **"Pages"**
3. Sotto "Build and deployment":
   - **Source:** Seleziona **"GitHub Actions"**
4. Aspetta 5 secondi, la pagina si aggiorna
5. Vedrai scritto "Your site is live at..." → **Copia questo link!**

---

### STEP 6: Aspetta il primo deploy

1. Clicca su **"Actions"** (in alto nel repository)
2. Vedrai un workflow in esecuzione (cerchio giallo che gira)
3. ⏳ **Aspetta 2-3 minuti** che diventi verde ✅
4. Quando è verde, il sito è online!
5. Clicca sul link che hai copiato prima per vederlo

Il tuo sito sarà tipo: `https://TUO-USERNAME.github.io/kinero.io/`

---

### STEP 7: Collega il dominio kinero.io

Torna su **Settings** → **Pages**

1. Sotto **"Custom domain"**, scrivi: `kinero.io`
2. Clicca **"Save"**
3. GitHub ti dirà: **"DNS check in progress"** (è normale)

---

### STEP 8: Configura i DNS

Vai sul sito dove hai comprato **kinero.io** (GoDaddy, Namecheap, Aruba, Register.it, ecc.)

**Trova la sezione DNS** (può chiamarsi: DNS Settings, Gestione DNS, DNS Management, Zone DNS)

#### Aggiungi questi record:

**Per kinero.io (4 record A):**

```
Tipo: A    Nome: @    Valore: 185.199.108.153    TTL: 3600
Tipo: A    Nome: @    Valore: 185.199.109.153    TTL: 3600
Tipo: A    Nome: @    Valore: 185.199.110.153    TTL: 3600
Tipo: A    Nome: @    Valore: 185.199.111.153    TTL: 3600
```

**IMPORTANTE:** Devi aggiungere TUTTI e 4! Alcuni provider ti fanno creare 4 record separati, altri ti permettono di mettere più IP nello stesso record.

**Per www.kinero.io (1 record CNAME):**

```
Tipo: CNAME    Nome: www    Valore: TUO-USERNAME.github.io    TTL: 3600
```

**Sostituisci `TUO-USERNAME` con il tuo username GitHub!**

**Salva tutto!**

---

### STEP 9: Aspetta e verifica

⏳ **Aspetta 10-60 minuti** per la propagazione DNS (di solito 20 minuti)

**Verifica lo stato del DNS:**
- Vai su: https://dnschecker.org/#A/kinero.io
- Quando vedi i 4 IP di GitHub in tutto il mondo → È propagato! ✅

**Torna su GitHub:**
1. Settings → Pages
2. Quando vedi **"DNS check successful"** → Perfetto!
3. Spunta **"Enforce HTTPS"** (può metterci qualche minuto)

---

### STEP 10: VAI SU KINERO.IO! 🎉

Apri il browser e vai su:
- **https://kinero.io**
- **https://www.kinero.io**

🎬 **IL TUO SITO È LIVE!** 🚀

---

## 🔄 AGGIORNARE IL SITO IN FUTURO

Quando vuoi fare modifiche:

**Via Browser (più facile):**
1. Vai sul repository GitHub
2. Trova il file da modificare (es: `src/app/components/LandingPage.tsx`)
3. Clicca l'icona della matita ✏️
4. Fai le modifiche
5. Scorri in basso e clicca **"Commit changes"**
6. Aspetta 2-3 minuti → Il sito si aggiorna automaticamente!

**Via Upload:**
1. Vai sul repository
2. Clicca **"Add file"** → **"Upload files"**
3. Trascina i file modificati
4. Commit
5. Aspetta 2-3 minuti → Fatto!

---

## 🆘 PROBLEMI?

### Il sito mostra 404
→ Vai su **Actions** e verifica che il workflow sia completato (verde ✅)

### Il dominio kinero.io non funziona
→ Controlla i DNS su https://dnschecker.org/#A/kinero.io
→ Aspetta fino a 24 ore (di solito 1-2 ore)
→ Verifica di aver messo TUTTI e 4 gli IP

### Non riesco a caricare i file
→ Verifica che il repository sia "Public"
→ Prova a usare Chrome o Edge invece di altri browser

### HTTPS non si attiva
→ Aspetta che il DNS sia completamente propagato
→ Rimuovi e ri-aggiungi il custom domain
→ Riprova dopo 1 ora

---

## 📞 Hai ancora problemi?

Scrivi a: **hello@kinero.io**

---

**BUON DEPLOY! 🚀🎬**
