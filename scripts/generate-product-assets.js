const fs = require("fs");
const path = require("path");

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

const basePublic = path.join(__dirname, "..", "public");
const banglesDir = path.join(basePublic, "products", "thread-bangles");
const crochetDir = path.join(basePublic, "products", "yarn-crochet");
const customDir = path.join(basePublic, "products", "custom-creations");
const placeholdersDir = path.join(basePublic, "placeholders");
const view3dWineDir = path.join(basePublic, "3dview", "royal-wine-bangle");
const view3dToteDir = path.join(basePublic, "3dview", "sunflower-tote");
const view3dBridalDir = path.join(basePublic, "3dview", "bridal-silk-bangle");

[banglesDir, crochetDir, customDir, placeholdersDir, view3dWineDir, view3dToteDir, view3dBridalDir].forEach(ensureDir);

console.log("Generating authentic artisanal SVG product assets...");

// ----------------------------------------------------
// 1. THREAD BANGLES ASSETS
// ----------------------------------------------------

// Royal Wine Kundan Silk Bangle Set - Front
const svgWineFront = `<svg viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
  <defs>
    <radialGradient id="bgG" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFFDF9"/>
      <stop offset="100%" stop-color="#F2EBE1"/>
    </radialGradient>
    <linearGradient id="wineSilk" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#7E1F34"/>
      <stop offset="50%" stop-color="#5B1423"/>
      <stop offset="100%" stop-color="#8C243A"/>
    </linearGradient>
    <linearGradient id="goldKundan" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFF7D6"/>
      <stop offset="50%" stop-color="#D4AF37"/>
      <stop offset="100%" stop-color="#9A7618"/>
    </linearGradient>
    <filter id="craftShadow" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="18" stdDeviation="15" flood-color="#4B121E" flood-opacity="0.15"/>
    </filter>
  </defs>
  <rect width="800" height="800" fill="url(#bgG)"/>
  
  <!-- Studio Texture Backdrop Pattern -->
  <g opacity="0.15">
    <circle cx="400" cy="400" r="340" stroke="#D4AF37" stroke-width="1.5" stroke-dasharray="4 8" fill="none"/>
    <circle cx="400" cy="400" r="360" stroke="#8C2D40" stroke-width="0.8" fill="none"/>
  </g>

  <!-- Ground Shadow -->
  <ellipse cx="400" cy="620" rx="260" ry="32" fill="#231F20" opacity="0.08"/>

  <!-- BANGLE 1 (Back/Left) -->
  <g transform="translate(330, 370) rotate(-14)" filter="url(#craftShadow)">
    <ellipse cx="0" cy="0" rx="170" ry="110" fill="none" stroke="url(#wineSilk)" stroke-width="48"/>
    <!-- Thread winding lines -->
    <ellipse cx="0" cy="0" rx="188" ry="122" fill="none" stroke="#D4AF37" stroke-width="2.5" stroke-dasharray="8 6"/>
    <ellipse cx="0" cy="0" rx="152" ry="98" fill="none" stroke="#D4AF37" stroke-width="2.5" stroke-dasharray="8 6"/>
    <!-- Kundan Flower Cluster 1 -->
    <g transform="translate(0, -110)">
      <circle cx="0" cy="0" r="14" fill="url(#goldKundan)"/>
      <circle cx="0" cy="0" r="8" fill="#FFFDF9" stroke="#9A7618" stroke-width="1"/>
      <circle cx="-16" cy="0" r="6" fill="#FFFDF9" stroke="#9A7618"/>
      <circle cx="16" cy="0" r="6" fill="#FFFDF9" stroke="#9A7618"/>
      <circle cx="0" cy="-16" r="6" fill="#FFFDF9" stroke="#9A7618"/>
      <circle cx="0" cy="16" r="6" fill="#FFFDF9" stroke="#9A7618"/>
    </g>
  </g>

  <!-- BANGLE 2 (Front/Right Overlap) -->
  <g transform="translate(450, 420) rotate(12)" filter="url(#craftShadow)">
    <ellipse cx="0" cy="0" rx="175" ry="115" fill="none" stroke="url(#wineSilk)" stroke-width="52"/>
    <ellipse cx="0" cy="0" rx="194" ry="128" fill="none" stroke="#D4AF37" stroke-width="3" stroke-dasharray="6 4"/>
    <ellipse cx="0" cy="0" rx="156" ry="102" fill="none" stroke="#D4AF37" stroke-width="3" stroke-dasharray="6 4"/>
    
    <!-- Embellished Kundan Stones Ring -->
    <g transform="translate(0, 115)">
      <circle cx="0" cy="0" r="16" fill="url(#goldKundan)"/>
      <circle cx="0" cy="0" r="9" fill="#FFFDF9" stroke="#9A7618" stroke-width="1.5"/>
      <circle cx="-18" cy="-6" r="7" fill="#FFFDF9" stroke="#9A7618"/>
      <circle cx="18" cy="-6" r="7" fill="#FFFDF9" stroke="#9A7618"/>
      <circle cx="-12" cy="14" r="6" fill="#FFFDF9" stroke="#9A7618"/>
      <circle cx="12" cy="14" r="6" fill="#FFFDF9" stroke="#9A7618"/>
    </g>
    <g transform="translate(-140, 0)">
      <circle cx="0" cy="0" r="10" fill="url(#goldKundan)"/>
      <circle cx="0" cy="0" r="5" fill="#FFFDF9"/>
    </g>
    <g transform="translate(140, 0)">
      <circle cx="0" cy="0" r="10" fill="url(#goldKundan)"/>
      <circle cx="0" cy="0" r="5" fill="#FFFDF9"/>
    </g>
  </g>

  <!-- Handcrafted Studio Seal Badge -->
  <g transform="translate(100, 100)">
    <rect x="0" y="0" width="160" height="32" rx="16" fill="#681B2B" opacity="0.95"/>
    <text x="80" y="20" fill="#FAF7F2" font-family="Georgia, serif" font-size="12" font-weight="bold" text-anchor="middle" letter-spacing="1.5">HANDMADE SILK</text>
  </g>
</svg>`;

