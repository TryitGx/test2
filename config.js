/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║        CAFÉ ZEITLOS – ZENTRALE KONFIGURATION                  ║
 * ╠═══════════════════════════════════════════════════════════════╣
 * ║                                                               ║
 * ║   ✏️  E-MAIL HIER ÄNDERN  ↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓   ║
 * ║                                                               ║
 * ║   Nur diese eine Datei bearbeiten –                           ║
 * ║   die E-Mail wird automatisch auf ALLEN Seiten übernommen.    ║
 * ║                                                               ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

const CAFE_CONFIG = {

  // ════════════════════════════════════════════════════
  //  ✏️  E-MAIL HIER ÄNDERN  ↓
  // ════════════════════════════════════════════════════
  email: "cafezeitlos91@gmail.com",
  // ════════════════════════════════════════════════════

};

/* ── E-Mail automatisch in alle Seiten einsetzen (nicht ändern) ── */
document.addEventListener('DOMContentLoaded', () => {
  const mail = CAFE_CONFIG.email;

  // Alle mailto-Links aktualisieren
  document.querySelectorAll('a[href^="mailto:"]').forEach(a => {
    a.href = 'mailto:' + mail;
    // Falls der sichtbare Text eine E-Mail-Adresse ist, auch diesen ersetzen
    if (a.textContent.trim().includes('@')) {
      a.textContent = mail;
    }
  });
});
