/* ============================================================
   El adviento de Mony · Lógica de la app
   ------------------------------------------------------------
   PERSONALIZA AQUÍ: cambia estos datos si quieres ajustar nombres.
   ============================================================ */

const CONFIG = {
  herName: 'Mony',
  yourName: 'Lalo',              // <-- tu nombre, para la firma de la carta
  songs: {
    yourLove: '',               // <-- pega aquí el link de YouTube/Spotify de "Your Love"
    lunaDeZoe: ''               // <-- pega aquí el link de "Luna de Zoe"
  },
  nicknames: [
    'mi amor', 'nobia', 'nobiecita', 'mi niña', 'mi niña linda',
    'mi princesita', 'mi ojitos lindos', 'mi bonita', 'preciosa'
  ],
  togetherSince: new Date(2026, 3, 27),   // 27 de abril de 2026 (mes 3 = abril)
  birthday: { month: 5, day: 11 },        // 11 de junio (mes 5 = junio)
  storageKey: 'adviento-mony-v1'
};

/* ------------------------------------------------------------
   Ilustraciones SVG hechas a mano (sin imágenes externas)
   ------------------------------------------------------------ */
const ART = {
  heart: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <path d="M100 145C100 145 30 102 30 62c0-18 13-30 30-30 13 0 25 8 40 24 15-16 27-24 40-24 17 0 30 12 30 30 0 40-70 83-70 83Z" fill="#ff6f91"/>
    <path d="M57 43c-8 2-13 9-13 17 0 8 5 16 12 23" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".65"/>
    <path d="M100 145C100 145 30 102 30 62c0-18 13-30 30-30 13 0 25 8 40 24 15-16 27-24 40-24 17 0 30 12 30 30 0 40-70 83-70 83Z" fill="none" stroke="#d81e5b" stroke-width="3" opacity=".35"/>
    <g transform="translate(38,28) scale(.35)"><path d="M100 145C100 145 30 102 30 62c0-18 13-30 30-30 13 0 25 8 40 24 15-16 27-24 40-24 17 0 30 12 30 30 0 40-70 83-70 83Z" fill="#ffb3c8"/></g>
    <g transform="translate(160,36) scale(.28)"><path d="M100 145C100 145 30 102 30 62c0-18 13-30 30-30 13 0 25 8 40 24 15-16 27-24 40-24 17 0 30 12 30 30 0 40-70 83-70 83Z" fill="#e63946"/></g>
    <g transform="translate(150,120)"><path d="M0 -8 Q1 -1 8 0 Q1 1 0 8 Q-1 1 -8 0 Q-1 -1 0 -8Z" fill="#ffd23f"/></g>
    <g transform="translate(44,118)"><path d="M0 -6 Q1 -1 6 0 Q1 1 0 6 Q-1 1 -6 0 Q-1 -1 0 -6Z" fill="#ffd23f"/></g>
  </svg>`,

  roses: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 152Q54 110 62 74M100 152Q100 104 100 66M140 152Q146 110 138 74" stroke="#5e9b6b" stroke-width="4" fill="none" stroke-linecap="round"/>
    <ellipse cx="46" cy="110" rx="16" ry="8" fill="#74b57f" transform="rotate(-28 46 110)"/>
    <ellipse cx="154" cy="112" rx="16" ry="8" fill="#74b57f" transform="rotate(28 154 112)"/>
    <ellipse cx="88" cy="126" rx="14" ry="7" fill="#5e9b6b" transform="rotate(-20 88 126)"/>
    <g transform="translate(62,60)"><circle r="27" fill="#ffc0d4"/><circle r="19" fill="#ff9dbd"/><path d="M0 -17C10 -17 17 -9 17 0 17 10 9 17 0 17-10 17-17 9-17 0-17-9-9-17 0-17Z" fill="#ff7fa7"/><path d="M-8 -6Q0 -14 9 -5Q3 3 -4 7" stroke="#ffe3ed" stroke-width="3" fill="none" stroke-linecap="round"/></g>
    <g transform="translate(100,48)"><circle r="30" fill="#e63946"/><circle r="21" fill="#c9184a"/><circle r="12" fill="#e63946"/><path d="M-9 -4Q0 -14 10 -4" stroke="#ffb3bd" stroke-width="3" fill="none" stroke-linecap="round"/></g>
    <g transform="translate(138,60)"><circle r="26" fill="#fff4f6"/><circle r="18" fill="#ffe3ea"/><circle r="10" fill="#fff"/><path d="M-8 -5Q1 -13 9 -4" stroke="#ffc0d4" stroke-width="3" fill="none" stroke-linecap="round"/></g>
    <g transform="translate(96,148)"><path d="M0 -7 Q1 -1 7 0 Q1 1 0 7 Q-1 1 -7 0 Q-1 -1 0 -7Z" fill="#ffd23f"/></g>
  </svg>`,

  takis: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <path d="M62 22h76l12 122H50Z" fill="#e63946"/>
    <path d="M62 22h76l3 24H59Z" fill="#b71c2e"/>
    <path d="M70 60c22 10 38-10 60 0M68 88c22 10 38-10 60 0M66 116c22 10 38-10 60 0" stroke="#ff8a3d" stroke-width="7" fill="none" stroke-linecap="round"/>
    <text x="100" y="49" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="900" fill="#fff" transform="rotate(-4 100 49)">TAKIS</text>
    <g transform="translate(158,112) rotate(18)"><path d="M0 -16C10 -16 17 -7 17 4 17 15 8 20 0 20-8 20-17 15-17 4-17-7-10-16 0-16Z" fill="#ff6b35"/><path d="M-7 -5Q0 -11 8 -4" stroke="#ffd23f" stroke-width="3" fill="none" stroke-linecap="round"/></g>
    <g transform="translate(40,134) rotate(-22)"><path d="M0 -14C9 -14 15 -6 15 4 15 13 7 18 0 18-7 18-15 13-15 4-15-6-9-14 0-14Z" fill="#ff8a3d"/></g>
  </svg>`,

  music: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="82" r="58" fill="#f3e7ef" stroke="#d81e5b" stroke-width="3"/>
    <circle cx="100" cy="82" r="34" fill="#ffd9e6"/>
    <circle cx="100" cy="82" r="10" fill="#fff"/>
    <g transform="translate(92,46)"><path d="M100 145C100 145 30 102 30 62c0-18 13-30 30-30 13 0 25 8 40 24 15-16 27-24 40-24 17 0 30 12 30 30 0 40-70 83-70 83Z" fill="#d81e5b" transform="scale(.55)"/></g>
    <g transform="translate(148,42)"><path d="M0 0v38" stroke="#d81e5b" stroke-width="5" stroke-linecap="round"/><ellipse cx="-9" cy="39" rx="12" ry="9" fill="#d81e5b" transform="rotate(-18 -9 39)"/><path d="M0 0l20-7v36" stroke="#d81e5b" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="11" cy="30" rx="12" ry="9" fill="#d81e5b" transform="rotate(-18 11 30)"/></g>
    <g transform="translate(30,104)"><path d="M0 0v26" stroke="#ff6f91" stroke-width="4" stroke-linecap="round"/><ellipse cx="-7" cy="27" rx="9" ry="7" fill="#ff6f91"/></g>
  </svg>`,

  grapes: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <path d="M100 44q-10-18-28-20" stroke="#5e9b6b" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M100 44q14-18 32-16-8 18-32 16Z" fill="#74b57f"/>
    <g fill="#a8c94a">
      <circle cx="80" cy="56" r="15"/><circle cx="104" cy="52" r="16"/><circle cx="128" cy="58" r="14"/>
      <circle cx="68" cy="78" r="15"/><circle cx="92" cy="78" r="16"/><circle cx="116" cy="78" r="16"/><circle cx="138" cy="80" r="14"/>
      <circle cx="80" cy="102" r="15"/><circle cx="104" cy="102" r="16"/><circle cx="126" cy="104" r="14"/>
      <circle cx="92" cy="126" r="15"/><circle cx="114" cy="126" r="14"/>
      <circle cx="103" cy="146" r="12"/>
    </g>
    <g fill="#c9e06a" opacity=".8">
      <circle cx="76" cy="51" r="4"/><circle cx="100" cy="47" r="4"/><circle cx="124" cy="53" r="4"/>
      <circle cx="64" cy="73" r="4"/><circle cx="88" cy="73" r="4"/><circle cx="112" cy="73" r="4"/>
    </g>
  </svg>`,

  latte: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 52h80l-11 96H71Z" fill="#fff" stroke="#e9cfd9" stroke-width="3"/>
    <path d="M65 80h70l-6 44H71Z" fill="#c98a51"/>
    <path d="M60 52h80l-3 18H63Z" fill="#f3e2cf"/>
    <path d="M68 48q-6-14 8-18 12-3 12 12" fill="#fff" stroke="#f0dce4" stroke-width="2"/>
    <path d="M84 44q-4-16 11-18 13-1 12 15" fill="#fff"/>
    <path d="M104 44q-2-16 12-15 12 2 11 17" fill="#fff"/>
    <path d="M138 58l24-30" stroke="#e63946" stroke-width="8" stroke-linecap="round"/>
    <path d="M60 48q20-12 40 0t40 0q-2 12-20 12H80q-18 0-20-12Z" fill="#fff" stroke="#f0dce4" stroke-width="2"/>
    <text x="100" y="104" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#fff">CAJETA</text>
    <text x="100" y="120" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="700" fill="#fff">LATTE</text>
    <text x="100" y="136" text-anchor="middle" font-family="Arial, sans-serif" font-size="8" fill="#fff">AVENA</text>
    <g transform="translate(166,128)"><path d="M0 -8 Q1 -1 8 0 Q1 1 0 8 Q-1 1 -8 0 Q-1 -1 0 -8Z" fill="#ffd23f"/></g>
  </svg>`,

  sunflower: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <path d="M100 100v54" stroke="#5e9b6b" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="76" cy="128" rx="18" ry="9" fill="#74b57f" transform="rotate(-25 76 128)"/>
    <ellipse cx="124" cy="134" rx="18" ry="9" fill="#74b57f" transform="rotate(25 124 134)"/>
    <g fill="#ffd23f">
      <ellipse cx="100" cy="30" rx="13" ry="26"/>
      <ellipse cx="100" cy="30" rx="13" ry="26" transform="rotate(45 100 70)"/>
      <ellipse cx="100" cy="30" rx="13" ry="26" transform="rotate(90 100 70)"/>
      <ellipse cx="100" cy="30" rx="13" ry="26" transform="rotate(135 100 70)"/>
      <ellipse cx="100" cy="30" rx="13" ry="26" transform="rotate(180 100 70)"/>
      <ellipse cx="100" cy="30" rx="13" ry="26" transform="rotate(225 100 70)"/>
      <ellipse cx="100" cy="30" rx="13" ry="26" transform="rotate(270 100 70)"/>
      <ellipse cx="100" cy="30" rx="13" ry="26" transform="rotate(315 100 70)"/>
    </g>
    <circle cx="100" cy="70" r="25" fill="#8b5a2b"/>
    <circle cx="100" cy="70" r="17" fill="#6f4420"/>
    <g fill="#ffd23f"><circle cx="92" cy="64" r="2"/><circle cx="104" cy="62" r="2"/><circle cx="110" cy="72" r="2"/><circle cx="96" cy="76" r="2"/><circle cx="88" cy="72" r="2"/></g>
  </svg>`,

  piggy: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="92" rx="62" ry="52" fill="#ffb3c8"/>
    <path d="M62 48q-12-22 4-26 12-2 16 18" fill="#ff9ab3"/>
    <path d="M138 48q12-22-4-26-12-2-16 18" fill="#ff9ab3"/>
    <ellipse cx="100" cy="104" rx="26" ry="19" fill="#ff8fad"/>
    <ellipse cx="91" cy="104" rx="4" ry="6" fill="#d81e5b"/><ellipse cx="109" cy="104" rx="4" ry="6" fill="#d81e5b"/>
    <circle cx="74" cy="78" r="5" fill="#4a2337"/><circle cx="126" cy="78" r="5" fill="#4a2337"/>
    <circle cx="72" cy="76" r="2" fill="#fff"/><circle cx="124" cy="76" r="2" fill="#fff"/>
    <ellipse cx="58" cy="92" rx="9" ry="5" fill="#ff8fad" opacity=".8"/><ellipse cx="142" cy="92" rx="9" ry="5" fill="#ff8fad" opacity=".8"/>
    <g transform="translate(150,40) rotate(18)"><path d="M0 -10L14 -16 10 0 14 16 0 10-14 16-10 0-14-16Z" fill="#e63946"/><circle cx="0" cy="0" r="5" fill="#ff6f91"/></g>
  </svg>`,

  office: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <rect x="22" y="14" width="156" height="90" rx="11" fill="#3d3d46"/>
    <rect x="30" y="22" width="140" height="72" rx="5" fill="#eef3f7"/>
    <text x="100" y="52" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="900" fill="#2f6aa8">THE OFFICE</text>
    <path d="M100 80C100 80 84 70 84 60c0-6 4-10 9-10 4 0 7 2 9 6 2-4 5-6 9-6 6 0 9 4 9 10 0 10-20 20-20 20Z" fill="#ff6f91"/>
    <rect x="90" y="104" width="20" height="11" fill="#3d3d46"/>
    <rect x="68" y="115" width="64" height="7" rx="3" fill="#3d3d46"/>
    <g transform="translate(52,128)">
      <path d="M-16-12h32l-3 28h-26Z" fill="#fff" stroke="#d81e5b" stroke-width="2.5"/>
      <path d="M16-8c13 0 13 15 0 15" stroke="#fff" stroke-width="5" fill="none"/>
      <text x="0" y="8" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="800" fill="#d81e5b">JIM</text>
    </g>
    <g transform="translate(148,128)">
      <path d="M-16-12h32l-3 28h-26Z" fill="#fff" stroke="#4a86c9" stroke-width="2.5"/>
      <path d="M16-8c13 0 13 15 0 15" stroke="#fff" stroke-width="5" fill="none"/>
      <text x="0" y="8" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="800" fill="#4a86c9">PAM</text>
    </g>
    <g transform="translate(100,139)"><path d="M0 14C0 14-22 0-22-12c0-6 4-10 9-10 5 0 9 2 13 7 4-5 8-7 13-7 5 0 9 4 9 10 0 12-22 26-22 26Z" fill="#ff6f91"/></g>
  </svg>`,

  tacos: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="134" rx="78" ry="13" fill="#f3e7ef"/>
    <ellipse cx="100" cy="131" rx="68" ry="10" fill="#fff" stroke="#e8d3dc" stroke-width="2"/>
    <g transform="translate(44,62) rotate(-9)">
      <path d="M-38 32a38 38 0 0 1 76 0Z" fill="#eab83f" stroke="#d19a2b" stroke-width="2"/>
      <path d="M-33 29a33 33 0 0 1 66 0Z" fill="#fff0b8"/>
      <path d="M-29 27a29 29 0 0 1 58 0Z" fill="#7cb342"/>
      <path d="M-24 25a24 24 0 0 1 48 0Z" fill="#a1887f"/>
      <circle cx="-12" cy="14" r="6" fill="#e63946"/><circle cx="9" cy="17" r="5" fill="#e63946"/>
      <path d="M-6 6q6-5 12 0" stroke="#fff8e1" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g>
    <g transform="translate(100,50)">
      <path d="M-38 32a38 38 0 0 1 76 0Z" fill="#eab83f" stroke="#d19a2b" stroke-width="2"/>
      <path d="M-33 29a33 33 0 0 1 66 0Z" fill="#fff0b8"/>
      <path d="M-29 27a29 29 0 0 1 58 0Z" fill="#7cb342"/>
      <path d="M-24 25a24 24 0 0 1 48 0Z" fill="#a1887f"/>
      <circle cx="-14" cy="14" r="6" fill="#e63946"/><circle cx="11" cy="16" r="5" fill="#e63946"/>
      <path d="M-4 5q6-5 12 0" stroke="#fff8e1" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g>
    <g transform="translate(156,62) rotate(9)">
      <path d="M-38 32a38 38 0 0 1 76 0Z" fill="#eab83f" stroke="#d19a2b" stroke-width="2"/>
      <path d="M-33 29a33 33 0 0 1 66 0Z" fill="#fff0b8"/>
      <path d="M-29 27a29 29 0 0 1 58 0Z" fill="#7cb342"/>
      <path d="M-24 25a24 24 0 0 1 48 0Z" fill="#a1887f"/>
      <circle cx="-9" cy="14" r="6" fill="#e63946"/><circle cx="12" cy="17" r="5" fill="#e63946"/>
      <path d="M-8 6q6-5 12 0" stroke="#fff8e1" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g>
    <g transform="translate(100,148)"><path d="M0 -7 Q1 -1 7 0 Q1 1 0 7 Q-1 1 -7 0 Q-1 -1 0 -7Z" fill="#ffd23f"/></g>
  </svg>`,

  cake: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <path d="M46 92h108l-10 54H56Z" fill="#ffd9e6"/>
    <path d="M46 92q14-16 28 0t28 0 28 0 28 0" fill="#fff" stroke="#ffb3c8" stroke-width="3"/>
    <path d="M56 120q22 12 44 0t44 0" stroke="#e63946" stroke-width="5" fill="none" stroke-linecap="round"/>
    <g stroke="#e63946" stroke-width="4" stroke-linecap="round"><path d="M74 72v-16M100 70V52M126 72V56"/></g>
    <g fill="#ffd23f"><ellipse cx="74" cy="54" rx="4" ry="7"/><ellipse cx="100" cy="50" rx="4" ry="7"/><ellipse cx="126" cy="58" rx="4" ry="7"/></g>
    <circle cx="100" cy="110" r="11" fill="#fff"/><text x="100" y="115" text-anchor="middle" font-family="Georgia" font-size="12" font-weight="700" fill="#d81e5b">11</text>
    <g transform="translate(34,44)"><path d="M0 -7 Q1 -1 7 0 Q1 1 0 7 Q-1 1 -7 0 Q-1 -1 0 -7Z" fill="#ff6f91"/></g>
    <g transform="translate(168,50)"><path d="M0 -6 Q1 -1 6 0 Q1 1 0 6 Q-1 1 -6 0 Q-1 -1 0 -6Z" fill="#ff6f91"/></g>
  </svg>`,

  lily: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <path d="M100 152V84M62 152q6-40 30-62M138 152q-6-40-30-62" stroke="#5e9b6b" stroke-width="4" fill="none" stroke-linecap="round"/>
    <ellipse cx="70" cy="132" rx="18" ry="8" fill="#74b57f" transform="rotate(-25 70 132)"/>
    <ellipse cx="132" cy="138" rx="18" ry="8" fill="#74b57f" transform="rotate(25 132 138)"/>
    <g transform="translate(100,58)">
      <ellipse cx="0" cy="-25" rx="11" ry="24" fill="#fff" stroke="#f0dce4" stroke-width="1.5"/>
      <ellipse cx="0" cy="-25" rx="11" ry="24" fill="#fff" stroke="#f0dce4" stroke-width="1.5" transform="rotate(60)"/>
      <ellipse cx="0" cy="-25" rx="11" ry="24" fill="#fff" stroke="#f0dce4" stroke-width="1.5" transform="rotate(120)"/>
      <ellipse cx="0" cy="-25" rx="11" ry="24" fill="#ffeaf0" stroke="#f0dce4" stroke-width="1.5" transform="rotate(180)"/>
      <ellipse cx="0" cy="-25" rx="11" ry="24" fill="#fff" stroke="#f0dce4" stroke-width="1.5" transform="rotate(240)"/>
      <ellipse cx="0" cy="-25" rx="11" ry="24" fill="#fff" stroke="#f0dce4" stroke-width="1.5" transform="rotate(300)"/>
      <circle r="9" fill="#ffd23f"/>
      <g fill="#e6a800"><circle cx="-5" cy="-3" r="2"/><circle cx="5" cy="-2" r="2"/><circle cx="0" cy="5" r="2"/></g>
    </g>
    <g transform="translate(100,150)"><path d="M0 -6 Q1 -1 6 0 Q1 1 0 6 Q-1 1 -6 0 Q-1 -1 0 -6Z" fill="#ffd23f"/></g>
  </svg>`,

  moon: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <path d="M126 24a56 56 0 1 0 34 90A58 58 0 0 1 126 24Z" fill="#ffd23f"/>
    <circle cx="112" cy="70" r="5" fill="#e6a800"/><circle cx="128" cy="98" r="4" fill="#e6a800"/>
    <g transform="translate(46,36)"><path d="M0 -10 Q1 -1 10 0 Q1 1 0 10 Q-1 1 -10 0 Q-1 -1 0 -10Z" fill="#fff" stroke="#ffd23f" stroke-width="1"/></g>
    <g transform="translate(166,54) scale(.7)"><path d="M0 -10 Q1 -1 10 0 Q1 1 0 10 Q-1 1 -10 0 Q-1 -1 0 -10Z" fill="#ffd23f"/></g>
    <g transform="translate(158,120)"><path d="M0 0v30" stroke="#d81e5b" stroke-width="5" stroke-linecap="round"/><ellipse cx="-8" cy="31" rx="11" ry="8" fill="#d81e5b" transform="rotate(-18 -8 31)"/><path d="M0 0l18-6v28" stroke="#d81e5b" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="10" cy="23" rx="11" ry="8" fill="#d81e5b"/></g>
    <g transform="translate(38,124) scale(.6)"><path d="M0 -10 Q1 -1 10 0 Q1 1 0 10 Q-1 1 -10 0 Q-1 -1 0 -10Z" fill="#ffb3c8"/></g>
  </svg>`,

  candy: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(58,64) rotate(-12)"><rect x="-40" y="-26" width="80" height="52" rx="5" fill="#c8102e"/><rect x="-40" y="-26" width="80" height="10" fill="#a30022"/><path d="M-40-7h80M-40 10h80" stroke="#fff" stroke-width="2" opacity=".7"/><text x="0" y="6" text-anchor="middle" font-family="Arial" font-size="14" font-weight="900" fill="#fff">KITKAT</text></g>
    <g transform="translate(142,60) rotate(10)"><rect x="-28" y="-24" width="56" height="48" rx="6" fill="#5b3a8e"/><rect x="-28" y="-24" width="56" height="14" rx="6" fill="#e8c86b"/><text x="0" y="8" text-anchor="middle" font-family="Arial" font-size="9" font-weight="800" fill="#fff">KINDER</text><text x="0" y="18" text-anchor="middle" font-family="Arial" font-size="7" fill="#fff">BUENO</text></g>
    <g transform="translate(100,128) rotate(-4)"><rect x="-46" y="-20" width="92" height="40" rx="5" fill="#e63946"/><rect x="-46" y="-20" width="92" height="9" fill="#ffd23f"/><text x="0" y="8" text-anchor="middle" font-family="Arial" font-size="11" font-weight="900" fill="#fff">CRUNCH KRISPY</text></g>
  </svg>`,

  aguachile: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 84h136c0 38-30 62-68 62S32 122 32 84Z" fill="#fff" stroke="#d9e4d4" stroke-width="3"/>
    <ellipse cx="100" cy="84" rx="68" ry="15" fill="#a8c94a"/>
    <path d="M50 82q22-8 44 2t52-2" stroke="#7ea832" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g fill="#ff9a8a"><path d="M70 78q-8-12 6-16 14 0 12 14-4 10-18 2Z"/><path d="M104 82q-8-12 6-16 14 0 12 14-4 10-18 2Z"/><path d="M132 76q-8-12 6-16 14 0 12 14-4 10-18 2Z"/></g>
    <g fill="#fff" opacity=".8"><circle cx="76" cy="74" r="2"/><circle cx="110" cy="78" r="2"/><circle cx="138" cy="72" r="2"/></g>
    <path d="M62 96q8-6 16 0M92 96q8-6 16 0M122 94q8-6 16 0" stroke="#4e9a4a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g transform="translate(158,54)"><circle r="16" fill="#d6e85f"/><path d="M0-16v32M-16 0h32" stroke="#fff8c4" stroke-width="3"/><circle r="16" fill="none" stroke="#a8c94a" stroke-width="3"/></g>
    <g transform="translate(44,54)"><path d="M0 -14Q8 -4 4 10" stroke="#e63946" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M0 -14Q-4 -6 -2 2" stroke="#4e9a4a" stroke-width="4" fill="none" stroke-linecap="round"/></g>
  </svg>`,

  cocada: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="132" rx="76" ry="14" fill="#f3e7ef"/>
    <ellipse cx="100" cy="129" rx="66" ry="10" fill="#fff" stroke="#eadde3" stroke-width="2"/>
    <g transform="translate(58,96)">
      <path d="M-26 18a26 26 0 0 1 52 0Z" fill="#fffdfb" stroke="#e7d9df" stroke-width="2"/>
      <path d="M-20 16a20 20 0 0 1 40 0Z" fill="#fff" opacity=".85"/>
      <g fill="#dfd0d6"><circle cx="-12" cy="4" r="1.8"/><circle cx="4" cy="1" r="1.8"/><circle cx="14" cy="8" r="1.8"/></g>
    </g>
    <g transform="translate(100,84)">
      <path d="M-32 22a32 32 0 0 1 64 0Z" fill="#fffdfb" stroke="#e7d9df" stroke-width="2"/>
      <path d="M-25 19a25 25 0 0 1 50 0Z" fill="#fff" opacity=".85"/>
      <g fill="#dfd0d6"><circle cx="-15" cy="4" r="2"/><circle cx="2" cy="0" r="2"/><circle cx="18" cy="9" r="2"/></g>
    </g>
    <g transform="translate(142,96)">
      <path d="M-26 18a26 26 0 0 1 52 0Z" fill="#fffdfb" stroke="#e7d9df" stroke-width="2"/>
      <path d="M-20 16a20 20 0 0 1 40 0Z" fill="#fff" opacity=".85"/>
      <g fill="#dfd0d6"><circle cx="-12" cy="4" r="1.8"/><circle cx="4" cy="1" r="1.8"/><circle cx="14" cy="8" r="1.8"/></g>
    </g>
    <g transform="translate(100,150)"><path d="M0 -6 Q1 -1 6 0 Q1 1 0 6 Q-1 1 -6 0 Q-1 -1 0 -6Z" fill="#ffd23f"/></g>
  </svg>`,

  tea: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <path d="M78 24h44v18l10 16v86a10 10 0 0 1-10 10H78a10 10 0 0 1-10-10V58l10-16Z" fill="#ffd9e6" opacity=".85"/>
    <path d="M68 70h64v72H68Z" fill="#f0a860"/>
    <rect x="72" y="38" width="56" height="30" rx="4" fill="#fff" opacity=".85"/>
    <text x="100" y="58" text-anchor="middle" font-family="Arial" font-size="11" font-weight="800" fill="#e63946">FUZE</text>
    <path d="M86 84h28" stroke="#fff" stroke-width="4" opacity=".6" stroke-linecap="round"/>
    <g transform="translate(152,108)"><circle r="20" fill="#ffb347"/><path d="M0-20q16 10 12 24" stroke="#e69230" stroke-width="3" fill="none"/><path d="M0-20l-8-12" stroke="#5e9b6b" stroke-width="4" stroke-linecap="round"/></g>
    <g transform="translate(44,118)"><circle r="15" fill="#ffcf8a"/><path d="M0-15l-6-9" stroke="#5e9b6b" stroke-width="4" stroke-linecap="round"/></g>
  </svg>`,

  chick: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <g transform="rotate(-9 70 85)">
      <rect x="20" y="26" width="98" height="116" rx="7" fill="#fffdf8" stroke="#ded6d2" stroke-width="2"/>
      <text x="69" y="48" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="800" fill="#e63946">POPS PALETAS</text>
      <text x="69" y="74" text-anchor="middle" font-family="Georgia, serif" font-size="19" font-weight="700" fill="#c9184a" transform="rotate(-6 69 74)">Polito</text>
      <text x="69" y="93" text-anchor="middle" font-family="Georgia, serif" font-size="19" font-weight="700" fill="#c9184a" transform="rotate(-6 69 93)">Asado</text>
      <g transform="translate(69,113) scale(.55)">
        <ellipse cx="0" cy="6" rx="20" ry="14" fill="#d2611f"/>
        <circle cx="14" cy="-6" r="10" fill="#d2611f"/>
        <path d="M23-6l11 4-11 4Z" fill="#f2c14e"/>
        <circle cx="17" cy="-9" r="1.8" fill="#3d1a0b"/>
        <path d="M-18 2q-12-8-6-16 7 3 10 10Z" fill="#b44a16"/>
      </g>
      <g stroke="#5a504c" stroke-width="1.4">
        <path d="M104 102v26M108 102v26M112 102v26M116 102v26M120 102v26"/>
      </g>
      <g stroke="#c7bdb8" stroke-width="2"><path d="M36 132h56M36 138h44"/></g>
    </g>
    <path d="M153 84v68" stroke="#fff" stroke-width="9" stroke-linecap="round"/>
    <path d="M153 84v68" stroke="#d7cfc9" stroke-width="2.5" stroke-linecap="round"/>
    <g transform="translate(153,62)">
      <path d="M-27 12c-12-4-18-16-12-27 4-8 13-11 20-7 3-11 14-16 23-10 8 5 10 14 5 21 11 1 17 11 12 20-5 9-17 12-28 9-8-2-15-3-20-6Z" fill="#d2611f"/>
      <path d="M-22 2c-6-8 0-18 9-18 6 0 10 4 12 9" stroke="#ef9a52" stroke-width="5" fill="none" stroke-linecap="round" opacity=".75"/>
      <circle cx="16" cy="-17" r="10" fill="#d2611f"/>
      <path d="M25-18l11 4-11 5Z" fill="#f2c14e"/>
      <circle cx="19" cy="-20" r="2" fill="#3d1a0b"/>
      <path d="M-25-4q-15-9-9-21 9 4 13 13Z" fill="#b44a16"/>
      <path d="M-8 14q14 5 26 0" stroke="#a94412" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g>
  </svg>`,

  kirby: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="96" rx="58" ry="54" fill="#ffb3c8"/>
    <ellipse cx="100" cy="70" rx="58" ry="34" fill="#ffc4d5"/>
    <path d="M56 128q-18 10-16 22 12 6 26-4M144 128q18 10 16 22-12 6-26-4" fill="#e63946"/>
    <ellipse cx="84" cy="82" rx="6" ry="14" fill="#2b3a67"/><ellipse cx="116" cy="82" rx="6" ry="14" fill="#2b3a67"/>
    <ellipse cx="82" cy="78" rx="2.5" ry="5" fill="#fff"/><ellipse cx="114" cy="78" rx="2.5" ry="5" fill="#fff"/>
    <ellipse cx="100" cy="102" rx="7" ry="5" fill="#ff6f91"/>
    <path d="M84 112q16 12 32 0" stroke="#d81e5b" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="62" cy="100" rx="8" ry="5" fill="#ff8fad"/><ellipse cx="138" cy="100" rx="8" ry="5" fill="#ff8fad"/>
    <g transform="translate(158,40)"><path d="M0 -11 Q2 -2 11 0 Q2 2 0 11 Q-2 2 -11 0 Q-2 -2 0 -11Z" fill="#ffd23f"/></g>
  </svg>`,

  chips: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <path d="M58 16h84l12 130H46Z" fill="#e63946"/>
    <path d="M58 16h84l2 22H56Z" fill="#b71c2e"/>
    <path d="M100 32c-18 16-26 30-19 46 5 12 17 14 24 5 9 12 21 7 23-7 2-14-8-29-28-44Z" fill="#ff8a3d"/>
    <path d="M100 46c-9 9-13 17-9 26 4 7 11 7 14 0 6 7 12 3 12-6 0-7-7-15-17-20Z" fill="#ffd23f"/>
    <text x="100" y="106" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" font-weight="900" fill="#fff" transform="rotate(-4 100 106)">FUEGO</text>
    <text x="100" y="126" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#ffe08a">CHIPS</text>
    <path d="M56 138h88" stroke="#fff" stroke-width="3" opacity=".5"/>
    <g transform="translate(166,120) rotate(18)"><path d="M0 -14C12 -14 18 -4 15 7 12 17 2 20-6 15-13 10-16-2-10-9-7-13-3-14 0-14Z" fill="#ff7a3d"/><path d="M-6-3Q2-9 9-3" stroke="#ffd23f" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>
    <g transform="translate(36,134) rotate(-20)"><path d="M0 -13C10 -13 16 -4 13 6 10 15 2 17-5 13-11 9-14-2-8-8-5-12-2-13 0-13Z" fill="#f2c14e"/></g>
  </svg>`,

  calendar: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <rect x="44" y="26" width="112" height="118" rx="10" fill="#fff" stroke="#e8d3dc" stroke-width="3"/>
    <path d="M44 52h112" stroke="#d81e5b" stroke-width="9"/>
    <path d="M74 26v18M126 26v18" stroke="#d81e5b" stroke-width="7" stroke-linecap="round"/>
    <text x="100" y="96" text-anchor="middle" font-family="Georgia" font-size="34" font-weight="700" fill="#d81e5b">27</text>
    <text x="100" y="120" text-anchor="middle" font-family="Arial" font-size="13" font-weight="800" fill="#936d7f">ABRIL 2026</text>
    <g transform="translate(100,142) scale(.35)"><path d="M100 145C100 145 30 102 30 62c0-18 13-30 30-30 13 0 25 8 40 24 15-16 27-24 40-24 17 0 30 12 30 30 0 40-70 83-70 83Z" fill="#ff6f91"/></g>
  </svg>`,

  letter: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <rect x="32" y="42" width="136" height="92" rx="8" fill="#fff" stroke="#e8d3dc" stroke-width="3"/>
    <path d="M32 50l68 50 68-50" stroke="#e8d3dc" stroke-width="3" fill="none"/>
    <path d="M32 130l52-42M168 130l-52-42" stroke="#f2e2e9" stroke-width="2" fill="none"/>
    <g transform="translate(100,92)"><path d="M0 16C0 16-28-2-28-17c0-7 5-12 12-12 6 0 11 3 16 9 5-6 10-9 16-9 7 0 12 5 12 12 0 15-28 33-28 33Z" fill="#d81e5b"/></g>
    <g transform="translate(160,32)"><path d="M0 -8 Q1 -1 8 0 Q1 1 0 8 Q-1 1 -8 0 Q-1 -1 0 -8Z" fill="#ffd23f"/></g>
    <g transform="translate(40,28) scale(.7)"><path d="M0 -8 Q1 -1 8 0 Q1 1 0 8 Q-1 1 -8 0 Q-1 -1 0 -8Z" fill="#ff6f91"/></g>
  </svg>`,

  love: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <text x="100" y="76" text-anchor="middle" font-family="Georgia, serif" font-size="40" font-weight="700" fill="#d81e5b">te amoo</text>
    <path d="M100 145C100 145 34 106 34 68c0-16 12-27 27-27 12 0 23 7 39 22 16-15 27-22 39-22 15 0 27 11 27 27 0 38-66 77-66 77Z" fill="none" stroke="#ff6f91" stroke-width="3" opacity=".7"/>
    <g transform="translate(46,120) scale(.5)"><path d="M100 145C100 145 30 102 30 62c0-18 13-30 30-30 13 0 25 8 40 24 15-16 27-24 40-24 17 0 30 12 30 30 0 40-70 83-70 83Z" fill="#ff6f91"/></g>
    <g transform="translate(154,116) scale(.5)"><path d="M100 145C100 145 30 102 30 62c0-18 13-30 30-30 13 0 25 8 40 24 15-16 27-24 40-24 17 0 30 12 30 30 0 40-70 83-70 83Z" fill="#e63946"/></g>
    <g transform="translate(100,32)"><path d="M0 -8 Q1 -1 8 0 Q1 1 0 8 Q-1 1 -8 0 Q-1 -1 0 -8Z" fill="#ffd23f"/></g>
  </svg>`,

  finale: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(100,84)"><path d="M0 58C0 58-62 26-62-10c0-18 13-30 30-30 14 0 25 8 32 21 7-13 18-21 32-21 17 0 30 12 30 30 0 36-62 68-62 68Z" fill="#ff6f91"/></g>
    <g transform="translate(38,52)"><path d="M0 -10 Q1 -1 10 0 Q1 1 0 10 Q-1 1 -10 0 Q-1 -1 0 -10Z" fill="#ffd23f"/></g>
    <g transform="translate(162,46)"><path d="M0 -8 Q1 -1 8 0 Q1 1 0 8 Q-1 1 -8 0 Q-1 -1 0 -8Z" fill="#c9b6e4"/></g>
    <g transform="translate(40,124) scale(.45)"><path d="M-38 30a38 38 0 0 1 76 0Z" fill="#f2c14e"/></g>
    <g transform="translate(162,126) scale(.42)"><circle r="30" fill="#ffd23f"/><circle r="18" fill="#8b5a2b"/></g>
    <g transform="translate(100,150)"><path d="M0 -7 Q1 -1 7 0 Q1 1 0 7 Q-1 1 -7 0 Q-1 -1 0 -7Z" fill="#fff"/></g>
  </svg>`,

  lock: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 20v-5a10 10 0 0 1 20 0v5" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="10" y="20" width="28" height="22" rx="6" fill="currentColor"/>
    <circle cx="24" cy="30" r="3.5" fill="#fff"/>
  </svg>`,

  gift: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="19" width="32" height="23" rx="4" fill="#ff6f91"/>
    <rect x="6" y="15" width="36" height="8" rx="3" fill="#d81e5b"/>
    <path d="M24 15c-8-2-12-6-9-10 4-4 9 2 9 10Zm0 0c8-2 12-6 9-10-4-4-9 2-9 10Z" fill="#ffd23f"/>
    <path d="M24 15v27M8 27h32" stroke="#fff" stroke-width="3" opacity=".7"/>
  </svg>`
};