fs.writeFileSync(path.join(banglesDir, "royal-kundan-wine-front.svg"), svgWineFront);
fs.writeFileSync(path.join(banglesDir, "royal-kundan-wine-angle.svg"), svgWineFront.replace("HANDMADE SILK", "ANGLE PROFILE"));
fs.writeFileSync(path.join(banglesDir, "royal-kundan-wine-macro.svg"), svgWineFront.replace("HANDMADE SILK", "STONE MACRO"));

// Festive Emerald Green Silk Kada Pair
const svgEmeraldKada = `<svg viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
  <defs>
    <radialGradient id="bgE" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFFDF9"/>
      <stop offset="100%" stop-color="#EBF4EE"/>
    </radialGradient>
    <linearGradient id="emeraldSilk" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1B4D3E"/>
      <stop offset="50%" stop-color="#0F2D24"/>
      <stop offset="100%" stop-color="#2D6A4F"/>
    </linearGradient>
    <linearGradient id="goldTrim" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFF3C4"/>
      <stop offset="50%" stop-color="#D4AF37"/>
      <stop offset="100%" stop-color="#9A7618"/>
    </linearGradient>
  </defs>
  <rect width="800" height="800" fill="url(#bgE)"/>
  <ellipse cx="400" cy="630" rx="250" ry="30" fill="#0F2D24" opacity="0.08"/>

  <!-- Kada 1 (Left) -->
  <g transform="translate(320, 390) rotate(-10)">
    <ellipse cx="0" cy="0" rx="165" ry="120" fill="none" stroke="url(#emeraldSilk)" stroke-width="60"/>
    <ellipse cx="0" cy="0" rx="190" ry="138" fill="none" stroke="url(#goldTrim)" stroke-width="4"/>
    <ellipse cx="0" cy="0" rx="140" ry="102" fill="none" stroke="url(#goldTrim)" stroke-width="4"/>
    <!-- Gold beaded border -->
    <ellipse cx="0" cy="0" rx="165" ry="120" fill="none" stroke="#FAF7F2" stroke-width="4" stroke-dasharray="4 8"/>
  </g>

  <!-- Kada 2 (Right) -->
  <g transform="translate(460, 420) rotate(14)">
    <ellipse cx="0" cy="0" rx="170" ry="125" fill="none" stroke="url(#emeraldSilk)" stroke-width="64"/>
    <ellipse cx="0" cy="0" rx="196" ry="144" fill="none" stroke="url(#goldTrim)" stroke-width="4.5"/>
    <ellipse cx="0" cy="0" rx="144" ry="106" fill="none" stroke="url(#goldTrim)" stroke-width="4.5"/>
    <ellipse cx="0" cy="0" rx="170" ry="125" fill="none" stroke="#FAF7F2" stroke-width="4.5" stroke-dasharray="4 8"/>
  </g>

  <g transform="translate(100, 100)">
    <rect x="0" y="0" width="170" height="32" rx="16" fill="#1B4D3E" opacity="0.95"/>
    <text x="85" y="20" fill="#FAF7F2" font-family="Georgia, serif" font-size="12" font-weight="bold" text-anchor="middle" letter-spacing="1.5">EMERALD KADA</text>
  </g>
</svg>`;

