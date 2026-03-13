# 📊 SETUP GOOGLE SHEET - GUIDA COMPLETA

## 🎯 PASSO 1: Crea il Google Sheet

1. Vai su [Google Sheets](https://sheets.google.com)
2. Crea un nuovo foglio vuoto
3. **Rinominalo "Kinero - Pre-iscrizioni"**
4. Nella **riga 1** (header), scrivi queste colonne:
   - A1: `Timestamp`
   - B1: `Email`
   - C1: `Nome`
   - D1: `Cognome`
   - E1: `Professione`

---

## 🔧 PASSO 2: Crea lo Script (VERSIONE CORRETTA)

1. Nel foglio, vai su **Estensioni → Apps Script**
2. **Cancella tutto** il codice esistente
3. **Copia e incolla** questo codice:

```javascript
function doPost(e) {
  try {
    // Log per debug
    Logger.log('Request ricevuta');
    Logger.log(JSON.stringify(e));
    
    // Apri il foglio usando l'ID (più affidabile)
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheets()[0]; // Prende il primo foglio
    
    // Estrai i parametri
    const email = e.parameter.email || '';
    const nome = e.parameter.nome || '';
    const cognome = e.parameter.cognome || '';
    const professione = e.parameter.professione || '';
    
    Logger.log('Parametri: ' + email + ', ' + nome + ', ' + cognome + ', ' + professione);
    
    // Aggiungi la riga
    sheet.appendRow([
      new Date(),
      email,
      nome,
      cognome,
      professione
    ]);
    
    Logger.log('Riga aggiunta con successo');
    
    // Invia email (opzionale, commentato per il test iniziale)
    try {
      MailApp.sendEmail({
        to: "hello@kinero.io",
        subject: "Nuova pre-iscrizione Kinero",
        body: "Nome: " + nome + " " + cognome + "\nEmail: " + email + "\nProfessione: " + professione
      });
      Logger.log('Email inviata');
    } catch (mailError) {
      Logger.log('Errore invio email: ' + mailError.toString());
      // Non blocchiamo se l'email fallisce
    }
    
    return ContentService
      .createTextOutput(JSON.stringify({ success: true, message: 'Dati salvati' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    Logger.log('ERRORE: ' + error.toString());
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'OK', method: 'GET' }))
    .setMimeType(ContentService.MimeType.JSON);
}

// Funzione di test manuale
function testScript() {
  const testData = {
    parameter: {
      email: 'test@kinero.io',
      nome: 'Mario',
      cognome: 'Rossi',
      professione: 'Regista'
    }
  };
  
  const result = doPost(testData);
  Logger.log(result.getContent());
}
```

4. **Salva** il progetto (chiamalo "Kinero Form Handler")
5. **Clicca su "Esegui"** (▶️) e seleziona `testScript` per testarlo
6. **Autorizza** lo script quando richiesto
7. **Controlla** che nel foglio appaia una riga di test

---

## 🚀 PASSO 3: Deploy

1. Clicca su **Deploy → New deployment**
2. Clicca sull'icona ingranaggio ⚙️ → **Web app**
3. Configura:
   - **Description**: "Kinero Pre-iscrizioni v1"
   - **Execute as**: **Me** (il tuo account)
   - **Who has access**: **Anyone** ⚠️ IMPORTANTE!
4. Clicca **Deploy**
5. **Copia l'URL** che termina con `/exec`

---

## ✅ PASSO 4: Testa

L'URL sarà già inserito nel codice. Prova il form e:
1. Compila i campi
2. Invia
3. Controlla il Google Sheet
4. Controlla i log in Apps Script (View → Executions)

---

## 🐛 DEBUG

Se non funziona:
1. In Apps Script, vai su **View → Executions**
2. Guarda gli errori nei log
3. Verifica che il deployment sia "Anyone"
4. Verifica che il foglio abbia gli header nella riga 1