/* Realza cada ilustración con un halo suave y destellitos propios */
let artSeq = 0;
function artHTML(name) {
  const raw = ART[name];
  if (!raw) return '';
  if (name === 'lock' || name === 'gift') return raw;
  const id = `halo${++artSeq}`;
  const open = raw.indexOf('>') + 1;
  const close = raw.lastIndexOf('</svg>');
  const decor = `<defs>
      <radialGradient id="${id}" cx="50%" cy="42%" r="60%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity=".52"/>
        <stop offset="65%" stop-color="#fff0f5" stop-opacity=".3"/>
        <stop offset="100%" stop-color="#ffd9e6" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle cx="100" cy="85" r="70" fill="url(#${id})"/>
    <path d="M26 44q1 5 5 6-4 1-5 6-1-5-5-6 4-1 5-6Z" fill="#ffd23f" opacity=".85"/>
    <path d="M174 122q1 4 4 5-3 1-4 5-1-4-4-5 3-1 4-5Z" fill="#ff6f91" opacity=".7"/>
    <circle cx="168" cy="40" r="2.5" fill="#c9b6e4" opacity=".8"/>
    <circle cx="34" cy="118" r="2" fill="#ff6f91" opacity=".7"/>`;
  return raw.slice(0, open) + decor + raw.slice(open, close) + raw.slice(close);
}

