# 🎬 Kinero - Ecosistema Digitale per Cinema e Audiovisivo

Landing page ufficiale di Kinero con design minimalista, palette scura e accenti verdi (#2ED47A).

## 🚀 Deploy su GitHub Pages

### STEP 1: Crea il Repository su GitHub

1. Vai su **https://github.com/new**
2. Nome repository: `kinero.io` (importante: stesso nome del dominio)
3. Seleziona **"Public"**
4. **NON** spuntare "Add README" o altri file
5. Clicca **"Create repository"**

### STEP 2: Carica i File

#### Metodo A - Via Browser (più semplice):

1. Nella pagina del repository, clicca **"uploading an existing file"**
2. Trascina **TUTTI** i file e cartelle di questo progetto
3. Scrivi "Initial commit" come messaggio
4. Clicca **"Commit changes"**

#### Metodo B - Via Git (se hai Git installato):

```bash
git init
git add .
git commit -m "Initial commit - Kinero landing page"
git branch -M main
git remote add origin https://github.com/TUO-USERNAME/kinero.io.git
git push -u origin main
```

### STEP 3: Attiva GitHub Pages

1. Nel repository, vai su **Settings** → **Pages**
2. Sotto "Build and deployment":
   - Source: Seleziona **"GitHub Actions"**
3. Il workflow si avvierà automaticamente
4. Aspetta 2-3 minuti
5. Il sito sarà disponibile su: `https://TUO-USERNAME.github.io/kinero.io/`

### STEP 4: Collega il Dominio kinero.io

1. Sempre in **Settings** → **Pages**
2. Sotto "Custom domain", inserisci: `kinero.io`
3. Clicca **"Save"**
4. Aspetta che GitHub verifichi il dominio (alcuni secondi)

### STEP 5: Configura i DNS del Dominio

Vai sul pannello di controllo del tuo provider di domini (dove hai comprato kinero.io) e aggiungi questi record DNS:

#### Record A (per kinero.io):
```
Tipo: A
Nome: @ (oppure lascia vuoto o "kinero.io")
Valore 1: 185.199.108.153
Valore 2: 185.199.109.153
Valore 3: 185.199.110.153
Valore 4: 185.199.111.153
TTL: 3600 (o automatico)
```

**IMPORTANTE:** Devi aggiungere TUTTI e 4 gli indirizzi IP. Alcuni provider ti fanno aggiungere 4 record A separati, altri ti permettono di inserire più valori nello stesso record.

#### Record CNAME (per www.kinero.io):
```
Tipo: CNAME
Nome: www
Valore: TUO-USERNAME.github.io
TTL: 3600 (o automatico)
```

Sostituisci `TUO-USERNAME` con il tuo username GitHub.

### STEP 6: Attiva HTTPS

1. Torna su GitHub → **Settings** → **Pages**
2. Attendi che il DNS si propaghi (10-60 minuti)
3. Spunta **"Enforce HTTPS"**

✅ **FATTO!** Il sito sarà live su https://kinero.io

---

## 🔄 Come Aggiornare il Sito

Quando fai modifiche al codice:

### Via Browser:
1. Vai sul repository GitHub
2. Naviga nel file da modificare
3. Clicca l'icona della matita (Edit)
4. Fai le modifiche
5. Clicca **"Commit changes"**
6. Il sito si aggiornerà automaticamente in 2-3 minuti

### Via Git:
```bash
git add .
git commit -m "Descrizione modifiche"
git push
```

---

## 🛠️ Sviluppo Locale

Se vuoi testare il sito sul tuo PC prima di pubblicarlo:

### Installazione:
```bash
npm install
```

### Avvia server di sviluppo:
```bash
npm run dev
```

Il sito sarà disponibile su `http://localhost:5173`

### Build per produzione:
```bash
npm run build
```

I file ottimizzati saranno nella cartella `dist/`

---

## 📋 Struttura del Progetto

```
kinero.io/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions per deploy automatico
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   └── LandingPage.tsx # Landing page principale
│   │   ├── App.tsx
│   │   └── routes.ts
│   └── styles/
│       ├── index.css
│       ├── theme.css
│       └── fonts.css
├── package.json
├── vite.config.ts
└── README.md
```

---

## 🎨 Design System

- **Font:** Satoshi/Inter
- **Colore primario:** #2ED47A (Verde Kinero)
- **Background:** #111111 (Nero)
- **Testo secondario:** #8C8C8C (Grigio)
- **Stile:** Minimalista, scuro, elegante

---

## 🆘 Problemi Comuni

### Il sito mostra 404
- Verifica che il workflow sia completato (GitHub → Actions)
- Controlla che GitHub Pages sia attivato su **GitHub Actions** (non su branch)

### Il dominio non funziona
- Verifica i DNS con: https://dnschecker.org/#A/kinero.io
- Aspetta fino a 48 ore per la propagazione completa (di solito 2-6 ore)
- Controlla di aver inserito TUTTI e 4 gli IP per il record A

### HTTPS non si attiva
- Aspetta che il DNS sia propagato completamente
- Verifica che il dominio custom sia salvato correttamente
- Prova a rimuovere e ri-aggiungere il dominio custom

### Modifiche non visibili
- GitHub Actions impiega 2-3 minuti per il deploy
- Svuota la cache del browser (Ctrl+F5 su Windows, Cmd+Shift+R su Mac)

---

## 📞 Contatti

- Email: hello@kinero.io
- Sito: https://kinero.io

---

## 📄 Licenza

© 2025 Kinero Ecosystem. All rights reserved.
