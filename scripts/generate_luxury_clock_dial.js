const fs = require('fs');

function generateLuxuryClockSVG() {
  const cx = 600;
  const cy = 600;
  const romanNumerals = [
    { num: 'XII', angle: -90 },
    { num: 'I',   angle: -60 },
    { num: 'II',  angle: -30 },
    { num: 'III', angle: 0 },
    { num: 'IV',  angle: 30 },
    { num: 'V',   angle: 60 },
    { num: 'VI',  angle: 90 },
    { num: 'VII', angle: 120 },
    { num: 'VIII',angle: 150 },
    { num: 'IX',  angle: 180 },
    { num: 'X',   angle: 210 },
    { num: 'XI',  angle: 240 },
  ];

  let elements = [];

  // 1. Defs & Gradients
  elements.push(`
  <defs>
    <!-- Liquid Platinum Gradient -->
    <linearGradient id="platGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="25%" stop-color="#d4d4d8"/>
      <stop offset="50%" stop-color="#a1a1aa"/>
      <stop offset="75%" stop-color="#e4e4e7"/>
      <stop offset="100%" stop-color="#ffffff"/>
    </linearGradient>

    <!-- Haute Horlogerie Champagne Gold Gradient -->
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f5e0a9"/>
      <stop offset="35%" stop-color="#d4af37"/>
      <stop offset="70%" stop-color="#aa8222"/>
      <stop offset="100%" stop-color="#e5c888"/>
    </linearGradient>

    <!-- Deep Smoked Obsidian Dial Gradient -->
    <radialGradient id="dialBackdrop" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#18181f" stop-opacity="0.95"/>
      <stop offset="60%" stop-color="#0f0f13" stop-opacity="0.92"/>
      <stop offset="85%" stop-color="#09090b" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#050507" stop-opacity="0.6"/>
    </radialGradient>

    <!-- Luminous Central Aura Glow -->
    <radialGradient id="centerAura" cx="50%" cy="50%" r="45%">
      <stop offset="0%" stop-color="#c5a059" stop-opacity="0.22"/>
      <stop offset="45%" stop-color="#d4af37" stop-opacity="0.08"/>
      <stop offset="80%" stop-color="#121217" stop-opacity="0.03"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>

    <!-- Outer Circular Text Paths -->
    <!-- Top arc clockwise -->
    <path id="textArcOuter" d="M 600, 110 a 490,490 0 1,1 -0.1,0" fill="none"/>
    <path id="textArcInner" d="M 600, 275 a 325,325 0 1,1 -0.1,0" fill="none"/>
  </defs>
  `);

  // 2. Base Dial Background & Central Glow
  elements.push(`
    <!-- Dial Disk -->
    <circle cx="${cx}" cy="${cy}" r="585" fill="url(#dialBackdrop)"/>
    <circle cx="${cx}" cy="${cy}" r="450" fill="url(#centerAura)"/>
  `);

  // 3. Fluted Bezel (120 precision outer notches)
  elements.push(`<!-- Fluted Bezel Outer Notches -->\n<g stroke="url(#platGrad)" stroke-width="1.6" opacity="0.75">`);
  for (let i = 0; i < 120; i++) {
    const rad = (i * 3 * Math.PI) / 180;
    const r1 = i % 10 === 0 ? 566 : i % 2 === 0 ? 572 : 577;
    const r2 = 585;
    const x1 = cx + r1 * Math.cos(rad);
    const y1 = cy + r1 * Math.sin(rad);
    const x2 = cx + r2 * Math.cos(rad);
    const y2 = cy + r2 * Math.sin(rad);
    elements.push(`  <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" ${i % 10 === 0 ? 'stroke-width="2.5" opacity="0.95"' : ''}/>`);
  }
  elements.push(`</g>`);

  // 4. Concentric Bezel Rings
  elements.push(`
    <!-- Platinum & Gold Concentric Bezel Rings -->
    <circle cx="${cx}" cy="${cy}" r="585" fill="none" stroke="url(#platGrad)" stroke-width="3" opacity="0.9"/>
    <circle cx="${cx}" cy="${cy}" r="565" fill="none" stroke="url(#goldGrad)" stroke-width="1.8" opacity="0.8"/>
    <circle cx="${cx}" cy="${cy}" r="555" fill="none" stroke="#27272a" stroke-width="1" opacity="0.9"/>
    <circle cx="${cx}" cy="${cy}" r="545" fill="none" stroke="rgba(244, 244, 245, 0.25)" stroke-width="1"/>
  `);

  // 5. Outer Circular Inscription
  elements.push(`
    <!-- Outer Inscription -->
    <text font-family="'Cinzel', 'Playfair Display', 'Cormorant Garamond', serif" font-size="28px" font-weight="600" letter-spacing="8.5px" fill="#f4f4f5" opacity="0.92">
      <textPath href="#textArcOuter" startOffset="50%" text-anchor="middle">
        ◆ ATELIER NOIR ◆ HAUTE HORLOGERIE &amp; PARFUMERIE ◆ EXTRAIT DE PARFUM PARIS ◆
      </textPath>
    </text>
  `);

  // 6. Rail Road Track / Minute Scale
  elements.push(`
    <!-- Railroad Track & Minute Marks -->
    <circle cx="${cx}" cy="${cy}" r="472" fill="none" stroke="url(#platGrad)" stroke-width="1.8" opacity="0.85"/>
    <circle cx="${cx}" cy="${cy}" r="436" fill="none" stroke="url(#platGrad)" stroke-width="1.4" opacity="0.85"/>
    <circle cx="${cx}" cy="${cy}" r="454" fill="none" stroke="url(#goldGrad)" stroke-width="0.8" stroke-dasharray="2 6" opacity="0.65"/>
  `);

  // 60 Minute ticks + 300 sub-second ticks
  elements.push(`<g stroke="#f4f4f5">`);
  for (let i = 0; i < 300; i++) {
    const deg = i * (360 / 300);
    const rad = (deg * Math.PI) / 180;
    const isMinute = i % 5 === 0;
    const isFiveMin = i % 25 === 0;

    const rOuter = 472;
    const rInner = isFiveMin ? 436 : isMinute ? 444 : 460;
    const sWidth = isFiveMin ? 2.4 : isMinute ? 1.6 : 0.8;
    const op = isFiveMin ? 0.95 : isMinute ? 0.75 : 0.4;
    const strokeCol = isFiveMin ? 'url(#goldGrad)' : '#f4f4f5';

    const x1 = cx + rInner * Math.cos(rad);
    const y1 = cy + rInner * Math.sin(rad);
    const x2 = cx + rOuter * Math.cos(rad);
    const y2 = cy + rOuter * Math.sin(rad);

    elements.push(`  <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${strokeCol}" stroke-width="${sWidth}" opacity="${op}"/>`);
  }
  elements.push(`</g>`);

  // 60 minute luminous dots at r = 480
  elements.push(`<g fill="url(#goldGrad)" opacity="0.9">`);
  for (let i = 0; i < 12; i++) {
    const rad = (i * 30 * Math.PI) / 180;
    const x = cx + 482 * Math.cos(rad);
    const y = cy + 482 * Math.sin(rad);
    elements.push(`  <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.8"/>`);
  }
  elements.push(`</g>`);

  // 7. Roman Numerals & Faceted Gold Hour Batons
  elements.push(`
    <!-- Roman Numerals (Haute Horlogerie Indices) -->
    <g font-family="'Cinzel', 'Playfair Display', 'Cormorant Garamond', 'Georgia', serif" font-size="36px" font-weight="600" text-anchor="middle" dominant-baseline="central" fill="#ffffff">
  `);
  for (let { num, angle } of romanNumerals) {
    const rad = (angle * Math.PI) / 180;
    const rNum = 398;
    const x = cx + rNum * Math.cos(rad);
    const y = cy + rNum * Math.sin(rad);
    elements.push(`    <text x="${x.toFixed(1)}" y="${y.toFixed(1)}" letter-spacing="1.5px">${num}</text>`);

    // Gold diamond marker just inside numeral
    const rMarker = 358;
    const mx = cx + rMarker * Math.cos(rad);
    const my = cy + rMarker * Math.sin(rad);
    elements.push(`    <polygon points="${mx},${my-5} ${mx+5},${my} ${mx},${my+5} ${mx-5},${my}" fill="url(#goldGrad)" opacity="0.85"/>`);
  }
  elements.push(`  </g>`);

  // 8. Secondary Inner Ring and Inscription
  elements.push(`
    <!-- Inner Ring -->
    <circle cx="${cx}" cy="${cy}" r="342" fill="none" stroke="url(#goldGrad)" stroke-width="1.5" opacity="0.8"/>
    <circle cx="${cx}" cy="${cy}" r="310" fill="none" stroke="url(#platGrad)" stroke-width="1.2" opacity="0.7"/>

    <!-- Inner Secondary Inscription -->
    <text font-family="'Cinzel', 'Playfair Display', serif" font-size="18.5px" font-weight="500" letter-spacing="6px" fill="#d4af37" opacity="0.88">
      <textPath href="#textArcInner" startOffset="50%" text-anchor="middle">
        • CHRONOMÈTRE CERTIFIÉ • MANUFACTURE SUISSE • 28,800 VPH • ÉDITION LIMITÉE •
      </textPath>
    </text>
  `);

  // 9. Sunburst Guilloché Geometry (48 elegant rosette curved lathe arcs)
  elements.push(`
    <!-- Guilloché Rosette Pattern -->
    <g fill="none" stroke="rgba(244, 244, 245, 0.16)" stroke-width="0.85">
  `);
  for (let i = 0; i < 48; i++) {
    const deg = i * (360 / 48);
    const rad1 = (deg * Math.PI) / 180;
    const rad2 = ((deg + 35) * Math.PI) / 180;
    const rStart = 145;
    const rEnd = 295;
    const x1 = cx + rStart * Math.cos(rad1);
    const y1 = cy + rStart * Math.sin(rad1);
    const x2 = cx + rEnd * Math.cos(rad2);
    const y2 = cy + rEnd * Math.sin(rad2);
    const cpx = cx + (rStart + 60) * Math.cos(rad1 + 0.3);
    const cpy = cy + (rStart + 60) * Math.sin(rad1 + 0.3);
    elements.push(`    <path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cpx.toFixed(1)} ${cpy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}"/>`);
  }
  // Reverse rosette spirals for sacred geometry mesh
  for (let i = 0; i < 48; i++) {
    const deg = i * (360 / 48);
    const rad1 = (deg * Math.PI) / 180;
    const rad2 = ((deg - 35) * Math.PI) / 180;
    const rStart = 145;
    const rEnd = 295;
    const x1 = cx + rStart * Math.cos(rad1);
    const y1 = cy + rStart * Math.sin(rad1);
    const x2 = cx + rEnd * Math.cos(rad2);
    const y2 = cy + rEnd * Math.sin(rad2);
    const cpx = cx + (rStart + 60) * Math.cos(rad1 - 0.3);
    const cpy = cy + (rStart + 60) * Math.sin(rad1 - 0.3);
    elements.push(`    <path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cpx.toFixed(1)} ${cpy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}"/>`);
  }
  elements.push(`  </g>`);

  // 10. Center Horological Complication (Tourbillon & Astronomical Compass Subdial)
  elements.push(`
    <!-- Central Horological Subdial Complication -->
    <g>
      <!-- Subdial Bezel -->
      <circle cx="${cx}" cy="${cy}" r="142" fill="#0d0d11" stroke="url(#platGrad)" stroke-width="2" opacity="0.95"/>
      <circle cx="${cx}" cy="${cy}" r="136" fill="none" stroke="url(#goldGrad)" stroke-width="1" opacity="0.7"/>
      <circle cx="${cx}" cy="${cy}" r="126" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="0.8" stroke-dasharray="3 3"/>

      <!-- 24H Astronomical Graduation Subdial -->
      <g font-family="'Cinzel', serif" font-size="11px" font-weight="600" text-anchor="middle" dominant-baseline="central" fill="url(#platGrad)">
        <text x="${cx}" y="${cy - 116}">24</text>
        <text x="${cx + 116}" y="${cy}">06</text>
        <text x="${cx}" y="${cy + 116}">12</text>
        <text x="${cx - 116}" y="${cy}">18</text>
      </g>

      <!-- Precision Crosshairs -->
      <line x1="${cx}" y1="${cy - 136}" x2="${cx}" y2="${cy + 136}" stroke="url(#platGrad)" stroke-width="0.75" opacity="0.45"/>
      <line x1="${cx - 136}" y1="${cy}" x2="${cx + 136}" y2="${cy}" stroke="url(#platGrad)" stroke-width="0.75" opacity="0.45"/>

      <!-- Tourbillon Tri-Bridge / Star Skeleton -->
      <g transform="translate(${cx}, ${cy})">
        <polygon points="0,-75 22,-20 75,0 20,22 0,75 -22,20 -75,0 -20,-22" fill="none" stroke="url(#goldGrad)" stroke-width="1.2" opacity="0.85"/>
        <circle cx="0" cy="0" r="42" fill="#14141a" stroke="url(#platGrad)" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="28" fill="none" stroke="url(#goldGrad)" stroke-width="1.2" stroke-dasharray="2 4"/>
        <!-- Ruby Jewel Center -->
        <circle cx="0" cy="0" r="14" fill="#9e1b32" stroke="#d4af37" stroke-width="1.4"/>
        <circle cx="0" cy="0" r="5" fill="#f4f4f5"/>
      </g>
    </g>
  `);

  return `<svg id="luxuryClockDial" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200" width="1200" height="1200">
${elements.join('\n')}
</svg>`;
}

const svg = generateLuxuryClockSVG();
fs.writeFileSync('e:/animtion/public/images/home/circle-text-en.svg', svg, 'utf8');
console.log('Generated Master Haute Horlogerie Clock Dial SVG at public/images/home/circle-text-en.svg (Bytes:', svg.length, ')');