/* ------------------------------------------------------------
   Las 24 sorpresas
   ------------------------------------------------------------ */
const GIFTS = [
  { day: 1, art: 'heart', title: 'Empezamos contigo 💗', coupon: 'Un “te amoo” permanente',
    message: `Mi amor, antes de cualquier regalo quiero empezar por lo único que de verdad importa: decirte que te amoo. Hoy, mañana y el 24 de diciembre. Este calendario es solo una excusa para recordártelo 24 veces. 💗` },
  { day: 2, art: 'roses', title: 'Rosas para mi princesita', coupon: 'Rosas rosas clarito (nada de gerberas 💅)',
    message: `Las rosas rosas clarito me recuerdan a tu forma de ser: suaves, bonitas y que hacen que todo se vea mejor. Las rojas y blancas también, poquito, porque tú sí mereces todo.` },
  { day: 3, art: 'takis', title: 'Takis (muchísimos) 🌶️', coupon: 'Bolsa grande de Takis solo para ti',
    message: `Sé que los Takis te encantan, y a mí me encanta ver cómo te los acabas. Este cupón es para una bolsa grande, puros para ti... bueno, acepto uno si me lo das con esa mirada tuya. 🌶️` },
  { day: 4, art: 'music', title: 'Your Love 🎶', coupon: 'Tu canción, escuchada juntos', song: 'yourLove',
    message: `Esta es tu canción favorita y por eso también ya es mi favorita. Siempre la cantas con esa sonrisa y eso la vuelve especial. Dime cuál es tu parte preferida y la pongo en repeat contigo. 🎶` },
  { day: 5, art: 'grapes', title: 'Uvas verdes 🍇', coupon: 'Caja de uvas verdes (las tuyas, siempre)',
    message: `Tu fruta favorita. Las compré y ya venían con tu nombre... bueno, les puse tu nombre yo. Come una y piensa en que por ti hasta las uvas saben mejor.` },
  { day: 6, art: 'latte', title: 'Cajeta latte frío ☕', coupon: 'Frío, crema batida y leche de avena',
    message: `Frío, con crema batida y leche de avena. Lo pediría mil veces solo para verte sonreír cuando te lo pongo enfrente. Y si te lo tomas conmigo, mejor todavía.` },
  { day: 7, art: 'sunflower', title: 'Girasoles 🌻', coupon: 'Un girasol para tu habitación',
    message: `Los girasoles siempre miran al sol. Yo siempre miro hacia ti. Igual de amarillo, igual de brillante y igual de imposible de no querer.` },
  { day: 8, art: 'piggy', title: 'Cerditos 🐷', coupon: 'Un cerdito de peluche (o varios)',
    message: `Tus animales favoritos. No sé por qué me gustan tanto desde que tú los eliges, pero ahora hasta los cerditos tienen mi aprobación total. jsksjw.` },
  { day: 9, art: 'office', title: 'The Office: tú Pam, yo Jim 📺', coupon: 'Maratón en el sofá (sin Dwight)',
    message: `En esta oficina tú eres Pam, yo soy Jim y el único plan es mirarnos y sonreír como si supiéramos el chiste. Mi engrapadora en gelatina particular eres tú: no la cambio por nada. “That's what she said”, mi amor. 📺` },
  { day: 10, art: 'tacos', title: 'Tacos (otra vez) 🌮', coupon: 'Taquería night, invito yo (obvio)',
    message: `Los tacos aparecen dos veces en tu lista y yo los apunté dos veces. Con salsa, sin cebolla si así los quieres, y conmigo al lado. Siempre.` },
  { day: 11, art: 'cake', title: 'Feliz cumple, mi niña 🎂', coupon: '11 de junio: tu día, siempre',
    message: `Aunque tu cumple ya pasó, aquí lo celebramos también. El mundo tuvo la suerte de conocerte ese día y yo tuve la suerte de encontrarte después. Que nunca te falte una vela que pedir.` },
  { day: 12, art: 'lily', title: 'Lilis 🌸', coupon: 'Lilis blancas y rosadas para ti',
    message: `Las lilis son elegantes y delicadas, como mi niña linda. No sé si te las mereces, pero yo sí quiero dártelas. Y que sepamos que las gerberas quedan fuera de esta casa.` },
  { day: 13, art: 'moon', title: 'Luna de Zoe 🌙', coupon: 'Noche de música: Luna de Zoe', song: 'lunaDeZoe',
    message: `Tu otra canción favorita. La puse con la luna de fondo porque quería que sonara igual de bonita que tú cuando cantas sin darte cuenta.` },
  { day: 14, art: 'candy', title: 'Dulces favoritos 🍫', coupon: 'KitKat + Kinder Bueno + Crunch Krispy',
    message: `Los tres juntos, como los pediste. Si algún día te enojas conmigo, empezaré con estos. No creo que funcione, pero vale el intento.` },
  { day: 15, art: 'aguachile', title: 'Aguachile 🌶️', coupon: 'Aguachile bien picoso, para los dos',
    message: `Tu otro gran amor. Le pongo extra de limón y le digo que es por ti, aunque al final terminen llorándome los dos. Y valdrá la pena.` },
  { day: 16, art: 'cocada', title: 'Cocadas 🥥', coupon: 'Cocadas recién hechas',
    message: `Dulces, blancas y con coco por todas partes. Como tus abrazos, pero comestibles. Guarda una para mí, porfa.` },
  { day: 17, art: 'tea', title: 'Fuze Tea de durazno 🍑', coupon: 'Fuze Tea de durazno bien frío',
    message: `Tu bebida, tu sabor y mi excusa para sentarme contigo un rato. Con hielo, por favor. Y conmigo al lado, mejor.` },
  { day: 18, art: 'chick', title: 'Polito Asado jsksjw 🐔', coupon: 'El palito rojo de la bolsita blanca',
    message: `Sí, exactamente ese: el pollito rojo en su bolsita blanca que dice “Polito Asado”. No es un pollito amarillo, es ese palito que te hace reír desde que lo dijiste. jsksjw. Te compraría la bolsa completa solo por verte pedir uno.` },
  { day: 19, art: 'kirby', title: 'Kirby 🎮', coupon: 'Kirby: el favorito oficial de la casa',
    message: `Pequeño, rosa, come muchísimo y es adorable. O sea, básicamente tú en modo videojuego. Y yo soy el que te cuida, como él.` },
  { day: 20, art: 'chips', title: 'Chips Fuego 🔥', coupon: 'Bolsa de Chips Fuego para los dos',
    message: `Las Chips Fuego, las de verdad, las que pican enserio. No las genéricas: las tuyas. Con Takis y aguachile ya ni preguntes cuál es mi plan favorito contigo. 🔥` },
  { day: 21, art: 'calendar', title: '27 de abril de 2026 💞', coupon: 'Aniversario: todos los 27 de abril',
    message: `Un lunes normal se volvió el día en que empezó mi parte favorita de la historia. Desde ahí, todo ha sido contigo, mi nobiecita.` },
  { day: 22, art: 'letter', title: 'Nobia, nobiecita, mi niña 💌', coupon: 'Apodos exclusivos (solo para ti)',
    message: `Mi amor, mi nobia, mi nobiecita, mi niña, mi niña linda, mi princesita, mi ojitos lindos, mi bonita, preciosa... y los que se me olvidan pero también te los digo.` },
  { day: 23, art: 'love', title: 'Te amoo 💗', coupon: 'Te amoo × infinito',
    message: `Te amoo. Con dos o's porque así lo digo siempre. Te amoo cuando estás feliz, te amoo cuando no, te amoo en mayúsculas y en minúsculas, y te amoo también en silencio.` },
  { day: 24, art: 'finale', title: 'El último regalo (el mejor) 🎁', coupon: 'Tú. Para siempre.',
    message: `Llegamos al final y el mejor regalo sigue siendo el mismo del día 1: tú. Gracias por existir, por ser mi novia, por los takis, por The Office, por tus risas y por dejarme quererte. Te amoo, Mony. Mañana vuelvo a decírtelo. 💗` }
];

