/*
 * ╔══════════════════════════════════════════════════════════╗
 * ║         CAFÉ ZEITLOS – BILDER KONFIGURATION              ║
 * ╠══════════════════════════════════════════════════════════╣
 * ║  Hier können alle Bilder der Website geändert werden.    ║
 * ║                                                          ║
 * ║  So geht's:                                              ║
 * ║  1. Foto direkt in den Hauptordner legen                 ║
 * ║  2. Dateiname unten eintragen, z.B.:  "mein.jpg"         ║
 * ║  3. Speichern – fertig!                                  ║
 * ║                                                          ║
 * ║  Platzhalter erkennen:                                   ║
 * ║  Felder mit PLATZHALTER zeigen ein graues Vorschaubild.  ║
 * ║  Einfach den Wert durch "DATEINAME.jpg" ersetzen.        ║
 * ╚══════════════════════════════════════════════════════════╝
 */

/* ── Platzhalter-Bild (wird angezeigt, bis ein echtes Foto eingetragen wird) ── */
const PLATZHALTER = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400">' +
  '<rect width="600" height="400" fill="#E0CEAD" rx="12"/>' +
  '<text x="300" y="170" text-anchor="middle" font-family="Arial,sans-serif" font-size="52" fill="#C9A84C">📷</text>' +
  '<text x="300" y="230" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" fill="#7B5A3C" font-weight="bold">Foto hier einfügen</text>' +
  '<text x="300" y="260" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" fill="#b8a090">→ Datei in den Hauptordner legen</text>' +
  '<text x="300" y="280" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" fill="#b8a090">→ Pfad unten in bilder.js eintragen</text>' +
  '</svg>'
);

/* ═══════════════════════════════════════════════════════════
   BILDER KONFIGURATION – hier ändern
   ═══════════════════════════════════════════════════════════ */
const CAFE_BILDER = {

  // ── HERO (Großes Hintergrundbild auf der Startseite) ─────────────────────
  //    Empfehlung: Ein schönes Atmosphären-/Café-Foto im Querformat
  hero_hintergrund: "1.jpg",

  // ── ÜBER UNS SEKTION ─────────────────────────────────────────────────────
  //    Großes Bild links  (z.B. Innenraum, Außenbereich)
  ueber_uns_gross:  "2.jpg",
  //    Kleines Akzentbild unten rechts  (z.B. Kaffeedetail, Latte Art)
  ueber_uns_klein:  "9.jpg",

  // ── GALERIE (6 befüllte + 1 Platzhalter) ─────────────────────────────────
  galerie_1:  "3.jpg",
  galerie_2:  "4.jpg",
  galerie_3:  "5.jpg",
  galerie_4:  "6.jpg",
  galerie_5:  "7.jpg",
  galerie_6:  "8.jpg",
  galerie_7:  PLATZHALTER,   // ← "DATEINAME.jpg" eintragen

  // ── INSTAGRAM-GRID (6 quadratische Bilder) ───────────────────────────────
  //    Alle sechs Felder mit eigenen Fotos befüllen
  instagram_1: "insta1.jpg",
  instagram_2: "insta2.jpg",
  instagram_3: "insta3.jpg",
  instagram_4: "insta4.jpg",
  instagram_5: "insta5.jpg",
  instagram_6: "insta6.jpg",

};

/* ── Bilder automatisch einsetzen (nicht ändern) ── */
function setBild(selector, url) {
  const el = document.querySelector(selector);
  if (el && url) el.src = url;
}

document.addEventListener('DOMContentLoaded', () => {

  // Über-uns
  setBild('.about-img-main',   CAFE_BILDER.ueber_uns_gross);
  setBild('.about-img-accent', CAFE_BILDER.ueber_uns_klein);

  // Galerie
  const galerie = document.querySelectorAll('.gallery-item img');
  const galBilder = [
    CAFE_BILDER.galerie_1, CAFE_BILDER.galerie_2, CAFE_BILDER.galerie_3,
    CAFE_BILDER.galerie_4, CAFE_BILDER.galerie_5, CAFE_BILDER.galerie_6,
    CAFE_BILDER.galerie_7
  ];
  galerie.forEach((img, i) => { if (galBilder[i]) img.src = galBilder[i]; });

  // Instagram-Grid
  const igBilder = [
    CAFE_BILDER.instagram_1, CAFE_BILDER.instagram_2, CAFE_BILDER.instagram_3,
    CAFE_BILDER.instagram_4, CAFE_BILDER.instagram_5, CAFE_BILDER.instagram_6
  ];
  document.querySelectorAll('.ig-item img').forEach((img, i) => {
    if (igBilder[i]) img.src = igBilder[i];
  });

  // Hero-Hintergrundbild
  const hero = document.querySelector('.hero');
  if (hero && CAFE_BILDER.hero_hintergrund) {
    hero.style.backgroundImage =
      `linear-gradient(135deg, rgba(18,5,0,0.82) 0%, rgba(44,26,14,0.78) 40%, rgba(92,46,16,0.72) 70%, rgba(139,74,42,0.65) 100%), url('${CAFE_BILDER.hero_hintergrund}')`;
    hero.style.backgroundSize     = 'cover';
    hero.style.backgroundPosition = 'center';
  }
});
