const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const jarsDir = 'e:/animtion/public/images/jars';

const BOTTLES = {
  'ombre-leather': () => `
<svg width="995" height="1600" viewBox="0 0 995 1600" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="ol_cap_grad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#181818" />
      <stop offset="15%" stop-color="#3a3a3a" />
      <stop offset="35%" stop-color="#1a1a1a" />
      <stop offset="70%" stop-color="#111111" />
      <stop offset="88%" stop-color="#484848" />
      <stop offset="100%" stop-color="#141414" />
    </linearGradient>
    <linearGradient id="ol_collar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#1c1c1c" />
      <stop offset="30%" stop-color="#555555" />
      <stop offset="70%" stop-color="#222222" />
      <stop offset="90%" stop-color="#666666" />
      <stop offset="100%" stop-color="#181818" />
    </linearGradient>
    <linearGradient id="ol_body_main" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#0e0e0e" />
      <stop offset="8%" stop-color="#282828" />
      <stop offset="18%" stop-color="#1c1c1c" />
      <stop offset="50%" stop-color="#141414" />
      <stop offset="82%" stop-color="#1e1e1e" />
      <stop offset="94%" stop-color="#323232" />
      <stop offset="100%" stop-color="#0c0c0c" />
    </linearGradient>
    <linearGradient id="ol_rim_left" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
      <stop offset="40%" stop-color="#ffffff" stop-opacity="0.35" />
      <stop offset="80%" stop-color="#ffffff" stop-opacity="0.05" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="ol_rim_right" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
      <stop offset="30%" stop-color="#ffffff" stop-opacity="0.45" />
      <stop offset="70%" stop-color="#ffffff" stop-opacity="0.1" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="ol_plaque_bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#222222" />
      <stop offset="50%" stop-color="#161616" />
      <stop offset="100%" stop-color="#111111" />
    </linearGradient>
    <filter id="ol_shadow" x="-10%" y="-5%" width="120%" height="115%">
      <feDropShadow dx="0" dy="25" stdDeviation="30" flood-color="#000000" flood-opacity="0.75" />
    </filter>
  </defs>
  <g filter="url(#ol_shadow)">
    <!-- Base contact shadow -->
    <ellipse cx="497" cy="1530" rx="360" ry="24" fill="#000000" fill-opacity="0.8" />
    <ellipse cx="497" cy="1525" rx="340" ry="16" fill="#050505" fill-opacity="0.9" />

    <!-- Main cylindrical body -->
    <path d="M 172 1470 C 172 1505, 205 1522, 260 1522 L 735 1522 C 790 1522, 823 1505, 823 1470 L 823 570 C 823 540, 805 520, 770 515 L 225 515 C 190 520, 172 540, 172 570 Z" fill="url(#ol_body_main)" />
    <path d="M 174 1465 C 174 1500, 205 1518, 255 1518 L 740 1518 C 790 1518, 821 1500, 821 1465 L 821 1435 C 750 1450, 245 1450, 174 1435 Z" fill="#0a0a0a" />

    <!-- Rim highlights -->
    <rect x="186" y="525" width="45" height="965" rx="8" fill="url(#ol_rim_left)" />
    <rect x="785" y="525" width="28" height="965" rx="6" fill="url(#ol_rim_right)" />
    <rect x="475" y="525" width="50" height="965" fill="#ffffff" fill-opacity="0.04" />

    <!-- Shoulder curve -->
    <ellipse cx="497" cy="515" rx="320" ry="24" fill="#242424" />

    <!-- Collar -->
    <rect x="422" y="440" width="150" height="75" rx="4" fill="url(#ol_collar)" />
    <ellipse cx="497" cy="442" rx="75" ry="6" fill="#444444" />

    <!-- Cap with ribbed ring -->
    <rect x="362" y="380" width="270" height="60" rx="6" fill="#202020" />
    <rect x="372" y="140" width="250" height="245" rx="12" fill="url(#ol_cap_grad)" />
    <ellipse cx="497" cy="144" rx="125" ry="18" fill="#303030" />
    <ellipse cx="497" cy="142" rx="120" ry="14" fill="#181818" />
    <rect x="382" y="148" width="14" height="230" rx="4" fill="#ffffff" fill-opacity="0.22" />
    <rect x="596" y="148" width="10" height="230" rx="3" fill="#ffffff" fill-opacity="0.32" />

    <!-- Plaque -->
    <rect x="290" y="820" width="415" height="310" rx="14" fill="#0c0c0c" stroke="#333333" stroke-width="2" />
    <rect x="305" y="835" width="385" height="280" rx="6" fill="url(#ol_plaque_bg)" stroke="#262626" stroke-width="1.5" stroke-dasharray="4 2" />

    <text x="497" y="895" font-family="'Cinzel', 'Trajan Pro', 'Georgia', serif" font-size="28" font-weight="700" letter-spacing="8" fill="#ECECEC" text-anchor="middle">TOM FORD</text>
    <line x1="390" y1="920" x2="604" y2="920" stroke="#484848" stroke-width="1.2" />
    <text x="497" y="972" font-family="'Cinzel', 'Trajan Pro', 'Georgia', serif" font-size="34" font-weight="800" letter-spacing="6" fill="#FFFFFF" text-anchor="middle">OMBRÉ LEATHER</text>
    <text x="497" y="1025" font-family="'Montserrat', 'Arial', sans-serif" font-size="16" font-weight="600" letter-spacing="9" fill="#9E9E9E" text-anchor="middle">EAU DE PARFUM</text>
    <text x="497" y="1065" font-family="'Montserrat', 'Arial', sans-serif" font-size="14" font-weight="500" letter-spacing="6" fill="#757575" text-anchor="middle">100 ML / 3.4 FL. OZ.</text>
  </g>
</svg>
`,

  'y-le-parfum': () => `
<svg width="995" height="1600" viewBox="0 0 995 1600" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="y_cap_grad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#111111" />
      <stop offset="25%" stop-color="#2d2d2d" />
      <stop offset="50%" stop-color="#141414" />
      <stop offset="75%" stop-color="#3c3c3c" />
      <stop offset="100%" stop-color="#101010" />
    </linearGradient>
    <linearGradient id="y_glass_body" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#0a0a0c" />
      <stop offset="6%" stop-color="#262830" />
      <stop offset="14%" stop-color="#15161c" />
      <stop offset="50%" stop-color="#0c0d11" />
      <stop offset="85%" stop-color="#1a1c24" />
      <stop offset="94%" stop-color="#323644" />
      <stop offset="100%" stop-color="#08090c" />
    </linearGradient>
    <linearGradient id="y_metal_notch" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#e0e0e0" />
      <stop offset="30%" stop-color="#8a8d93" />
      <stop offset="60%" stop-color="#d5d8de" />
      <stop offset="85%" stop-color="#555860" />
      <stop offset="100%" stop-color="#b8bcc4" />
    </linearGradient>
    <filter id="y_shadow" x="-10%" y="-5%" width="120%" height="115%">
      <feDropShadow dx="0" dy="25" stdDeviation="30" flood-color="#000000" flood-opacity="0.8" />
    </filter>
  </defs>
  <g filter="url(#y_shadow)">
    <!-- Base contact shadow -->
    <ellipse cx="497" cy="1530" rx="370" ry="26" fill="#000000" fill-opacity="0.85" />

    <!-- Monolithic rectangular glass bottle -->
    <rect x="180" y="470" width="635" height="1050" rx="14" fill="url(#y_glass_body)" />

    <!-- Glass base foot thickness -->
    <rect x="195" y="1460" width="605" height="48" rx="8" fill="#14151a" />
    <line x1="210" y1="1460" x2="785" y2="1460" stroke="#333845" stroke-width="2" />

    <!-- Bevel rim highlights -->
    <rect x="190" y="480" width="22" height="1030" rx="6" fill="#ffffff" fill-opacity="0.25" />
    <rect x="785" y="480" width="18" height="1030" rx="5" fill="#ffffff" fill-opacity="0.35" />
    <rect x="495" y="480" width="28" height="1030" fill="#ffffff" fill-opacity="0.03" />

    <!-- The Iconic Metallic 'Y' Notch wrapping across upper left & body -->
    <!-- Horizontal arm -->
    <polygon points="120,680 430,680 470,740 180,740 120,740" fill="url(#y_metal_notch)" stroke="#ffffff" stroke-opacity="0.3" stroke-width="1.5" />
    <!-- Diagonal notch cut -->
    <polygon points="430,680 570,550 520,550 400,660" fill="url(#y_metal_notch)" />
    <polygon points="430,680 570,820 520,820 400,700" fill="url(#y_metal_notch)" />
    <!-- Notch bevel line -->
    <line x1="120" y1="680" x2="430" y2="680" stroke="#ffffff" stroke-width="2" stroke-opacity="0.8" />
    <line x1="430" y1="680" x2="570" y2="550" stroke="#ffffff" stroke-width="2" stroke-opacity="0.8" />

    <!-- Neck & Cap -->
    <rect x="435" y="380" width="125" height="95" rx="6" fill="#1e2024" />
    <!-- Heavy fluted cap -->
    <rect x="360" y="110" width="275" height="280" rx="10" fill="url(#y_cap_grad)" />
    <!-- Vertical cap fluting ridges -->
    <g stroke="#3a3c42" stroke-width="3" opacity="0.65">
      <line x1="385" y1="115" x2="385" y2="385" />
      <line x1="410" y1="115" x2="410" y2="385" />
      <line x1="435" y1="115" x2="435" y2="385" />
      <line x1="460" y1="115" x2="460" y2="385" />
      <line x1="485" y1="115" x2="485" y2="385" />
      <line x1="510" y1="115" x2="510" y2="385" />
      <line x1="535" y1="115" x2="535" y2="385" />
      <line x1="560" y1="115" x2="560" y2="385" />
      <line x1="585" y1="115" x2="585" y2="385" />
      <line x1="610" y1="115" x2="610" y2="385" />
    </g>
    <!-- Cap top ring -->
    <rect x="360" y="105" width="275" height="15" rx="6" fill="#4d5058" />

    <!-- Typography on glass -->
    <text x="497" y="1040" font-family="'Cinzel', 'Trajan Pro', 'Bodoni MT', serif" font-size="78" font-weight="900" letter-spacing="10" fill="#E8EAED" text-anchor="middle">Y</text>
    <text x="497" y="1120" font-family="'Cinzel', 'Trajan Pro', 'Georgia', serif" font-size="24" font-weight="700" letter-spacing="9" fill="#D2D6DC" text-anchor="middle">YVES SAINT LAURENT</text>
    <line x1="390" y1="1145" x2="604" y2="1145" stroke="#4a4d57" stroke-width="1.2" />
    <text x="497" y="1185" font-family="'Montserrat', 'Arial', sans-serif" font-size="20" font-weight="700" letter-spacing="11" fill="#FFFFFF" text-anchor="middle">LE PARFUM</text>
    <text x="497" y="1230" font-family="'Montserrat', 'Arial', sans-serif" font-size="14" font-weight="500" letter-spacing="6" fill="#888D98" text-anchor="middle">100 ML - 3.3 FL. OZ.</text>
  </g>
</svg>
`,

  'acqua-di-gio-profumo': () => `
<svg width="995" height="1600" viewBox="0 0 995 1600" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="adgp_body" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#0c0e10" />
      <stop offset="8%" stop-color="#24282c" />
      <stop offset="22%" stop-color="#16181b" />
      <stop offset="50%" stop-color="#101214" />
      <stop offset="78%" stop-color="#16191c" />
      <stop offset="92%" stop-color="#2a2e33" />
      <stop offset="100%" stop-color="#0a0c0e" />
    </linearGradient>
    <linearGradient id="adgp_silver" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#90959c" />
      <stop offset="20%" stop-color="#e8ecf2" />
      <stop offset="50%" stop-color="#7a7f86" />
      <stop offset="80%" stop-color="#f0f4fa" />
      <stop offset="100%" stop-color="#80858c" />
    </linearGradient>
    <linearGradient id="adgp_cap" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#141416" />
      <stop offset="25%" stop-color="#323438" />
      <stop offset="50%" stop-color="#18191c" />
      <stop offset="75%" stop-color="#404248" />
      <stop offset="100%" stop-color="#101114" />
    </linearGradient>
    <filter id="adgp_shadow" x="-10%" y="-5%" width="120%" height="115%">
      <feDropShadow dx="0" dy="25" stdDeviation="30" flood-color="#000000" flood-opacity="0.8" />
    </filter>
  </defs>
  <g filter="url(#adgp_shadow)">
    <!-- Base contact shadow -->
    <ellipse cx="497" cy="1530" rx="360" ry="26" fill="#000000" fill-opacity="0.85" />

    <!-- Armani Pebble Rounded Silhouette Body -->
    <rect x="185" y="470" width="625" height="1030" rx="90" fill="url(#adgp_body)" />

    <!-- Polished Chrome Base Ring wrapping bottom -->
    <path d="M 210 1445 C 210 1485, 255 1500, 310 1500 L 685 1500 C 740 1500, 785 1485, 785 1445 L 785 1410 C 730 1425, 265 1425, 210 1410 Z" fill="url(#adgp_silver)" />

    <!-- Soft ambient glass face curve highlight -->
    <rect x="200" y="500" width="30" height="920" rx="15" fill="#ffffff" fill-opacity="0.18" />
    <rect x="765" y="500" width="25" height="920" rx="12" fill="#ffffff" fill-opacity="0.25" />
    <ellipse cx="497" cy="510" rx="270" ry="25" fill="#ffffff" fill-opacity="0.04" />

    <!-- Silver Neck Band -->
    <rect x="420" y="405" width="155" height="70" rx="8" fill="url(#adgp_silver)" />

    <!-- Rounded Cylindrical Cap -->
    <rect x="360" y="160" width="275" height="250" rx="55" fill="url(#adgp_cap)" />
    <!-- Cap silver bottom accent ring -->
    <rect x="375" y="398" width="245" height="12" rx="4" fill="url(#adgp_silver)" />
    <!-- Cap top highlight -->
    <ellipse cx="497" cy="175" rx="110" ry="20" fill="#3c3e44" />
    <!-- GA Monogram on cap -->
    <circle cx="497" cy="275" r="38" fill="none" stroke="url(#adgp_silver)" stroke-width="3" />
    <text x="497" y="286" font-family="'Cinzel', 'Georgia', serif" font-size="30" font-weight="700" fill="url(#adgp_silver)" text-anchor="middle">GA</text>

    <!-- Silver Typography on Obsidian Glass -->
    <text x="497" y="800" font-family="'Cinzel', 'Trajan Pro', 'Bodoni MT', serif" font-size="44" font-weight="700" letter-spacing="10" fill="#F0F4F8" text-anchor="middle">ACQUA DI GIÒ</text>
    <text x="497" y="870" font-family="'Cinzel', 'Trajan Pro', 'Georgia', serif" font-size="28" font-weight="600" letter-spacing="12" fill="#D4D9E2" text-anchor="middle">GIORGIO ARMANI</text>
    <line x1="390" y1="910" x2="604" y2="910" stroke="url(#adgp_silver)" stroke-width="1.5" />
    <text x="497" y="970" font-family="'Montserrat', 'Arial', sans-serif" font-size="24" font-weight="800" letter-spacing="14" fill="#FFFFFF" text-anchor="middle">PROFUMO</text>
    <text x="497" y="1030" font-family="'Montserrat', 'Arial', sans-serif" font-size="14" font-weight="500" letter-spacing="7" fill="#8E949F" text-anchor="middle">125 ML / 4.2 FL. OZ.</text>
  </g>
</svg>
`,

  'acqua-di-gio-parfum': () => `
<svg width="995" height="1600" viewBox="0 0 995 1600" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Modern Gradient Glass: Midnight Lacquer to Smoky Crystal Base -->
    <linearGradient id="adg_parfum_body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#090b0d" stop-opacity="0.98" />
      <stop offset="40%" stop-color="#14181c" stop-opacity="0.95" />
      <stop offset="70%" stop-color="#1a2228" stop-opacity="0.82" />
      <stop offset="90%" stop-color="#243038" stop-opacity="0.55" />
      <stop offset="100%" stop-color="#2c3a44" stop-opacity="0.35" />
    </linearGradient>
    <linearGradient id="adgp_gunmetal" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#3c4046" />
      <stop offset="25%" stop-color="#7a828e" />
      <stop offset="50%" stop-color="#4a5058" />
      <stop offset="75%" stop-color="#8892a0" />
      <stop offset="100%" stop-color="#32363c" />
    </linearGradient>
    <filter id="adg_parfum_shadow" x="-10%" y="-5%" width="120%" height="115%">
      <feDropShadow dx="0" dy="25" stdDeviation="30" flood-color="#000000" flood-opacity="0.75" />
    </filter>
  </defs>
  <g filter="url(#adg_parfum_shadow)">
    <!-- Base contact shadow -->
    <ellipse cx="497" cy="1530" rx="360" ry="26" fill="#000000" fill-opacity="0.8" />

    <!-- Inner smoky aquatic depth -->
    <rect x="200" y="490" width="595" height="990" rx="80" fill="#0d1418" />

    <!-- Gradient Body -->
    <rect x="185" y="470" width="625" height="1030" rx="90" fill="url(#adg_parfum_body)" stroke="#4a5862" stroke-width="2" stroke-opacity="0.3" />

    <!-- Crystal Base with Gunmetal Trim -->
    <path d="M 210 1450 C 210 1490, 255 1500, 310 1500 L 685 1500 C 740 1500, 785 1490, 785 1450 L 785 1425 C 730 1438, 265 1438, 210 1425 Z" fill="url(#adgp_gunmetal)" />

    <!-- Specular light reflections on curved glass -->
    <rect x="200" y="500" width="28" height="920" rx="14" fill="#ffffff" fill-opacity="0.28" />
    <rect x="768" y="500" width="22" height="920" rx="11" fill="#ffffff" fill-opacity="0.35" />

    <!-- Gunmetal Neck Band -->
    <rect x="420" y="405" width="155" height="70" rx="8" fill="url(#adgp_gunmetal)" />

    <!-- Gunmetal Matte Cap -->
    <rect x="360" y="160" width="275" height="250" rx="55" fill="url(#adgp_gunmetal)" />
    <circle cx="497" cy="275" r="38" fill="none" stroke="#25282c" stroke-width="3" />
    <text x="497" y="286" font-family="'Cinzel', 'Georgia', serif" font-size="30" font-weight="700" fill="#25282c" text-anchor="middle">GA</text>

    <!-- Silver Crisp Typography -->
    <text x="497" y="780" font-family="'Cinzel', 'Trajan Pro', 'Bodoni MT', serif" font-size="44" font-weight="700" letter-spacing="10" fill="#FFFFFF" text-anchor="middle">ACQUA DI GIÒ</text>
    <text x="497" y="850" font-family="'Cinzel', 'Trajan Pro', 'Georgia', serif" font-size="28" font-weight="600" letter-spacing="12" fill="#E2E7ED" text-anchor="middle">GIORGIO ARMANI</text>
    <line x1="390" y1="890" x2="604" y2="890" stroke="#7a8894" stroke-width="1.5" />
    <text x="497" y="945" font-family="'Montserrat', 'Arial', sans-serif" font-size="24" font-weight="800" letter-spacing="14" fill="#FFFFFF" text-anchor="middle">PARFUM</text>
    <text x="497" y="1000" font-family="'Montserrat', 'Arial', sans-serif" font-size="14" font-weight="500" letter-spacing="7" fill="#A2ABB5" text-anchor="middle">125 ML / 4.2 FL. OZ.</text>
  </g>
</svg>
`,

  'sauvage-elixir': () => `
<svg width="995" height="1600" viewBox="0 0 995 1600" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="se_body" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#060912" />
      <stop offset="10%" stop-color="#141c2e" />
      <stop offset="25%" stop-color="#0c121e" />
      <stop offset="50%" stop-color="#070a12" />
      <stop offset="75%" stop-color="#0f1524" />
      <stop offset="90%" stop-color="#182238" />
      <stop offset="100%" stop-color="#050810" />
    </linearGradient>
    <linearGradient id="se_cap" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#0c0e14" />
      <stop offset="20%" stop-color="#242836" />
      <stop offset="50%" stop-color="#101218" />
      <stop offset="80%" stop-color="#32384a" />
      <stop offset="100%" stop-color="#090b10" />
    </linearGradient>
    <linearGradient id="se_silver_foil" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="40%" stop-color="#c5ccd8" />
      <stop offset="70%" stop-color="#eef2f8" />
      <stop offset="100%" stop-color="#9aa2b0" />
    </linearGradient>
    <filter id="se_shadow" x="-10%" y="-5%" width="120%" height="115%">
      <feDropShadow dx="0" dy="25" stdDeviation="30" flood-color="#000000" flood-opacity="0.8" />
    </filter>
  </defs>
  <g filter="url(#se_shadow)">
    <!-- Base contact shadow -->
    <ellipse cx="497" cy="1530" rx="360" ry="24" fill="#000000" fill-opacity="0.85" />

    <!-- Compact heavy cylindrical midnight-blue flacon -->
    <rect x="200" y="520" width="595" height="990" rx="45" fill="url(#se_body)" />
    <!-- Glass base foot -->
    <rect x="215" y="1465" width="565" height="40" rx="10" fill="#080d16" />

    <!-- Specular royal blue/white rim strips -->
    <rect x="210" y="530" width="22" height="950" rx="8" fill="#4d72b0" fill-opacity="0.4" />
    <rect x="212" y="530" width="8" height="950" rx="4" fill="#ffffff" fill-opacity="0.4" />
    <rect x="765" y="530" width="18" height="950" rx="6" fill="#6d94db" fill-opacity="0.45" />

    <!-- Cap with heavy horizontal grooves -->
    <rect x="360" y="160" width="275" height="360" rx="18" fill="url(#se_cap)" />
    <!-- Cap horizontal ridges -->
    <g stroke="#1a202c" stroke-width="4">
      <line x1="360" y1="220" x2="635" y2="220" />
      <line x1="360" y1="260" x2="635" y2="260" />
      <line x1="360" y1="300" x2="635" y2="300" />
      <line x1="360" y1="340" x2="635" y2="340" />
      <line x1="360" y1="380" x2="635" y2="380" />
      <line x1="360" y1="420" x2="635" y2="420" />
      <line x1="360" y1="460" x2="635" y2="460" />
    </g>

    <!-- Recessed framed groove in glass -->
    <rect x="295" y="780" width="405" height="360" rx="16" fill="#05070e" stroke="#1d283e" stroke-width="3" />

    <!-- Mirror-silver foil typography -->
    <text x="497" y="865" font-family="'Cinzel', 'Trajan Pro', 'Bodoni MT', serif" font-size="46" font-weight="900" letter-spacing="10" fill="url(#se_silver_foil)" text-anchor="middle">SAUVAGE</text>
    <text x="497" y="930" font-family="'Montserrat', 'Arial', sans-serif" font-size="28" font-weight="800" letter-spacing="14" fill="#FFFFFF" text-anchor="middle">ELIXIR</text>
    <line x1="380" y1="965" x2="614" y2="965" stroke="url(#se_silver_foil)" stroke-width="1.8" />
    <text x="497" y="1035" font-family="'Cinzel', 'Trajan Pro', 'Georgia', serif" font-size="32" font-weight="700" letter-spacing="12" fill="url(#se_silver_foil)" text-anchor="middle">DIOR</text>
    <text x="497" y="1090" font-family="'Montserrat', 'Arial', sans-serif" font-size="13" font-weight="500" letter-spacing="6" fill="#758298" text-anchor="middle">60 ML / 2.0 FL. OZ.</text>
  </g>
</svg>
`,

  'bleu-de-chanel': () => `
<svg width="995" height="1600" viewBox="0 0 995 1600" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bdc_glass" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#05080e" />
      <stop offset="8%" stop-color="#101828" />
      <stop offset="20%" stop-color="#0a101c" />
      <stop offset="50%" stop-color="#060910" />
      <stop offset="80%" stop-color="#0e1524" />
      <stop offset="94%" stop-color="#142036" />
      <stop offset="100%" stop-color="#04060a" />
    </linearGradient>
    <linearGradient id="bdc_gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f5d77f" />
      <stop offset="40%" stop-color="#c99738" />
      <stop offset="70%" stop-color="#fae39b" />
      <stop offset="100%" stop-color="#b07d24" />
    </linearGradient>
    <filter id="bdc_shadow" x="-10%" y="-5%" width="120%" height="115%">
      <feDropShadow dx="0" dy="25" stdDeviation="30" flood-color="#000000" flood-opacity="0.8" />
    </filter>
  </defs>
  <g filter="url(#bdc_shadow)">
    <!-- Base contact shadow -->
    <ellipse cx="497" cy="1530" rx="370" ry="26" fill="#000000" fill-opacity="0.85" />

    <!-- Minimalist dark navy glass monolith block -->
    <rect x="175" y="470" width="645" height="1040" rx="18" fill="url(#bdc_glass)" />

    <!-- Beveled edges with subtle cyan refraction -->
    <rect x="180" y="475" width="22" height="1030" rx="8" fill="#3b628f" fill-opacity="0.3" />
    <rect x="182" y="475" width="6" height="1030" rx="3" fill="#ffffff" fill-opacity="0.35" />
    <rect x="792" y="475" width="20" height="1030" rx="8" fill="#4d7db8" fill-opacity="0.4" />

    <!-- Thick glass base block -->
    <rect x="195" y="1450" width="605" height="50" rx="8" fill="#080d18" />
    <line x1="210" y1="1450" x2="785" y2="1450" stroke="#18253d" stroke-width="2" />

    <!-- Neck & Magnetic Cylindrical Cap -->
    <rect x="435" y="380" width="125" height="95" rx="6" fill="#141822" />
    <rect x="365" y="130" width="265" height="260" rx="14" fill="#0a0d14" stroke="#1c2434" stroke-width="2" />
    <!-- Cap top double-C hint -->
    <ellipse cx="497" cy="140" rx="125" ry="16" fill="#1c2230" />
    <circle cx="497" cy="245" r="32" fill="none" stroke="url(#bdc_gold)" stroke-width="3" />
    <circle cx="485" cy="245" r="22" fill="none" stroke="url(#bdc_gold)" stroke-width="2.5" />
    <circle cx="509" cy="245" r="22" fill="none" stroke="url(#bdc_gold)" stroke-width="2.5" />

    <!-- Iconic Gold Typography on Dark Glass -->
    <text x="497" y="800" font-family="'Cinzel', 'Trajan Pro', 'Bodoni MT', serif" font-size="44" font-weight="800" letter-spacing="10" fill="url(#bdc_gold)" text-anchor="middle">BLEU</text>
    <text x="497" y="870" font-family="'Cinzel', 'Trajan Pro', 'Bodoni MT', serif" font-size="28" font-weight="700" letter-spacing="12" fill="url(#bdc_gold)" text-anchor="middle">DE</text>
    <text x="497" y="945" font-family="'Cinzel', 'Trajan Pro', 'Bodoni MT', serif" font-size="44" font-weight="800" letter-spacing="10" fill="url(#bdc_gold)" text-anchor="middle">CHANEL</text>
    <line x1="420" y1="990" x2="574" y2="990" stroke="url(#bdc_gold)" stroke-width="1.5" />
    <text x="497" y="1045" font-family="'Montserrat', 'Arial', sans-serif" font-size="26" font-weight="800" letter-spacing="14" fill="#FFFFFF" text-anchor="middle">PARFUM</text>
    <text x="497" y="1115" font-family="'Cinzel', 'Georgia', serif" font-size="20" font-weight="600" letter-spacing="10" fill="url(#bdc_gold)" text-anchor="middle">PARIS</text>
    <text x="497" y="1165" font-family="'Montserrat', 'Arial', sans-serif" font-size="14" font-weight="500" letter-spacing="6" fill="#6d7d96" text-anchor="middle">100 ML - 3.4 FL. OZ.</text>
  </g>
</svg>
`,

  'tobacco-vanille': () => `
<svg width="995" height="1600" viewBox="0 0 995 1600" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Deep Amber-Espresso Glass -->
    <linearGradient id="tv_glass" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#140d08" />
      <stop offset="10%" stop-color="#2a1a0f" />
      <stop offset="25%" stop-color="#1a110a" />
      <stop offset="50%" stop-color="#100b06" />
      <stop offset="75%" stop-color="#22150c" />
      <stop offset="92%" stop-color="#362214" />
      <stop offset="100%" stop-color="#0e0804" />
    </linearGradient>
    <linearGradient id="tv_gold_plaque" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f8e29a" />
      <stop offset="35%" stop-color="#c6953e" />
      <stop offset="70%" stop-color="#e8c26f" />
      <stop offset="100%" stop-color="#a07424" />
    </linearGradient>
    <filter id="tv_shadow" x="-10%" y="-5%" width="120%" height="115%">
      <feDropShadow dx="0" dy="25" stdDeviation="30" flood-color="#000000" flood-opacity="0.8" />
    </filter>
  </defs>
  <g filter="url(#tv_shadow)">
    <!-- Base contact shadow -->
    <ellipse cx="497" cy="1530" rx="360" ry="24" fill="#000000" fill-opacity="0.85" />

    <!-- Tom Ford Private Blend Chess Piece Flacon (Square Body) -->
    <rect x="205" y="600" width="585" height="910" rx="14" fill="url(#tv_glass)" />
    <!-- Pedestal thick glass base -->
    <rect x="185" y="1480" width="625" height="40" rx="6" fill="#1b120a" stroke="#3d2716" stroke-width="1.5" />

    <!-- Amber Warm Specular Edge Lights -->
    <rect x="215" y="610" width="22" height="860" rx="6" fill="#d98938" fill-opacity="0.35" />
    <rect x="218" y="610" width="6" height="860" rx="3" fill="#ffffff" fill-opacity="0.3" />
    <rect x="758" y="610" width="18" height="860" rx="5" fill="#f0ad56" fill-opacity="0.4" />

    <!-- Stepped Architectural Neck -->
    <rect x="385" y="525" width="225" height="75" rx="6" fill="#1a110a" stroke="#362214" stroke-width="2" />
    <rect x="420" y="475" width="155" height="50" rx="4" fill="#24170e" />

    <!-- Stepped Wide Chess-Piece (Rook) Cap -->
    <rect x="330" y="210" width="335" height="265" rx="10" fill="#120c07" stroke="#2a1b10" stroke-width="2" />
    <!-- Stepped Cap Tiers -->
    <rect x="310" y="170" width="375" height="45" rx="6" fill="#1e140d" />
    <rect x="290" y="130" width="415" height="45" rx="8" fill="#281a10" />
    <!-- Top gold medallion insert -->
    <rect x="360" y="125" width="275" height="10" rx="4" fill="url(#tv_gold_plaque)" />

    <!-- Brushed Brass/Gold Plaque -->
    <rect x="295" y="860" width="405" height="310" rx="10" fill="url(#tv_gold_plaque)" stroke="#523910" stroke-width="3" />
    <rect x="307" y="872" width="381" height="286" rx="6" fill="none" stroke="#6e4f1a" stroke-width="1.5" />

    <text x="497" y="930" font-family="'Cinzel', 'Trajan Pro', 'Bodoni MT', serif" font-size="28" font-weight="700" letter-spacing="8" fill="#160e06" text-anchor="middle">TOM FORD</text>
    <line x1="390" y1="955" x2="604" y2="955" stroke="#523910" stroke-width="1.2" />
    <text x="497" y="1005" font-family="'Cinzel', 'Trajan Pro', 'Bodoni MT', serif" font-size="30" font-weight="800" letter-spacing="5" fill="#100a04" text-anchor="middle">TOBACCO VANILLE</text>
    <text x="497" y="1055" font-family="'Montserrat', 'Arial', sans-serif" font-size="16" font-weight="700" letter-spacing="8" fill="#2a1c0d" text-anchor="middle">EAU DE PARFUM</text>
    <text x="497" y="1095" font-family="'Montserrat', 'Arial', sans-serif" font-size="14" font-weight="600" letter-spacing="6" fill="#3d2915" text-anchor="middle">50 ML / 1.7 FL. OZ.</text>
  </g>
</svg>
`,

  'creed-aventus': () => `
<svg width="995" height="1600" viewBox="0 0 995 1600" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Clear Smoky Top to Heavy Glass Base -->
    <linearGradient id="ca_glass_upper" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#14181a" />
      <stop offset="15%" stop-color="#3c444a" />
      <stop offset="50%" stop-color="#1c2226" />
      <stop offset="85%" stop-color="#48525a" />
      <stop offset="100%" stop-color="#121618" />
    </linearGradient>
    <linearGradient id="ca_silver" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="35%" stop-color="#9ea4ab" />
      <stop offset="70%" stop-color="#e8ecf0" />
      <stop offset="100%" stop-color="#7a828a" />
    </linearGradient>
    <filter id="ca_shadow" x="-10%" y="-5%" width="120%" height="115%">
      <feDropShadow dx="0" dy="25" stdDeviation="30" flood-color="#000000" flood-opacity="0.8" />
    </filter>
  </defs>
  <g filter="url(#ca_shadow)">
    <!-- Base contact shadow -->
    <ellipse cx="497" cy="1530" rx="360" ry="24" fill="#000000" fill-opacity="0.85" />

    <!-- Flared Royal Flask Silhouette -->
    <path d="M 195 560 C 235 550, 290 540, 420 535 L 575 535 C 705 540, 760 550, 800 560 L 780 1480 C 780 1515, 735 1525, 685 1525 L 310 1525 C 260 1525, 215 1515, 215 1480 Z" fill="url(#ca_glass_upper)" />

    <!-- Lower Half Black Textured Leatherette Band -->
    <path d="M 207 900 L 788 900 L 780 1480 C 780 1510, 740 1520, 685 1520 L 310 1520 C 255 1520, 215 1510, 215 1480 Z" fill="#121416" stroke="#252a30" stroke-width="2" />
    <!-- Fine leatherette texture stitching -->
    <line x1="216" y1="915" x2="779" y2="915" stroke="#333942" stroke-width="1.5" stroke-dasharray="6 3" />

    <!-- Thick Glass Base Cutout -->
    <path d="M 225 1475 C 225 1505, 260 1515, 310 1515 L 685 1515 C 735 1515, 770 1505, 770 1475 L 770 1445 C 720 1460, 275 1460, 225 1445 Z" fill="#242c33" />

    <!-- Silver Neck Collar & Fluted Cap -->
    <rect x="420" y="445" width="155" height="90" rx="8" fill="url(#ca_silver)" />
    <!-- Faceted Black Crown Stopper -->
    <path d="M 360 445 L 380 200 C 380 180, 410 160, 497 160 C 584 160, 614 180, 614 200 L 634 445 Z" fill="#101214" stroke="#25282c" stroke-width="2" />
    <ellipse cx="497" cy="170" rx="110" ry="20" fill="#2a3038" />

    <!-- Iconic Silver Emblem: Horse & Rider Crest -->
    <rect x="290" y="990" width="415" height="340" rx="14" fill="#181c20" stroke="url(#ca_silver)" stroke-width="3" />
    <circle cx="497" cy="1075" r="42" fill="none" stroke="url(#ca_silver)" stroke-width="3" />
    <!-- Horse & Rider Silhouette representation -->
    <path d="M 480 1060 C 490 1050, 510 1050, 515 1065 C 520 1080, 505 1095, 485 1095 C 475 1095, 470 1080, 480 1060 Z" fill="url(#ca_silver)" />
    
    <text x="497" y="1165" font-family="'Cinzel', 'Trajan Pro', 'Bodoni MT', serif" font-size="44" font-weight="900" letter-spacing="8" fill="url(#ca_silver)" text-anchor="middle">AVENTUS</text>
    <text x="497" y="1225" font-family="'Cinzel', 'Trajan Pro', 'Georgia', serif" font-size="28" font-weight="700" letter-spacing="12" fill="#FFFFFF" text-anchor="middle">CREED</text>
    <text x="497" y="1275" font-family="'Cinzel', 'Georgia', serif" font-size="18" font-weight="600" letter-spacing="10" fill="#A4ACB5" text-anchor="middle">1760</text>
  </g>
</svg>
`,

  'grand-soir': () => `
<svg width="995" height="1600" viewBox="0 0 995 1600" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Radiant Amber Glowing Liquid Inside Heavy Glass Column -->
    <linearGradient id="gs_liquid" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f8a832" />
      <stop offset="40%" stop-color="#d97e18" />
      <stop offset="80%" stop-color="#b05808" />
      <stop offset="100%" stop-color="#733202" />
    </linearGradient>
    <linearGradient id="gs_glass_border" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#3a2a1c" />
      <stop offset="8%" stop-color="#ecd6b8" stop-opacity="0.6" />
      <stop offset="50%" stop-color="#ffffff" stop-opacity="0.1" />
      <stop offset="92%" stop-color="#f2dcbc" stop-opacity="0.7" />
      <stop offset="100%" stop-color="#3a2a1c" />
    </linearGradient>
    <linearGradient id="gs_gold_cap" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#7d5820" />
      <stop offset="25%" stop-color="#ffd87d" />
      <stop offset="50%" stop-color="#c4933a" />
      <stop offset="75%" stop-color="#ffe8a3" />
      <stop offset="100%" stop-color="#8a6020" />
    </linearGradient>
    <filter id="gs_shadow" x="-10%" y="-5%" width="120%" height="115%">
      <feDropShadow dx="0" dy="25" stdDeviation="30" flood-color="#000000" flood-opacity="0.8" />
    </filter>
  </defs>
  <g filter="url(#gs_shadow)">
    <!-- Base contact shadow -->
    <ellipse cx="497" cy="1530" rx="360" ry="24" fill="#000000" fill-opacity="0.85" />

    <!-- Heavy Crystal Glass Outer Column -->
    <rect x="210" y="520" width="575" height="990" rx="16" fill="url(#gs_glass_border)" stroke="#8c6a45" stroke-width="2" />

    <!-- Luminous Golden Amber Liquid Chamber -->
    <rect x="250" y="580" width="495" height="870" rx="10" fill="url(#gs_liquid)" />

    <!-- Internal Liquid Light Caustics -->
    <ellipse cx="497" cy="620" rx="200" ry="25" fill="#ffe299" fill-opacity="0.35" />
    <path d="M 280 620 L 340 1400 L 380 1400 L 310 620 Z" fill="#ffffff" fill-opacity="0.22" />
    <path d="M 680 620 L 640 1400 L 610 1400 L 660 620 Z" fill="#ffffff" fill-opacity="0.28" />

    <!-- Thick Solid Crystal Pedestal Base -->
    <rect x="210" y="1450" width="575" height="60" rx="10" fill="#2c1a0c" stroke="#664626" stroke-width="2" />

    <!-- Heavy Ribbed Gold Cap & Neck -->
    <rect x="415" y="440" width="165" height="80" rx="4" fill="url(#gs_gold_cap)" />
    <rect x="340" y="150" width="315" height="290" rx="8" fill="url(#gs_gold_cap)" />
    <!-- Cap vertical ridges -->
    <g stroke="#946d2a" stroke-width="2.5" opacity="0.6">
      <line x1="375" y1="155" x2="375" y2="435" />
      <line x1="415" y1="155" x2="415" y2="435" />
      <line x1="455" y1="155" x2="455" y2="435" />
      <line x1="497" y1="155" x2="497" y2="435" />
      <line x1="539" y1="155" x2="539" y2="435" />
      <line x1="579" y1="155" x2="579" y2="435" />
      <line x1="619" y1="155" x2="619" y2="435" />
    </g>

    <!-- Warm Gold Foil Label -->
    <rect x="295" y="850" width="405" height="300" rx="8" fill="url(#gs_gold_cap)" stroke="#573c12" stroke-width="2.5" />
    <rect x="307" y="862" width="381" height="276" rx="4" fill="none" stroke="#6e4f1a" stroke-width="1.5" />

    <text x="497" y="930" font-family="'Cinzel', 'Trajan Pro', 'Bodoni MT', serif" font-size="40" font-weight="800" letter-spacing="4" fill="#261605" text-anchor="middle">Grand Soir</text>
    <line x1="380" y1="965" x2="614" y2="965" stroke="#573c12" stroke-width="1.2" />
    <text x="497" y="1015" font-family="'Cinzel', 'Trajan Pro', 'Georgia', serif" font-size="20" font-weight="700" letter-spacing="4" fill="#36200a" text-anchor="middle">Maison Francis Kurkdjian</text>
    <text x="497" y="1055" font-family="'Cinzel', 'Georgia', serif" font-size="18" font-weight="600" letter-spacing="8" fill="#4d3012" text-anchor="middle">Paris</text>
    <text x="497" y="1095" font-family="'Montserrat', 'Arial', sans-serif" font-size="14" font-weight="600" letter-spacing="6" fill="#5c3b18" text-anchor="middle">70 ML / 2.4 FL. OZ.</text>
  </g>
</svg>
`,

  'oud-wood': () => `
<svg width="995" height="1600" viewBox="0 0 995 1600" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Smoked Charcoal-Grey Glass with Dark Rosewood Underglow -->
    <linearGradient id="ow_glass" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#0f0f11" />
      <stop offset="10%" stop-color="#242226" />
      <stop offset="25%" stop-color="#18161a" />
      <stop offset="50%" stop-color="#121013" />
      <stop offset="75%" stop-color="#1f1d22" />
      <stop offset="92%" stop-color="#2e2b32" />
      <stop offset="100%" stop-color="#0d0d0f" />
    </linearGradient>
    <linearGradient id="ow_metal_plaque" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#d4d7dc" />
      <stop offset="35%" stop-color="#7a7e86" />
      <stop offset="70%" stop-color="#b8bcc4" />
      <stop offset="100%" stop-color="#545860" />
    </linearGradient>
    <filter id="ow_shadow" x="-10%" y="-5%" width="120%" height="115%">
      <feDropShadow dx="0" dy="25" stdDeviation="30" flood-color="#000000" flood-opacity="0.8" />
    </filter>
  </defs>
  <g filter="url(#ow_shadow)">
    <!-- Base contact shadow -->
    <ellipse cx="497" cy="1530" rx="360" ry="24" fill="#000000" fill-opacity="0.85" />

    <!-- Tom Ford Private Blend Square Body -->
    <rect x="205" y="600" width="585" height="910" rx="14" fill="url(#ow_glass)" />
    <!-- Pedestal thick glass base -->
    <rect x="185" y="1480" width="625" height="40" rx="6" fill="#141416" stroke="#2e2e33" stroke-width="1.5" />

    <!-- Smoked Specular Edge Light Strips -->
    <rect x="215" y="610" width="22" height="860" rx="6" fill="#8f939e" fill-opacity="0.3" />
    <rect x="218" y="610" width="6" height="860" rx="3" fill="#ffffff" fill-opacity="0.3" />
    <rect x="758" y="610" width="18" height="860" rx="5" fill="#a4a9b5" fill-opacity="0.35" />

    <!-- Stepped Architectural Neck -->
    <rect x="385" y="525" width="225" height="75" rx="6" fill="#141316" stroke="#2c2a30" stroke-width="2" />
    <rect x="420" y="475" width="155" height="50" rx="4" fill="#1e1c20" />

    <!-- Stepped Wide Chess-Piece (Rook) Cap -->
    <rect x="330" y="210" width="335" height="265" rx="10" fill="#100f12" stroke="#242226" stroke-width="2" />
    <rect x="310" y="170" width="375" height="45" rx="6" fill="#1a181c" />
    <rect x="290" y="130" width="415" height="45" rx="8" fill="#242226" />
    <rect x="360" y="125" width="275" height="10" rx="4" fill="url(#ow_metal_plaque)" />

    <!-- Brushed Gunmetal Plaque -->
    <rect x="295" y="860" width="405" height="310" rx="10" fill="url(#ow_metal_plaque)" stroke="#2b2d32" stroke-width="3" />
    <rect x="307" y="872" width="381" height="286" rx="6" fill="none" stroke="#3d4046" stroke-width="1.5" />

    <text x="497" y="930" font-family="'Cinzel', 'Trajan Pro', 'Bodoni MT', serif" font-size="28" font-weight="700" letter-spacing="8" fill="#101114" text-anchor="middle">TOM FORD</text>
    <line x1="390" y1="955" x2="604" y2="955" stroke="#33363c" stroke-width="1.2" />
    <text x="497" y="1005" font-family="'Cinzel', 'Trajan Pro', 'Bodoni MT', serif" font-size="34" font-weight="800" letter-spacing="6" fill="#0b0b0e" text-anchor="middle">OUD WOOD</text>
    <text x="497" y="1055" font-family="'Montserrat', 'Arial', sans-serif" font-size="16" font-weight="700" letter-spacing="8" fill="#202226" text-anchor="middle">EAU DE PARFUM</text>
    <text x="497" y="1095" font-family="'Montserrat', 'Arial', sans-serif" font-size="14" font-weight="600" letter-spacing="6" fill="#303238" text-anchor="middle">100 ML / 3.4 FL. OZ.</text>
  </g>
</svg>
`
};

async function generateAllJars() {
  for (const [slug, svgFn] of Object.entries(BOTTLES)) {
    console.log(`Generating transparent jar bottle for ${slug}...`);
    const svg = svgFn();
    const dest = path.join(jarsDir, `${slug}.webp`);
    await sharp(Buffer.from(svg))
      .webp({ quality: 95 })
      .toFile(dest);
    console.log(`Saved ${dest}`);
  }
}

generateAllJars().catch(console.error);