const LIKES = [
  ['🌶️', 'Takis'], ['🔥', 'Chips Fuego'], ['🍤', 'Aguachile'], ['🌮', 'Tacos'],
  ['🍇', 'Uvas verdes'], ['🐷', 'Cerditos'], ['📺', 'The Office'], ['🎮', 'Kirby'],
  ['🎶', 'Your Love'], ['🌙', 'Luna de Zoe'], ['☕', 'Cajeta latte'], ['🍑', 'Fuze Tea durazno'],
  ['🥥', 'Cocadas'], ['🍫', 'KitKat / Kinder / Crunch'], ['🐔', 'Polito Asado'], ['🌹', 'Rosas y girasoles']
];

/* ------------------------------------------------------------
   Estado y utilidades
   ------------------------------------------------------------ */
const URL_PARAMS = new URLSearchParams(location.search);
const PREVIEW = URL_PARAMS.has('preview');

/* Modo prueba: ?reset=1 borra el progreso guardado y vuelve a la URL limpia */
if (URL_PARAMS.has('reset')) {
  try { localStorage.removeItem(CONFIG.storageKey); } catch (_) {}
  URL_PARAMS.delete('reset');
  URL_PARAMS.delete('preview');
  const rest = URL_PARAMS.toString();
  location.replace(location.pathname + (rest ? `?${rest}` : ''));
}

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function loadStore() {
  try {
    const raw = localStorage.getItem(CONFIG.storageKey);
    const data = raw ? JSON.parse(raw) : {};
    return {
      opened: Array.isArray(data.opened) ? data.opened : [],
      sound: !!data.sound,
      notify: !!data.notify,
      lastNotify: data.lastNotify || ''
    };
  } catch (_) {
    return { opened: [], sound: false, notify: false, lastNotify: '' };
  }
}
const store = loadStore();

