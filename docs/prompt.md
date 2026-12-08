Insert the following animation for the website take the snippet as an example:
```html
<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Emanuele &amp; Licia — Il Nostro Matrimonio</title>
  <meta name="description" content="Siete invitati al matrimonio di Emanuele e Licia. Apri la busta per scoprire tutti i dettagli.">
  <link rel="canonical" href="https://www.emanuelelicia.it/">

  <!-- Anteprima elegante quando condividi il link su WhatsApp / Social -->
  <meta property="og:title" content="Emanuele &amp; Licia — Invito di Matrimonio">
  <meta property="og:description" content="Clicca sul sigillo per aprire il nostro invito di matrimonio.">
  <meta property="og:url" content="https://www.emanuelelicia.it/">
  <meta property="og:type" content="website">

  <!-- Font eleganti da Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Montserrat:wght@300;400;500&display=swap" rel="stylesheet">

  <style>
    :root {
      --bg-color: #f4f1ea;
      --envelope-main: #fdfbf7;
      --envelope-shadow: #eae4d7;
      --envelope-inner: #e3dccd;
      --teal-wax: #004d4d;
      --teal-wax-light: #006666;
      --teal-wax-dark: #003333;
      --gold-accent: #b89758;
      --text-dark: #2c2c2c;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      background-color: var(--bg-color);
      font-family: 'Cormorant Garamond', serif;
      color: var(--text-dark);
      overflow-x: hidden;
    }

    body.locked {
      overflow: hidden;
      height: 100vh;
    }

    /* ================= SCHERMATA INTRO (BUSTA) ================= */
    .intro-overlay {
      position: fixed;
      inset: 0;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      background-color: var(--bg-color);
      background-image: radial-gradient(#dcd6c8 0.5px, transparent 0.5px);
      background-size: 20px 20px;
      padding: 20px;
      transition: opacity 0.9s ease, transform 0.9s cubic-bezier(0.4, 0, 0.2, 1), visibility 0.9s;
    }

    .intro-overlay.fade-out {
      opacity: 0;
      transform: scale(1.06);
      visibility: hidden;
      pointer-events: none;
    }

    .hint-text {
      margin-bottom: 40px;
      font-family: 'Montserrat', sans-serif;
      font-size: 0.85rem;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: var(--teal-wax);
      opacity: 0.85;
      transition: opacity 0.4s ease;
      text-align: center;
    }

    .intro-overlay.opening .hint-text {
      opacity: 0;
    }

    .envelope-wrapper {
      position: relative;
      width: 340px;
      height: 230px;
      perspective: 1200px;
      cursor: pointer;
      transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1);
    }

    .envelope-wrapper:not(.open):hover {
      transform: translateY(-4px);
    }

    .envelope {
      position: relative;
      width: 100%;
      height: 100%;
      background-color: var(--envelope-inner);
      border-radius: 4px;
      box-shadow: 0 20px 45px rgba(0, 40, 40, 0.14);
    }

    .invitation-card {
      position: absolute;
      left: 5%;
      bottom: 10px;
      width: 90%;
      height: 92%;
      background-color: #ffffff;
      border: 1px solid rgba(184, 151, 88, 0.3);
      padding: 24px 20px;
      text-align: center;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
      z-index: 2;
      transition: transform 0.9s cubic-bezier(0.34, 1.35, 0.64, 1) 0.45s,
                  box-shadow 0.8s ease 0.45s;
    }

    .invitation-card::before {
      content: '';
      position: absolute;
      inset: 8px;
      border: 1px solid rgba(0, 77, 77, 0.2);
      pointer-events: none;
    }

    .card-subtitle {
      font-family: 'Montserrat', sans-serif;
      font-size: 0.65rem;
      letter-spacing: 2.5px;
      text-transform: uppercase;
      color: var(--teal-wax);
      margin-bottom: 10px;
    }

    .card-names {
      font-size: 1.9rem;
      font-weight: 400;
      line-height: 1.1;
      margin-bottom: 8px;
    }

    .card-names span {
      display: block;
      font-style: italic;
      font-size: 1.3rem;
      color: var(--gold-accent);
    }

    .card-date {
      font-size: 1rem;
      letter-spacing: 1px;
      color: #555;
      margin-top: 8px;
      border-top: 1px solid #eee;
      padding-top: 8px;
      width: 75%;
    }

    .pocket {
      position: absolute;
      inset: 0;
      z-index: 3;
      pointer-events: none;
      overflow: hidden;
      border-radius: 4px;
    }

    .pocket::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      border-style: solid;
      border-width: 115px 0 115px 175px;
      border-color: transparent transparent transparent var(--envelope-main);
    }

    .pocket::after {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      border-style: solid;
      border-width: 115px 175px 115px 0;
      border-color: transparent var(--envelope-main) transparent transparent;
    }

    .pocket-bottom {
      position: absolute;
      bottom: 0;
      left: 0;
      border-style: solid;
      border-width: 0 170px 130px 170px;
      border-color: transparent transparent #f9f6ef transparent;
      z-index: 4;
      pointer-events: none;
    }

    .top-flap {
      position: absolute;
      top: 0;
      left: 0;
      border-style: solid;
      border-width: 135px 170px 0 170px;
      border-color: var(--envelope-shadow) transparent transparent transparent;
      transform-origin: top center;
      z-index: 5;
      transition: transform 0.75s cubic-bezier(0.4, 0, 0.2, 1),
                  z-index 0s linear 0.35s;
    }

    /* Sigillo in ceralacca verde petrolio con monogramma E&L */
    .wax-seal {
      position: absolute;
      top: 112px;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 58px;
      height: 58px;
      z-index: 6;
      background: radial-gradient(circle at 35% 35%, var(--teal-wax-light), var(--teal-wax) 60%, var(--teal-wax-dark) 100%);
      border-radius: 48% 52% 55% 45% / 46% 54% 46% 54%;
      box-shadow: 0 6px 12px rgba(0, 35, 35, 0.35),
                  inset 0 2px 4px rgba(255, 255, 255, 0.25),
                  inset 0 -3px 6px rgba(0, 20, 20, 0.6);
      display: flex;
      justify-content: center;
      align-items: center;
      transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.35s ease;
    }

    .wax-seal::before {
      content: '';
      position: absolute;
      width: 42px;
      height: 42px;
      border-radius: 50%;
      border: 1.5px solid rgba(0, 25, 25, 0.45);
    }

    .wax-monogram {
      font-style: italic;
      font-size: 1.15rem;
      font-weight: 600;
      color: rgba(235, 225, 200, 0.9);
      user-select: none;
    }

    .envelope-wrapper:not(.open):hover .wax-seal {
      transform: translate(-50%, -50%) scale(1.07);
    }

    /* Stato aperto */
    .envelope-wrapper.open {
      cursor: default;
      transform: translateY(65px);
    }

    .envelope-wrapper.open .wax-seal {
      opacity: 0;
      transform: translate(-50%, -50%) scale(1.25) rotate(12deg);
    }

    .envelope-wrapper.open .top-flap {
      transform: rotateX(180deg);
      z-index: 1;
    }

    .envelope-wrapper.open .invitation-card {
      transform: translateY(-135px) scale(1.05);
      box-shadow: 0 15px 35px rgba(0, 40, 40, 0.15);
      z-index: 4;
    }

    /* ================= CONTENUTO DEL SITO EMANUELE & LICIA ================= */
    .wedding-site {
      opacity: 0;
      transform: translateY(15px);
      transition: opacity 1s ease 0.2s, transform 1s ease 0.2s;
    }

    .wedding-site.visible {
      opacity: 1;
      transform: translateY(0);
    }

    nav.top-nav {
      position: sticky;
      top: 0;
      z-index: 100;
      background-color: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(6px);
      border-bottom: 1px solid rgba(0, 77, 77, 0.1);
      padding: 16px 20px;
      display: flex;
      justify-content: center;
      gap: 28px;
    }

    nav.top-nav a {
      font-family: 'Montserrat', sans-serif;
      font-size: 0.72rem;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: var(--teal-wax);
      text-decoration: none;
      transition: color 0.3s ease;
    }

    nav.top-nav a:hover {
      color: var(--gold-accent);
    }

    header.hero-section {
      min-height: 88vh;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      padding: 60px 20px;
      background-color: #ffffff;
      border-bottom: 1px solid rgba(0, 77, 77, 0.12);
    }

    .hero-tag {
      font-family: 'Montserrat', sans-serif;
      font-size: 0.75rem;
      letter-spacing: 3px;
      text-transform: uppercase;
      color: var(--teal-wax);
      margin-bottom: 16px;
    }

    .hero-title {
      font-size: clamp(2.8rem, 6vw, 4.6rem);
      font-weight: 400;
      color: var(--text-dark);
      margin-bottom: 16px;
    }

    .hero-title span {
      color: var(--gold-accent);
      font-style: italic;
    }

    .hero-details {
      font-size: 1.35rem;
      color: #555;
      max-width: 520px;
      line-height: 1.6;
      margin-bottom: 32px;
    }

    .btn-rsvp {
      display: inline-block;
      padding: 14px 34px;
      background-color: var(--teal-wax);
      color: #ffffff;
      text-decoration: none;
      font-family: 'Montserrat', sans-serif;
      font-size: 0.75rem;
      letter-spacing: 2px;
      text-transform: uppercase;
      border-radius: 2px;
      transition: background-color 0.3s ease;
    }

    .btn-rsvp:hover {
      background-color: var(--teal-wax-light);
    }

    .info-section {
      max-width: 860px;
      margin: 0 auto;
      padding: 80px 20px;
      text-align: center;
    }

    .info-section h2 {
      font-size: 2.3rem;
      font-weight: 400;
      color: var(--teal-wax);
      margin-bottom: 16px;
    }

    .divider {
      width: 60px;
      height: 1px;
      background-color: var(--gold-accent);
      margin: 0 auto 36px;
    }

    .cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 24px;
      margin-top: 20px;
    }

    .event-card {
      background-color: #ffffff;
      padding: 36px 24px;
      border: 1px solid rgba(0, 77, 77, 0.12);
      border-radius: 4px;
    }

    .event-card h3 {
      font-size: 1.6rem;
      font-weight: 400;
      color: var(--teal-wax);
      margin-bottom: 10px;
    }

    .event-card p {
      font-size: 1.15rem;
      line-height: 1.6;
      color: #555;
    }

    footer {
      background-color: var(--teal-wax);
      color: rgba(255, 255, 255, 0.85);
      text-align: center;
      padding: 32px 20px;
      font-family: 'Montserrat', sans-serif;
      font-size: 0.75rem;
      letter-spacing: 1.5px;
    }

    @media (min-width: 480px) {
      .envelope-wrapper { width: 400px; height: 260px; }
      .pocket::before { border-width: 130px 0 130px 205px; }
      .pocket::after { border-width: 130px 205px 130px 0; }
      .pocket-bottom { border-width: 0 200px 145px 200px; }
      .top-flap { border-width: 150px 200px 0 200px; }
      .wax-seal { top: 128px; width: 64px; height: 64px; }
      .wax-seal::before { width: 46px; height: 46px; }
      .envelope-wrapper.open .invitation-card { transform: translateY(-155px) scale(1.05); }
    }
  </style>
</head>
<body class="locked">

  <!-- 1. SCHERMATA INIZIALE CON BUSTA (E&L) -->
  <div class="intro-overlay" id="introOverlay">
    <p class="hint-text">Clicca sul sigillo per aprire l'invito</p>

    <div class="envelope-wrapper" id="envelopeWrapper" role="button" tabindex="0" aria-label="Apri invito di matrimonio di Emanuele e Licia">
      <div class="envelope">
        <div class="invitation-card">
          <p class="card-subtitle">Ci sposiamo</p>
          <h2 class="card-names">Emanuele <span>&amp;</span> Licia</h2>
          <p class="card-date">[Inserisci la Data]</p>
        </div>

        <div class="pocket"></div>
        <div class="pocket-bottom"></div>
        <div class="top-flap"></div>

        <div class="wax-seal">
          <span class="wax-monogram">E&amp;L</span>
        </div>
      </div>
    </div>
  </div>

  <!-- 2. CONTENUTO DEL SITO WWW.EMANUELELICIA.IT -->
  <main class="wedding-site" id="weddingSite">
    <nav class="top-nav">
      <a href="#evento">L'Evento</a>
      <a href="#rsvp">Conferma Presenza</a>
    </nav>

    <header class="hero-section">
      <p class="hero-tag">Annunciamo il nostro matrimonio</p>
      <h1 class="hero-title">Emanuele <span>&amp;</span> Licia</h1>
      <p class="hero-details">
        Siamo felici di invitarvi a celebrare con noi questo giorno speciale.<br>
        <strong>[Giorno, Mese e Anno — Ore 00:00]</strong>
      </p>
      <a href="#rsvp" class="btn-rsvp">Conferma la tua presenza</a>
    </header>

    <section class="info-section" id="evento">
      <h2>I Dettagli della Giornata</h2>
      <div class="divider"></div>
      <div class="cards-grid">
        <div class="event-card">
          <h3>La Cerimonia</h3>
          <p>
            <strong>Ore [00:00]</strong><br>
            [Nome Chiesa o Comune]<br>
            [Indirizzo e Città]
          </p>
        </div>
        <div class="event-card">
          <h3>Il Ricevimento</h3>
          <p>
            <strong>A seguire</strong><br>
            [Nome Villa / Location]<br>
            [Indirizzo e Città]
          </p>
        </div>
      </div>
    </section>

    <section class="info-section" id="rsvp" style="padding-top: 0;">
      <h2>Conferma Presenza</h2>
      <div class="divider"></div>
      <p style="font-size: 1.2rem; color: #555; margin-bottom: 24px;">
        Vi chiediamo gentilmente di darci conferma entro il <strong>[Data limite RSVP]</strong>.
      </p>
      <!-- Puoi collegare qui un form o un link diretto a WhatsApp -->
      <a href="https://wa.me/[NumeroTelefono]?text=Ciao%20Emanuele%20e%20Licia!%20Confermiamo%20con%20piacere%20la%20nostra%20presenza%20al%20matrimonio." class="btn-rsvp" target="_blank" rel="noopener">
        Conferma su WhatsApp
      </a>
    </section>

    <footer>
      Emanuele &amp; Licia • www.emanuelelicia.it
    </footer>
  </main>

  <script>
    const introOverlay = document.getElementById('introOverlay');
    const envelopeWrapper = document.getElementById('envelopeWrapper');
    const weddingSite = document.getElementById('weddingSite');
    let isOpened = false;

    function startExperience() {
      if (isOpened) return;
      isOpened = true;

      introOverlay.classList.add('opening');
      envelopeWrapper.classList.add('open');

      setTimeout(() => {
        introOverlay.classList.add('fade-out');
        weddingSite.classList.add('visible');
        document.body.classList.remove('locked');
      }, 1750);
    }

    envelopeWrapper.addEventListener('click', startExperience);
    envelopeWrapper.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        startExperience();
      }
    });
  </script>
</body>
</html>
```