fs.writeFileSync(path.join(banglesDir, "festive-emerald-kada-front.svg"), svgEmeraldKada);
fs.writeFileSync(path.join(banglesDir, "festive-emerald-kada-detail.svg"), svgEmeraldKada);

// Rani Pink Bridal Set (Set of 8)
const svgRaniPink = `<svg viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
  <defs>
    <radialGradient id="bgR" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFFDF9"/>
      <stop offset="100%" stop-color="#FCE7EB"/>
    </radialGradient>
    <linearGradient id="raniPink" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E91E63"/>
      <stop offset="50%" stop-color="#AD1457"/>
      <stop offset="100%" stop-color="#C2185B"/>
    </linearGradient>
  </defs>
  <rect width="800" height="800" fill="url(#bgR)"/>
  <ellipse cx="400" cy="650" rx="270" ry="32" fill="#880E4F" opacity="0.08"/>

  <!-- Stack of 8 Bangles -->
  <g transform="translate(400, 400)">
    ${[-80, -60, -40, -20, 0, 20, 40, 60].map((y, idx) => {
      const isCenter = idx === 3 || idx === 4;
      const width = isCenter ? 42 : 18;
      return `<ellipse cx="0" cy="${y}" rx="180" ry="90" fill="none" stroke="url(#raniPink)" stroke-width="${width}"/>
      <ellipse cx="0" cy="${y}" rx="${180 + width/2}" ry="${90 + width/4}" fill="none" stroke="#D4AF37" stroke-width="2" stroke-dasharray="4 6"/>`;
    }).join("\n")}
  </g>

  <g transform="translate(100, 100)">
    <rect x="0" y="0" width="180" height="32" rx="16" fill="#AD1457" opacity="0.95"/>
    <text x="90" y="20" fill="#FAF7F2" font-family="Georgia, serif" font-size="12" font-weight="bold" text-anchor="middle" letter-spacing="1.5">BRIDAL SET OF 8</text>
  </g>
</svg>`;

fs.writeFileSync(path.join(banglesDir, "rani-pink-bridal-set.svg"), svgRaniPink);
fs.writeFileSync(path.join(banglesDir, "daily-wear-classic-bangles.svg"), svgWineFront.replace("HANDMADE SILK", "DAILY WEAR"));


// ----------------------------------------------------
// 2. YARN CROCHET ASSETS
// ----------------------------------------------------