function saveStore() {
  try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(store)); } catch (_) {}
}

function pad(n) { return String(n).padStart(2, '0'); }

function isUnlocked(day) {
  if (PREVIEW) return true;
  const now = new Date();
  return now >= new Date(now.getFullYear(), 11, day, 0, 0, 0, 0);
}

function daysBetween(a, b) {
  const start = new Date(a.getFullYear(), a.getMonth(), a.getDate());
  const end = new Date(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((end - start) / 86400000);
}

function nextBirthday() {
  const now = new Date();
  let d = new Date(now.getFullYear(), CONFIG.birthday.month, CONFIG.birthday.day);
  if (d < new Date(now.getFullYear(), now.getMonth(), now.getDate())) {
    d = new Date(now.getFullYear() + 1, CONFIG.birthday.month, CONFIG.birthday.day);
  }
  return d;
}

function nextAdvent() {
  const now = new Date();
  const d = new Date(now.getFullYear(), 11, 1);
  if (d < new Date(now.getFullYear(), now.getMonth(), now.getDate())) {
    return new Date(now.getFullYear() + 1, 11, 1);
  }
  return d;
}

/* Próxima sorpresa que se desbloquea (día N de diciembre a las 00:00) */
function nextUnlock() {
  const now = new Date();
  const year = now.getFullYear();
  for (let d = 1; d <= 24; d++) {
    const date = new Date(year, 11, d, 0, 0, 0, 0);
    if (date > now) return { date, day: d };
  }
  return { date: new Date(year + 1, 11, 1, 0, 0, 0, 0), day: 1 };
}

function formatDuration(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const mins = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  return `${days}d ${pad(hours)}:${pad(mins)}:${pad(secs)}`;
}

function updateLiveCountdown() {
  const el = $('#count-live');
  if (!el) return;
  if (PREVIEW) { el.textContent = 'Modo prueba: todo abierto 💗'; return; }
  const { date, day } = nextUnlock();
  el.textContent = `Faltan ${formatDuration(date - new Date())} · sorpresa ${pad(day)}`;
}

/* ------------------------------------------------------------
   Render
   ------------------------------------------------------------ */
function renderLikes() {
  const html = LIKES.map(([emoji, name]) => `<span class="chip"><span aria-hidden="true">${emoji}</span> ${name}</span>`).join('');
  $('#likes-chips').innerHTML = html;
  $('#us-chips').innerHTML = html;
}

function renderCounters() {
  const now = new Date();
  const together = daysBetween(CONFIG.togetherSince, now);
  $('#count-together').textContent = together >= 0 ? `${together} días` : 'Pronto...';

  const bday = daysBetween(now, nextBirthday());
  $('#count-birthday').textContent = bday === 0 ? '¡Hoy! 🎉' : `${bday} días`;

  const inAdvent = now.getMonth() === 11 && now.getDate() >= 1 && now.getDate() <= 24;
  if (inAdvent) {
    $('#count-first').textContent = '¡Ya empezó! 🎁';
  } else {
    const adventDay = daysBetween(now, nextAdvent());
    $('#count-first').textContent = adventDay === 0 ? '¡Hoy empieza! 🎁' : `${adventDay} días`;
  }
}

function renderProgress() {
  const n = store.opened.length;
  $('#progress-fill').style.width = `${(n / 24) * 100}%`;
  $('#progress-text').textContent = `${n} / 24 abiertas`;
  $('#footer-count').textContent = n;
}

function renderStatus() {
  const now = new Date();
  const ready = GIFTS.filter(g => isUnlocked(g.day) && !store.opened.includes(g.day)).length;
  let text;
  if (PREVIEW) text = 'Modo vista previa: todas las sorpresas están abiertas. 💗';
  else if (now.getMonth() === 11 && now.getDate() >= 1 && now.getDate() <= 24) {
    text = ready > 0
      ? `¡Ya puedes abrir ${ready} sorpresa${ready === 1 ? '' : 's'} hoy! Las demás se desbloquean cada día a las 00:00.`
      : 'Ya abriste todo lo disponible hasta hoy. Vuelve mañana por una sorpresa nueva. 💗';
  } else {
    text = 'Las sorpresas se desbloquean del 1 al 24 de diciembre. Mientras tanto, puedes leer tu carta 💌';
  }
  $('#calendar-status').textContent = text;
  $('#calendar-footnote').textContent = PREVIEW
    ? 'Vista previa activada con ?preview en la URL · las sorpresas guardadas siguen siendo reales.'
    : 'Cada sorpresa queda guardada en este dispositivo. Vuelve cuando quieras para releerla. 💗';
}

function renderCalendar() {
  const grid = $('#calendar-grid');
  grid.innerHTML = GIFTS.map(g => {
    const opened = store.opened.includes(g.day);
    const ready = isUnlocked(g.day);
    const cls = opened ? 'is-open' : ready ? 'is-ready' : 'is-locked';
    const center = opened ? artHTML(g.art) : ready ? ART.gift : ART.lock;
    const label = opened ? 'Ver sorpresa' : ready ? '¡Ábreme!' : `${pad(g.day)} dic`;
    const aria = opened ? `Sorpresa ${g.day} ya abierta: ${g.title}` : ready ? `Abrir sorpresa del día ${g.day}` : `Sorpresa del día ${g.day}, bloqueada hasta el ${pad(g.day)} de diciembre`;
    return `<button class="door ${cls}" data-day="${g.day}" aria-label="${aria}">
      <span class="door-ribbon-v" aria-hidden="true"></span>
      <span class="door-ribbon-h" aria-hidden="true"></span>
      <span class="door-number">${pad(g.day)}</span>
      <span class="door-center" aria-hidden="true">${center}</span>
      <span class="door-label">${label}</span>
      <span class="door-check" aria-hidden="true">✓</span>
    </button>`;
  }).join('');
}

function renderCollection() {
  $('#collection-grid').innerHTML = GIFTS.map(g => {
    const opened = store.opened.includes(g.day);
    return `<article class="stamp ${opened ? '' : 'is-locked'}">
      <div class="stamp-art" aria-hidden="true">${opened ? artHTML(g.art) : '<span style="font-size:2.4rem;color:#d81e5b">?</span>'}</div>
      <span class="stamp-day">Día ${pad(g.day)}</span>
      <span class="stamp-title">${opened ? g.title : 'Sorpresa secreta'}</span>
    </article>`;
  }).join('');
}

function renderLetter() {
  const n = CONFIG.nicknames;
  $('#letter-body').innerHTML = `
    <p class="letter-hi">${n[0]}, ${n[3]}, ${n[2]}:</p>
    <p>Hoy me puse a pensar en todas las cosas que me contaste que te gustan y me di cuenta de algo: me gustan todas porque son tuyas. Los Takis, las Chips Fuego, el aguachile, los tacos, las uvas verdes, los cerditos, The Office, Kirby, “Your Love”, “Luna de Zoe”, tu cajeta latte frío con crema batida y leche de avena, tu fuze tea de durazno, las cocadas, el KitKat, el Kinder Bueno, el Crunch Krispy y hasta ese Polito Asado que dices jsksjw.</p>
    <p>También me acordé de las flores: rosas rosas clarito, unas rojas, unas blancas, girasoles y lilis. Y de que las gerberas no entran a esta casa. Queda prohibido comprarlas, ${n[5]}.</p>
    <p>Me acuerdo del 27 de abril de 2026, ese lunes en que te volviste mi novia. Me acuerdo del 11 de junio, el día en que el mundo conoció a mi persona favorita. Y me acuerdo de cada vez que me dices ${n[1]} y se me queda la sonrisa puesta. Y en The Office, tú eres Pam y yo soy Jim: esa es la parte de la serie que me gusta más porque se parece a nosotros.</p>
    <p>Hice este calendario porque quería que tuvieras algo que se sintiera como un abrazo cada vez que lo abres. No es mucho, pero es todo lo que tengo: mi tiempo, mi cabeza y mi corazón, que ya te pertenecen desde hace rato.</p>
    <p>Si un día lo abres y no estoy, recuerda que sigo siendo yo: el que te escribe notas, el que te pide un taco, el que se ríe de tus jsksjw y el que se acuerda hasta de tu bebida favorita.</p>
    <span class="letter-love">Te amoo, ${CONFIG.herName}. 💗</span>
    <p>${CONFIG.yourName}, el que no deja de quererte.</p>
  `;
}

/* ------------------------------------------------------------
   Interacciones
   ------------------------------------------------------------ */
let lastFocused = null;

function openGift(day) {
  const gift = GIFTS.find(g => g.day === day);
  if (!gift) return;
  if (!store.opened.includes(day)) {
    store.opened.push(day);
    saveStore();
    renderProgress();
    renderCalendar();
    renderCollection();
    renderStatus();
    confetti();
    playChime();
  } else {
    playChime(true);
  }

  $('#modal-art').innerHTML = artHTML(gift.art);
  $('#modal-kicker').textContent = `Sorpresa ${pad(gift.day)} / 24`;
  $('#modal-title').textContent = gift.title;
  $('#modal-coupon').textContent = `🎟️ ${gift.coupon}`;
  $('#modal-message').textContent = gift.message;

  const songLink = gift.song ? CONFIG.songs[gift.song] : '';
  const songBtn = $('#modal-song');
  songBtn.hidden = !songLink;
  if (songLink) songBtn.href = songLink;

  const next = nextAvailableDay(day);
  $('#modal-next').hidden = !next;
  $('#modal-next').dataset.day = next || '';

  lastFocused = document.activeElement;
  const modal = $('#modal');
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  $('.modal-close', modal).focus();
}

function nextAvailableDay(day) {
  const next = GIFTS.find(g => g.day > day && isUnlocked(g.day) && !store.opened.includes(g.day));
  return next ? next.day : null;
}

function closeModal() {
  $('#modal').hidden = true;
  document.body.style.overflow = '';
  if (lastFocused && lastFocused.focus) lastFocused.focus();
}

function go(view) {
  $$('.view').forEach(v => v.classList.toggle('is-active', v.id === `view-${view}`));
  $$('.nav-btn').forEach(b => b.classList.toggle('is-active', b.dataset.go === view));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

let toastTimer;
function toast(text) {
  const el = $('#toast');
  el.textContent = text;
  el.classList.add('is-show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-show'), 2800);
}

function confetti() {
  const layer = $('#confetti');
  const colors = ['#ff6f91', '#d81e5b', '#ffd23f', '#fff', '#c9b6e4', '#e63946', '#a8c94a'];
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 46; i++) {
    const p = document.createElement('span');
    p.className = 'confetti-piece';
    p.style.left = `${Math.random() * 100}%`;
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.setProperty('--cx', `${(Math.random() - 0.5) * 240}px`);
    p.style.setProperty('--cr', `${Math.random() * 1080 + 360}deg`);
    p.style.animationDuration = `${2.4 + Math.random() * 2}s`;
    p.style.animationDelay = `${Math.random() * 0.5}s`;
    frag.appendChild(p);
    setTimeout(() => p.remove(), 5200);
  }
  layer.appendChild(frag);
}

