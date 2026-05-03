# Café Zeitlos – Website

Vollständige Multi-Page Website für das **Café Zeitlos**, Karlsbader Str. 17, 61169 Friedberg (Hessen).

## Dateistruktur

```
cafe-zeitlos-website/
├── index.html          Startseite
├── speisekarte.html    Speisekarte
├── kontakt.html        Öffnungszeiten & Anfahrt
├── reservierung.html   Tischreservierung
├── impressum.html      Impressum (§ 5 TMG)
├── datenschutz.html    Datenschutzerklärung (DSGVO)
├── agb.html            Allgemeine Geschäftsbedingungen
├── style.css           Globales Stylesheet
├── script.js           Globales JavaScript
└── README.md           Diese Datei
```

## Vor dem Deployment – ToDo-Liste

### 1. Pflichtangaben ergänzen (Impressum)
- `impressum.html` öffnen und `[Inhabername / Firmenbezeichnung eintragen]` ersetzen
- USt-ID eintragen (beim zuständigen Finanzamt erfragen)

### 2. EmailJS einrichten (Reservierungsformular)
1. Kostenloser Account auf [https://www.emailjs.com](https://www.emailjs.com) erstellen
2. E-Mail-Service hinzufügen: Gmail-Konto `hier.cafezeitlos@gmail.com` verbinden
3. E-Mail-Template erstellen mit folgenden Variablen:
   - `{{from_name}}`, `{{from_email}}`, `{{phone}}`
   - `{{date}}`, `{{time}}`, `{{guests}}`, `{{occasion}}`, `{{notes}}`
4. In `reservierung.html` ersetzen:
   - `YOUR_PUBLIC_KEY` → Ihren EmailJS Public Key
5. In `script.js` ersetzen:
   - `'SERVICE_ID'` → Ihre Service ID
   - `'TEMPLATE_ID'` → Ihre Template ID

### 3. Bilder ersetzen (optional)
Die Website verwendet derzeit lizenzfreie Bilder von Unsplash.
Für echte Café-Fotos:
- Eigene Fotos hochladen (z. B. in Unterordner `img/`)
- Alle `src="https://images.unsplash.com/..."` in den HTML-Dateien durch eigene Pfade ersetzen

### 4. Google Maps (optional)
Für eine präzisere Karte mit offiziellem Place-Marker:
1. Google Maps Platform API-Key anlegen (https://console.cloud.google.com)
2. Maps Embed API aktivieren
3. In `kontakt.html` den `<iframe src="...">` durch die offizielle Embed-URL ersetzen:
   ```
   https://www.google.com/maps/embed/v1/place?key=IHR_API_KEY&q=Café+Zeitlos+Friedberg&zoom=16
   ```

## Deployment

### Option A: Statisches Hosting (empfohlen)
Den gesamten Ordner `cafe-zeitlos-website/` hochladen auf:
- **Netlify**: Drag & Drop auf [netlify.com/drop](https://app.netlify.com/drop)
- **Vercel**: `vercel deploy` im Ordner
- **GitHub Pages**: Repository erstellen, Dateien pushen, Pages aktivieren
- **Strato / All-Inkl**: Per FTP in `public_html/` hochladen

### Option B: Webhosting per FTP
1. FTP-Client (z. B. FileZilla) öffnen
2. Mit Hosting-Server verbinden (Zugangsdaten vom Anbieter)
3. Alle Dateien in `public_html/` oder `www/` hochladen
4. Domain auf den Ordner zeigen lassen

## Technische Details

| Merkmal | Details |
|---|---|
| Sprache | HTML5, CSS3, Vanilla JavaScript |
| Fonts | Playfair Display + Inter (Google Fonts CDN) |
| Animationen | AOS (Animate on Scroll, CDN) |
| Formular | EmailJS (CDN) |
| Bilder | Unsplash (CDN, lizenzfrei) |
| Karte | Google Maps Embed (kostenlos, kein API-Key für Basis-Embed) |
| Responsive | Mobile, Tablet, Desktop |
| DSGVO | Cookie-Banner, Datenschutzseite, keine Tracking-Cookies |

## Kontakt & Support

Café Zeitlos  
Karlsbader Straße 17, 61169 Friedberg (Hessen)  
Tel.: 06031 – 96 49078  
E-Mail: hier.cafezeitlos@gmail.com  
Instagram: @cafezeitlos_fb