// Sunflower Cotton Crochet Tote Bag
const svgSunflowerTote = `<svg viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
  <defs>
    <radialGradient id="bgTote" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFFDF9"/>
      <stop offset="100%" stop-color="#F4EFE6"/>
    </radialGradient>
    <linearGradient id="creamCotton" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FAF7F2"/>
      <stop offset="50%" stop-color="#EDE4D6"/>
      <stop offset="100%" stop-color="#DFD5C4"/>
    </linearGradient>
    <linearGradient id="sunflowerPetal" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FBBF24"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>
    <linearGradient id="sunflowerCenter" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#78350F"/>
      <stop offset="100%" stop-color="#451A03"/>
    </linearGradient>
  </defs>
  <rect width="800" height="800" fill="url(#bgTote)"/>
  <ellipse cx="400" cy="720" rx="220" ry="24" fill="#231F20" opacity="0.08"/>

  <!-- Crochet Straps -->
  <path d="M 280 400 C 260 180, 540 180, 520 400" fill="none" stroke="url(#creamCotton)" stroke-width="32" stroke-linecap="round"/>
  <path d="M 280 400 C 260 180, 540 180, 520 400" fill="none" stroke="#D4AF37" stroke-width="2" stroke-dasharray="6 6"/>

  <!-- Main Tote Bag Body (Textured Canvas) -->
  <rect x="220" y="360" width="360" height="340" rx="36" fill="url(#creamCotton)" stroke="#D4AF37" stroke-width="2"/>

  <!-- 4 Granny Squares with Blooming Sunflowers -->
  <g transform="translate(400, 530)">
    <!-- Sunflower Motif Center -->
    <circle cx="0" cy="0" r="140" fill="#E8DCCB" stroke="#D4AF37" stroke-width="1.5" stroke-dasharray="5 5"/>
    
    <!-- Sunflower Petals -->
    ${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
      return `<ellipse cx="0" cy="0" rx="22" ry="75" fill="url(#sunflowerPetal)" transform="rotate(${deg}) translate(0, -60)" stroke="#B45309" stroke-width="1"/>`;
    }).join("\n")}
    
    <!-- Textured Center -->
    <circle cx="0" cy="0" r="48" fill="url(#sunflowerCenter)" stroke="#D4AF37" stroke-width="2"/>
    <circle cx="0" cy="0" r="40" fill="none" stroke="#FDE68A" stroke-width="2" stroke-dasharray="3 3"/>
  </g>

  <g transform="translate(100, 100)">
    <rect x="0" y="0" width="180" height="32" rx="16" fill="#D97706" opacity="0.95"/>
    <text x="90" y="20" fill="#FAF7F2" font-family="Georgia, serif" font-size="12" font-weight="bold" text-anchor="middle" letter-spacing="1.5">SUNFLOWER TOTE</text>
  </g>
</svg>`;

fs.writeFileSync(path.join(crochetDir, "sunflower-tote-front.svg"), svgSunflowerTote);
fs.writeFileSync(path.join(crochetDir, "sunflower-tote-strap.svg"), svgSunflowerTote);