/* ---------- Sonido generado con Web Audio (sin archivos) ---------- */
let audioCtx = null;
function tone(freq, start, duration, volume = 0.08) {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(audioCtx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.05);
}
function playChime(soft = false) {
  if (!store.sound) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t = audioCtx.currentTime + 0.02;
    const notes = soft ? [659.25, 783.99] : [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((f, i) => tone(f, t + i * (soft ? 0.09 : 0.11), 0.5, soft ? 0.04 : 0.07));
  } catch (_) {}
}
function updateSoundButton() {
  const btn = $('#sound-toggle');
  btn.classList.toggle('is-on', store.sound);
  btn.setAttribute('aria-label', store.sound ? 'Desactivar sonido' : 'Activar sonido');
  $('#sound-icon').textContent = store.sound ? '♫' : '♪';
}

/* ---------- Recordatorio diario a las 8 pm ---------- */
function updateNotifyButton() {
  const btn = $('#notify-toggle');
  if (!btn) return;
  if (!('Notification' in window)) { btn.hidden = true; return; }
  btn.hidden = false;
  const on = store.notify && Notification.permission === 'granted';
  btn.classList.toggle('is-on', on);
  btn.setAttribute('aria-label', on ? 'Desactivar recordatorio' : 'Activar recordatorio');
  btn.title = on ? 'Recordatorio activo a las 8 pm' : 'Recordatorio diario a las 8 pm';
  $('#notify-icon').textContent = on ? '🔔' : '🔕';
}

function showIosTip() {
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (isIOS) $('#ios-tip').hidden = false;
}

async function showReminder(test = false) {
  const title = test ? '¡Recordatorio funcionando! 💗' : 'Tu sorpresa de hoy te espera 💗';
  const body = test
    ? 'A las 8 pm te avisaré para que abras la sorpresa del día.'
    : `Mony, ${CONFIG.yourName} te tiene una sorpresa lista. ¡Abre tu calendario!`;
  const options = { body, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'adviento-mony' };
  let shown = false;
  if ('serviceWorker' in navigator) {
    try {
      const reg = await Promise.race([
        navigator.serviceWorker.ready,
        new Promise(resolve => setTimeout(() => resolve(null), 2000))
      ]);
      if (reg && reg.showNotification) { await reg.showNotification(title, options); shown = true; }
    } catch (_) {}
  }
  if (!shown) { try { new Notification(title, options); } catch (_) {} }
}

function checkReminder() {
  if (!store.notify || !('Notification' in window) || Notification.permission !== 'granted') return;
  const now = new Date();
  const today = now.toDateString();
  if (now.getHours() === 20 && store.lastNotify !== today) {
    store.lastNotify = today;
    saveStore();
    showReminder();
  }
}

/* ---------- Ambiente ---------- */
function buildAmbient() {
  const ambient = $('#ambient');
  const frag = document.createDocumentFragment();
  const petalColors = ['#ffc0d4', '#ff9ab3', '#fff0f5', '#e63946', '#ff6f91'];
  for (let i = 0; i < 22; i++) {
    const el = document.createElement('span');
    el.className = 'petal';
    el.style.left = `${Math.random() * 100}%`;
    el.style.background = petalColors[i % petalColors.length];
    el.style.setProperty('--sway', `${(Math.random() - 0.5) * 180}px`);
    el.style.setProperty('--spin', `${Math.random() * 900 + 180}deg`);
    el.style.animationDuration = `${14 + Math.random() * 16}s`;
    el.style.animationDelay = `${-Math.random() * 28}s`;
    el.style.transform = `scale(${0.6 + Math.random() * 0.9})`;
    frag.appendChild(el);
  }
  for (let i = 0; i < 12; i++) {
    const el = document.createElement('span');
    el.className = i % 3 === 0 ? 'tiny-heart' : 'sparkle';
    el.textContent = i % 3 === 0 ? '♥' : '✦';
    el.style.left = `${Math.random() * 100}%`;
    el.style.setProperty('--sway', `${(Math.random() - 0.5) * 120}px`);
    el.style.animationDuration = `${18 + Math.random() * 18}s`;
    el.style.animationDelay = `${-Math.random() * 30}s`;
    frag.appendChild(el);
  }
  ambient.appendChild(frag);
}