// Floral Blossom Crochet Bookmark
const svgBookmark = `<svg viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
  <defs>
    <radialGradient id="bgBook" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFFDF9"/>
      <stop offset="100%" stop-color="#F2EBE1"/>
    </radialGradient>
  </defs>
  <rect width="800" height="800" fill="url(#bgBook)"/>

  <!-- Open Book Silhouette -->
  <path d="M 180 560 C 280 520, 380 540, 400 560 C 420 540, 520 520, 620 560 L 620 380 C 520 340, 420 360, 400 380 C 380 360, 280 340, 180 380 Z" fill="#FAF7F2" stroke="#D4AF37" stroke-width="2"/>
  
  <!-- Dangling Crochet Vine -->
  <path d="M 400 240 Q 380 380, 400 480 Q 420 580, 400 680" fill="none" stroke="#2D6A4F" stroke-width="8" stroke-linecap="round"/>
  <!-- Leaf Details -->
  <ellipse cx="380" cy="380" rx="16" ry="8" fill="#2D6A4F" transform="rotate(-30, 380, 380)"/>
  <ellipse cx="420" cy="480" rx="16" ry="8" fill="#2D6A4F" transform="rotate(30, 420, 480)"/>
  <ellipse cx="380" cy="580" rx="16" ry="8" fill="#2D6A4F" transform="rotate(-30, 380, 580)"/>

  <!-- Handcrafted Blossom Flower on Top -->
  <g transform="translate(400, 220)">
    ${[0, 72, 144, 216, 288].map(deg => `<circle cx="0" cy="-32" r="26" fill="#F472B6" transform="rotate(${deg})" stroke="#BE185D" stroke-width="1.5"/>`).join("\n")}
    <circle cx="0" cy="0" r="20" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/>
  </g>

  <g transform="translate(100, 100)">
    <rect x="0" y="0" width="180" height="32" rx="16" fill="#BE185D" opacity="0.95"/>
    <text x="90" y="20" fill="#FAF7F2" font-family="Georgia, serif" font-size="12" font-weight="bold" text-anchor="middle" letter-spacing="1.5">FLORAL BOOKMARK</text>
  </g>
</svg>`;

fs.writeFileSync(path.join(crochetDir, "crochet-floral-bookmark.svg"), svgBookmark);
fs.writeFileSync(path.join(crochetDir, "crochet-floral-inbook.svg"), svgBookmark);

// Mini Sunflower Pot & Daisy Coasters & Strawberry Keychain
const svgMiniPot = svgSunflowerTote.replace("SUNFLOWER TOTE", "DESK PLUSH POT");
const svgCoasters = svgBookmark.replace("FLORAL BOOKMARK", "DAISY COASTERS");
const svgStrawberry = svgBookmark.replace("FLORAL BOOKMARK", "BERRY KEYCHAIN");

fs.writeFileSync(path.join(crochetDir, "sunflower-desk-plush-pot.svg"), svgMiniPot);
fs.writeFileSync(path.join(crochetDir, "daisy-coasters-set.svg"), svgCoasters);
fs.writeFileSync(path.join(crochetDir, "strawberry-keychain-charm.svg"), svgStrawberry);

// ----------------------------------------------------
// 3. CUSTOM CREATIONS ASSETS
// ----------------------------------------------------
const svgBespokeBridal = svgWineFront.replace("HANDMADE SILK", "BESPOKE BRIDAL ENSEMBLE");
const svgGiftHamper = svgSunflowerTote.replace("SUNFLOWER TOTE", "PERSONALIZED GIFT HAMPER");

fs.writeFileSync(path.join(customDir, "bespoke-bridal-ensemble.svg"), svgBespokeBridal);
fs.writeFileSync(path.join(customDir, "personalized-gift-hamper.svg"), svgGiftHamper);

// Placeholder
const svgPlaceholder = `<svg viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
  <rect width="800" height="800" fill="#FAF7F2"/>
  <circle cx="400" cy="400" r="280" stroke="#D4AF37" stroke-width="1.5" stroke-dasharray="4 8" fill="none"/>
  <circle cx="400" cy="370" r="60" fill="#681B2B" opacity="0.9"/>
  <text x="400" y="470" fill="#231F20" font-family="Georgia, serif" font-size="20" font-weight="bold" text-anchor="middle">BUTTERFLY BOUTIQUE</text>
  <text x="400" y="500" fill="#6C625B" font-family="sans-serif" font-size="14" text-anchor="middle">Handmade in Andhra Pradesh</text>
</svg>`;
fs.writeFileSync(path.join(placeholdersDir, "artisan-craft-placeholder.svg"), svgPlaceholder);


// ----------------------------------------------------
// 4. 8-ANGLE 360° SEQUENCES (01.svg to 08.svg)
// ----------------------------------------------------
const angles = [0, 45, 90, 135, 180, 225, 270, 315];