/* ---------- Instalación PWA ---------- */
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredPrompt = e;
  $('#install-btn').hidden = false;
});
if (window.matchMedia('(display-mode: standalone)').matches) $('#install-btn').hidden = true;

/* ---------- Eventos ---------- */
document.addEventListener('click', e => {
  const goBtn = e.target.closest('[data-go]');
  if (goBtn) { go(goBtn.dataset.go); return; }

  const door = e.target.closest('.door');
  if (door) {
    const day = Number(door.dataset.day);
    if (store.opened.includes(day) || isUnlocked(day)) openGift(day);
    else toast(`Este regalo se abre el ${pad(day)} de diciembre. ¡Paciencia, mi niña! 💗`);
    return;
  }

  if (e.target.closest('[data-close]')) { closeModal(); return; }

  const next = e.target.closest('#modal-next');
  if (next && next.dataset.day) { openGift(Number(next.dataset.day)); return; }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('#modal').hidden) closeModal();
});

$('#sound-toggle').addEventListener('click', () => {
  store.sound = !store.sound;
  saveStore();
  updateSoundButton();
  playChime();
  toast(store.sound ? 'Sonido activado ♫' : 'Sonido desactivado');
});

$('#notify-toggle').addEventListener('click', async () => {
  if (!('Notification' in window)) { toast('Tu navegador no permite notificaciones'); return; }
  if (store.notify && Notification.permission === 'granted') {
    store.notify = false;
    saveStore();
    updateNotifyButton();
    toast('Recordatorio desactivado 🔕');
    return;
  }
  const permission = await Notification.requestPermission();
  if (permission !== 'granted') { toast('Permite las notificaciones para recibirlo 💗'); return; }
  store.notify = true;
  saveStore();
  updateNotifyButton();
  toast('Te avisaré a las 8 pm 🔔');
  setTimeout(() => showReminder(true), 900);
});

$('#install-btn').addEventListener('click', async () => {
  if (!deferredPrompt) { toast('Usa el menú de tu navegador para instalar la app.'); return; }
  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;
  deferredPrompt = null;
  $('#install-btn').hidden = true;
  if (outcome === 'accepted') toast('¡Instalada! Ahora la tienes siempre contigo 💗');
});

/* ---------- Inicio ---------- */
renderLikes();
renderCounters();
renderProgress();
renderCalendar();
renderCollection();
renderLetter();
renderStatus();
updateSoundButton();
updateNotifyButton();
showIosTip();
buildAmbient();

updateLiveCountdown();
setInterval(updateLiveCountdown, 1000);
checkReminder();
setInterval(checkReminder, 30000);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