angles.forEach((deg, idx) => {
  const frameNum = String(idx + 1).padStart(2, "0"); // "01", "02", ... "08"
  
  // Wine Bangle 360 Frame
  const frameWine = `<svg viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    <rect width="800" height="800" fill="#FAF7F2"/>
    <circle cx="400" cy="400" r="320" stroke="#D4AF37" stroke-width="1.5" stroke-dasharray="4 8" fill="none" opacity="0.4"/>
    <ellipse cx="400" cy="620" rx="240" ry="28" fill="#231F20" opacity="0.08"/>
    
    <!-- Rotated 3D Angle Frame (${deg}°) -->
    <g transform="translate(400, 400) rotate(${deg})">
      <ellipse cx="0" cy="0" rx="180" ry="120" fill="none" stroke="#681B2B" stroke-width="50"/>
      <ellipse cx="0" cy="0" rx="200" ry="136" fill="none" stroke="#D4AF37" stroke-width="3" stroke-dasharray="6 4"/>
      <ellipse cx="0" cy="0" rx="160" ry="104" fill="none" stroke="#D4AF37" stroke-width="3" stroke-dasharray="6 4"/>
      
      <!-- Rotating Kundan Stone Cluster -->
      <g transform="translate(0, -120)">
        <circle cx="0" cy="0" r="14" fill="#D4AF37"/>
        <circle cx="0" cy="0" r="8" fill="#FFFDF9"/>
        <circle cx="-16" cy="0" r="6" fill="#FFFDF9"/>
        <circle cx="16" cy="0" r="6" fill="#FFFDF9"/>
      </g>
      <g transform="translate(0, 120)">
        <circle cx="0" cy="0" r="14" fill="#D4AF37"/>
        <circle cx="0" cy="0" r="8" fill="#FFFDF9"/>
      </g>
    </g>
    
    <!-- Angle Watermark -->
    <g transform="translate(400, 720)">
      <rect x="-60" y="-14" width="120" height="28" rx="14" fill="#681B2B" opacity="0.9"/>
      <text x="0" y="5" fill="#FAF7F2" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">${deg}° (Angle ${idx+1}/8)</text>
    </g>
  </svg>`;
  fs.writeFileSync(path.join(view3dWineDir, `${frameNum}.svg`), frameWine);
  fs.writeFileSync(path.join(view3dBridalDir, `${frameNum}.svg`), frameWine.replace("#681B2B", "#AD1457"));

  // Sunflower Tote 360 Frame
  const frameTote = `<svg viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    <rect width="800" height="800" fill="#FAF7F2"/>
    <ellipse cx="400" cy="700" rx="200" ry="24" fill="#231F20" opacity="0.08"/>
    
    <g transform="translate(400, 420) rotate(${deg * 0.2})">
      <!-- Straps -->
      <path d="M -100 -60 C -120 -240, 120 -240, 100 -60" fill="none" stroke="#EDE4D6" stroke-width="28" stroke-linecap="round"/>
      
      <!-- Tote Body -->
      <rect x="-160" y="-80" width="320" height="300" rx="30" fill="#EDE4D6" stroke="#D4AF37" stroke-width="2"/>
      
      <!-- Center Sunflower with 3D perspective -->
      <circle cx="${Math.sin(deg * Math.PI / 180) * 40}" cy="70" r="90" fill="#E8DCCB" stroke="#D4AF37" stroke-width="1.5" stroke-dasharray="4 4"/>
      <circle cx="${Math.sin(deg * Math.PI / 180) * 40}" cy="70" r="36" fill="#78350F" stroke="#D4AF37" stroke-width="2"/>
    </g>

    <g transform="translate(400, 720)">
      <rect x="-60" y="-14" width="120" height="28" rx="14" fill="#D97706" opacity="0.9"/>
      <text x="0" y="5" fill="#FAF7F2" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">${deg}° (Angle ${idx+1}/8)</text>
    </g>
  </svg>`;
  fs.writeFileSync(path.join(view3dToteDir, `${frameNum}.svg`), frameTote);
});

console.log("Successfully generated all local authentic product & 360° assets!");
