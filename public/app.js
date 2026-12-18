(() => {
  "use strict";

  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const params = new URLSearchParams(window.location.search);
  const HOLD_MS = Math.max(800, Number(params.get("hold")) || 2300);

  /* =========================================================
     1. GLOSSY 3D VINYL-STYLE STATIONERY SVG ILLUSTRATIONS
     ========================================================= */
  const FIGURE_SVGS = {
    // Main 1: Bộ Bút Pastel Berry (Butter-yellow desk cup + pastel pens + round yellow base)
    m1: `<svg viewBox="0 0 420 560" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="m1Base" x1="60" y1="470" x2="360" y2="545" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FFE680"/>
          <stop offset="55%" stop-color="#F6C84C"/>
          <stop offset="100%" stop-color="#D99B26"/>
        </linearGradient>
        <radialGradient id="m1Cup" cx="38%" cy="28%" r="72%">
          <stop offset="0%" stop-color="#FFF4B8"/>
          <stop offset="48%" stop-color="#FBD96B"/>
          <stop offset="100%" stop-color="#E3A83B"/>
        </radialGradient>
        <linearGradient id="m1PenPink" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#FF9DC0"/>
          <stop offset="45%" stop-color="#E85A8B"/>
          <stop offset="100%" stop-color="#B93664"/>
        </linearGradient>
        <linearGradient id="m1PenMint" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#B9F5DC"/>
          <stop offset="50%" stop-color="#5FD1A5"/>
          <stop offset="100%" stop-color="#359974"/>
        </linearGradient>
        <linearGradient id="m1PenLav" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#DFD2FF"/>
          <stop offset="50%" stop-color="#9A82E0"/>
          <stop offset="100%" stop-color="#6B53B5"/>
        </linearGradient>
      </defs>
      <!-- Round Base -->
      <ellipse cx="210" cy="512" rx="146" ry="38" fill="#C98A1E"/>
      <ellipse cx="210" cy="496" rx="146" ry="38" fill="url(#m1Base)"/>
      <ellipse cx="210" cy="492" rx="126" ry="26" fill="rgba(255,255,255,0.32)"/>

      <!-- Pastel Pens sticking out -->
      <g transform="rotate(-14 148 210)">
        <rect x="122" y="54" width="44" height="230" rx="22" fill="url(#m1PenLav)"/>
        <rect x="131" y="68" width="9" height="175" rx="4.5" fill="rgba(255,255,255,0.42)"/>
        <path d="M130 54 L144 22 L158 54 Z" fill="#FFF4E6"/>
        <circle cx="144" cy="24" r="5" fill="#5D46A8"/>
      </g>
      <g transform="rotate(3 210 190)">
        <rect x="184" y="34" width="52" height="250" rx="24" fill="url(#m1PenPink)"/>
        <rect x="195" y="48" width="11" height="190" rx="5.5" fill="rgba(255,255,255,0.45)"/>
        <rect x="184" y="102" width="52" height="16" fill="#FFF4E6"/>
        <rect x="234" y="58" width="12" height="74" rx="6" fill="#FFF4E6"/>
      </g>
      <g transform="rotate(15 276 210)">
        <rect x="252" y="66" width="46" height="220" rx="18" fill="url(#m1PenMint)"/>
        <rect x="262" y="80" width="9" height="165" rx="4.5" fill="rgba(255,255,255,0.45)"/>
        <rect x="252" y="114" width="46" height="14" fill="#FFF8EE"/>
      </g>

      <!-- Glossy Pear-shaped Cup Body -->
      <path d="M98 242 C98 210 322 210 322 242 L338 424 C344 476 296 502 210 502 C124 502 76 476 82 424 Z" fill="url(#m1Cup)"/>
      <ellipse cx="210" cy="238" rx="112" ry="26" fill="#D9982B"/>
      <ellipse cx="210" cy="242" rx="96" ry="18" fill="#8C4E22" opacity="0.35"/>

      <!-- Raspberry spots -->
      <circle cx="122" cy="316" r="16" fill="#D95D88" opacity="0.88"/>
      <circle cx="300" cy="340" r="20" fill="#D95D88" opacity="0.88"/>
      <circle cx="136" cy="436" r="13" fill="#D95D88" opacity="0.82"/>
      <circle cx="282" cy="434" r="11" fill="#D95D88" opacity="0.82"/>

      <!-- Cute Glossy Face -->
      <circle cx="174" cy="350" r="15" fill="#3B1A2D"/>
      <circle cx="169" cy="344" r="5" fill="#FFF"/>
      <circle cx="246" cy="350" r="15" fill="#3B1A2D"/>
      <circle cx="241" cy="344" r="5" fill="#FFF"/>
      <ellipse cx="146" cy="374" rx="14" ry="8" fill="#F27BA5" opacity="0.65"/>
      <ellipse cx="274" cy="374" rx="14" ry="8" fill="#F27BA5" opacity="0.65"/>
      <path d="M188 378 Q210 400 232 378" stroke="#3B1A2D" stroke-width="7" stroke-linecap="round" fill="none"/>
      <rect x="203" y="384" width="12" height="10" rx="3" fill="#FFF"/>

      <!-- Specular Vinyl Highlight -->
      <path d="M116 274 C106 324 106 384 114 434" stroke="rgba(255,255,255,0.62)" stroke-width="14" stroke-linecap="round"/>
    </svg>`,

    // Sidekick 1: Gôm Tẩy Lilac Berry
    s1: `<svg viewBox="0 0 240 340" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="s1Body" cx="35%" cy="25%" r="75%">
          <stop offset="0%" stop-color="#E7D8FF"/>
          <stop offset="55%" stop-color="#B99AE8"/>
          <stop offset="100%" stop-color="#8766BE"/>
        </radialGradient>
      </defs>
      <!-- Tiny cream horns -->
      <path d="M78 62 Q64 20 96 42 Z" fill="#FFF4E4"/>
      <path d="M162 62 Q176 20 144 42 Z" fill="#FFF4E4"/>
      <!-- Eraser body -->
      <rect x="34" y="48" width="172" height="260" rx="76" fill="url(#s1Body)"/>
      <!-- Paper sleeve at bottom -->
      <path d="M34 198 H206 V250 C206 284 176 308 120 308 C64 308 34 284 34 250 Z" fill="#FFF5EA"/>
      <rect x="52" y="218" width="136" height="12" rx="6" fill="#D86F97" opacity="0.45"/>
      <!-- Spots -->
      <circle cx="64" cy="110" r="11" fill="#7D58B8" opacity="0.65"/>
      <circle cx="178" cy="126" r="13" fill="#7D58B8" opacity="0.65"/>
      <!-- Face -->
      <circle cx="96" cy="136" r="10" fill="#3A1830"/>
      <circle cx="93" cy="132" r="3.5" fill="#FFF"/>
      <circle cx="144" cy="136" r="10" fill="#3A1830"/>
      <circle cx="141" cy="132" r="3.5" fill="#FFF"/>
      <path d="M108 158 Q120 170 132 158" stroke="#3A1830" stroke-width="5.5" stroke-linecap="round"/>
      <!-- Gloss -->
      <path d="M58 92 C52 126 52 162 56 184" stroke="rgba(255,255,255,0.55)" stroke-width="10" stroke-linecap="round"/>
    </svg>`,

    // Main 2: Sổ Tay Bìa Cứng Cloud (Glossy Peach/Cream Notebook + round cream base)
    m2: `<svg viewBox="0 0 460 520" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="m2Base" x1="80" y1="430" x2="380" y2="505" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FFF8EE"/>
          <stop offset="55%" stop-color="#F2DFC8"/>
          <stop offset="100%" stop-color="#D4B89B"/>
        </linearGradient>
        <radialGradient id="m2Cover" cx="34%" cy="24%" r="76%">
          <stop offset="0%" stop-color="#FFD4B2"/>
          <stop offset="52%" stop-color="#F5A173"/>
          <stop offset="100%" stop-color="#D67649"/>
        </radialGradient>
      </defs>
      <!-- Round Base -->
      <ellipse cx="230" cy="472" rx="156" ry="38" fill="#C4A688"/>
      <ellipse cx="230" cy="456" rx="156" ry="38" fill="url(#m2Base)"/>
      <ellipse cx="230" cy="452" rx="134" ry="26" fill="rgba(255,255,255,0.45)"/>

      <!-- Cute Round Ears on top of notebook -->
      <circle cx="136" cy="90" r="36" fill="#F5A173"/>
      <circle cx="136" cy="90" r="19" fill="#FFE8D6"/>
      <circle cx="324" cy="90" r="36" fill="#F5A173"/>
      <circle cx="324" cy="90" r="19" fill="#FFE8D6"/>

      <!-- Notebook Stack Pages -->
      <rect x="108" y="98" width="268" height="354" rx="44" fill="#FFF7EC"/>
      <!-- Front Glossy Hardcover -->
      <rect x="92" y="88" width="268" height="354" rx="44" fill="url(#m2Cover)"/>
      <!-- Cream Belly / Label -->
      <rect x="138" y="218" width="176" height="162" rx="34" fill="#FFF4E6" opacity="0.92"/>

      <!-- Spiral Rings on Left -->
      <g fill="#FFF8F0" stroke="#C47852" stroke-width="3">
        <rect x="74" y="132" width="38" height="16" rx="8"/>
        <rect x="74" y="182" width="38" height="16" rx="8"/>
        <rect x="74" y="232" width="38" height="16" rx="8"/>
        <rect x="74" y="282" width="38" height="16" rx="8"/>
        <rect x="74" y="332" width="38" height="16" rx="8"/>
        <rect x="74" y="382" width="38" height="16" rx="8"/>
      </g>

      <!-- Ribbon Bookmark -->
      <path d="M294 438 V482 L310 468 L326 482 V438 Z" fill="#8C78C9"/>

      <!-- Cute Face (one big eye + one small eye like Peachy Fuzz!) -->
      <circle cx="186" cy="172" r="20" fill="#3A1830"/>
      <circle cx="179" cy="164" r="6.5" fill="#FFF"/>
      <circle cx="264" cy="176" r="12" fill="#3A1830"/>
      <circle cx="260" cy="172" r="4" fill="#FFF"/>
      <path d="M210 194 Q226 208 242 194" stroke="#3A1830" stroke-width="6" stroke-linecap="round"/>

      <!-- Decorative lines inside cream label -->
      <rect x="166" y="254" width="120" height="12" rx="6" fill="#E3976F" opacity="0.45"/>
      <rect x="166" y="284" width="94" height="10" rx="5" fill="#E3976F" opacity="0.32"/>
      <rect x="166" y="312" width="110" height="10" rx="5" fill="#E3976F" opacity="0.32"/>

      <!-- Glossy Highlight -->
      <path d="M126 116 C120 164 120 230 124 310" stroke="rgba(255,255,255,0.52)" stroke-width="12" stroke-linecap="round"/>
    </svg>`,

    // Sidekick 2: Chuốt Bút Chì Chick Vàng
    s2: `<svg viewBox="0 0 250 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="s2Body" cx="36%" cy="28%" r="72%">
          <stop offset="0%" stop-color="#FFF5B5"/>
          <stop offset="55%" stop-color="#FCD45C"/>
          <stop offset="100%" stop-color="#E2A42B"/>
        </radialGradient>
      </defs>
      <circle cx="125" cy="166" r="100" fill="url(#s2Body)"/>
      <!-- Top tuft -->
      <ellipse cx="125" cy="58" rx="20" ry="26" fill="#FCD45C"/>
      <!-- Orange spots -->
      <circle cx="64" cy="154" r="14" fill="#EB8242" opacity="0.72"/>
      <circle cx="186" cy="184" r="16" fill="#EB8242" opacity="0.72"/>
      <!-- Sharpener slot -->
      <circle cx="125" cy="214" r="18" fill="#5A2F1C"/>
      <circle cx="125" cy="214" r="11" fill="#2E160C"/>
      <!-- Face -->
      <circle cx="96" cy="144" r="10" fill="#3A1830"/>
      <circle cx="93" cy="140" r="3.5" fill="#FFF"/>
      <circle cx="154" cy="144" r="10" fill="#3A1830"/>
      <circle cx="151" cy="140" r="3.5" fill="#FFF"/>
      <path d="M114 166 Q125 176 136 166" stroke="#3A1830" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M62 114 C54 134 52 158 58 182" stroke="rgba(255,255,255,0.58)" stroke-width="10" stroke-linecap="round"/>
    </svg>`,

    // Main 3: Hộp Bút & Compa Pro (Cloud-cream tall capsule + tools + round cream base)
    m3: `<svg viewBox="0 0 420 560" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="m3Base" x1="65" y1="470" x2="355" y2="545" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FFF9F0"/>
          <stop offset="55%" stop-color="#EFE0CF"/>
          <stop offset="100%" stop-color="#D2BC9F"/>
        </linearGradient>
        <radialGradient id="m3Body" cx="35%" cy="24%" r="74%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="55%" stop-color="#FBF2E8"/>
          <stop offset="100%" stop-color="#DFCBB8"/>
        </radialGradient>
        <linearGradient id="m3Ruler" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#FFB685"/>
          <stop offset="55%" stop-color="#E87D44"/>
          <stop offset="100%" stop-color="#BA5624"/>
        </linearGradient>
      </defs>
      <!-- Round Base -->
      <ellipse cx="210" cy="512" rx="144" ry="38" fill="#C4AD93"/>
      <ellipse cx="210" cy="496" rx="144" ry="38" fill="url(#m3Base)"/>
      <ellipse cx="210" cy="492" rx="124" ry="25" fill="rgba(255,255,255,0.55)"/>

      <!-- Ruler & Mechanical Pencil peeking out -->
      <g transform="rotate(-12 155 180)">
        <rect x="118" y="34" width="58" height="240" rx="14" fill="url(#m3Ruler)"/>
        <g stroke="#FFF8EE" stroke-width="3.5" stroke-linecap="round">
          <line x1="118" y1="68" x2="138" y2="68"/>
          <line x1="118" y1="92" x2="132" y2="92"/>
          <line x1="118" y1="116" x2="138" y2="116"/>
          <line x1="118" y1="140" x2="132" y2="140"/>
          <line x1="118" y1="164" x2="138" y2="164"/>
        </g>
      </g>
      <!-- Compass / Protractor -->
      <g transform="rotate(14 265 180)">
        <path d="M250 40 L226 220 L242 224 L264 78 L286 224 L302 220 L278 40 Z" fill="#8D7AC9"/>
        <circle cx="264" cy="54" r="16" fill="#FFF7ED" stroke="#6E5AA8" stroke-width="5"/>
      </g>

      <!-- Cloud-Puff Tall Cream Case -->
      <rect x="96" y="182" width="228" height="316" rx="92" fill="url(#m3Body)"/>
      <!-- Cloud tufts on sides (raised arms) -->
      <circle cx="88" cy="300" r="34" fill="#FBF2E8"/>
      <circle cx="332" cy="300" r="34" fill="#FBF2E8"/>
      <!-- Zipper band -->
      <rect x="98" y="256" width="224" height="18" rx="9" fill="#E58958"/>
      <rect x="278" y="250" width="22" height="32" rx="8" fill="#FFF4E6" stroke="#C86A3A" stroke-width="3"/>

      <!-- Lilac spots -->
      <circle cx="136" cy="402" r="16" fill="#B69EE6" opacity="0.72"/>
      <circle cx="284" cy="420" r="19" fill="#B69EE6" opacity="0.72"/>
      <circle cx="268" cy="218" r="12" fill="#B69EE6" opacity="0.65"/>

      <!-- Face -->
      <circle cx="176" cy="340" r="14" fill="#3A1830"/>
      <circle cx="171" cy="335" r="4.5" fill="#FFF"/>
      <circle cx="244" cy="340" r="14" fill="#3A1830"/>
      <circle cx="239" cy="335" r="4.5" fill="#FFF"/>
      <ellipse cx="148" cy="362" rx="13" ry="7" fill="#F29B79" opacity="0.55"/>
      <ellipse cx="272" cy="362" rx="13" ry="7" fill="#F29B79" opacity="0.55"/>
      <path d="M192 366 Q210 384 228 366" stroke="#3A1830" stroke-width="6.5" stroke-linecap="round"/>

      <!-- Gloss -->
      <path d="M120 218 C112 276 112 346 118 416" stroke="rgba(255,255,255,0.85)" stroke-width="14" stroke-linecap="round"/>
    </svg>`,

    // Sidekick 3: Cuộn Washi Tape Raspberry
    s3: `<svg viewBox="0 0 240 320" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="s3Body" cx="35%" cy="28%" r="74%">
          <stop offset="0%" stop-color="#FFA8C7"/>
          <stop offset="52%" stop-color="#DF5F8E"/>
          <stop offset="100%" stop-color="#A83862"/>
        </radialGradient>
      </defs>
      <!-- Teardrop / Washi Buddy -->
      <path d="M120 28 C176 92 208 152 208 206 C208 264 168 302 120 302 C72 302 32 264 32 206 C32 152 64 92 120 28 Z" fill="url(#s3Body)"/>
      <!-- Inner Washi Ring -->
      <circle cx="120" cy="212" r="36" fill="#FFF5EB"/>
      <circle cx="120" cy="212" r="22" fill="#E0915E" opacity="0.35"/>
      <!-- White dots -->
      <circle cx="76" cy="144" r="9" fill="#FFF" opacity="0.72"/>
      <circle cx="166" cy="158" r="11" fill="#FFF" opacity="0.72"/>
      <circle cx="64" cy="236" r="8" fill="#FFF" opacity="0.65"/>
      <!-- Face -->
      <circle cx="96" cy="146" r="9.5" fill="#3A1830"/>
      <circle cx="93" cy="142" r="3" fill="#FFF"/>
      <circle cx="144" cy="146" r="9.5" fill="#3A1830"/>
      <circle cx="141" cy="142" r="3" fill="#FFF"/>
      <path d="M108 166 Q120 176 132 166" stroke="#3A1830" stroke-width="5" stroke-linecap="round"/>
      <path d="M62 158 C54 184 54 214 60 242" stroke="rgba(255,255,255,0.45)" stroke-width="9" stroke-linecap="round"/>
    </svg>`
  };

  /* =========================================================
     2. HERO VARIANTS & FULL SCHOOL SUPPLIES CATALOG
     ========================================================= */
  const VARIANTS = [
    {
      id: "hero-berry-pen",
      bg: "#CC6E8F",
      name: "Bộ Bút Pastel Berry",
      spec: "Ngòi 0.5mm + Mực khô nhanh + 1 trên 500",
      price: 189000,
      mainKey: "m1",
      sideKey: "s1",
      mainBox: { w: 920, h: 1214 },
      sideBox: { w: 531, h: 789 },
      emoji: "🖊️",
      image: "prod-1-berry-pen.jpg",
      stock: 12,
      unit: "bộ",
      category: "combo",
      shortDesc: "Cốc cắm bút kèm 6 bút gel pastel 0.5mm viết êm và gôm tẩy Lilac siêu sạch."
    },
    {
      id: "hero-cloud-notebook",
      bg: "#8C78C9",
      name: "Sổ Tay Bìa Cứng Cloud",
      spec: "Giấy 120gsm + Chống lem + 1 trên 300",
      price: 149000,
      mainKey: "m2",
      sideKey: "s2",
      mainBox: { w: 1046, h: 1138 },
      sideBox: { w: 579, h: 695 },
      emoji: "📓",
      image: "prod-2-cloud-notebook.jpg",
      stock: 18,
      unit: "cuốn",
      category: "notebook",
      shortDesc: "Sổ lò xo bìa cứng bo góc giấy dày 120gsm tặng kèm chuốt bút chì mini."
    },
    {
      id: "hero-pro-case",
      bg: "#E0915E",
      name: "Hộp Bút & Compa Pro",
      spec: "Nhựa ABS mờ + 12 món chuẩn + 1 trên 250",
      price: 229000,
      mainKey: "m3",
      sideKey: "s3",
      mainBox: { w: 901, h: 1239 },
      sideBox: { w: 581, h: 766 },
      emoji: "📐",
      image: "prod-3-pro-case.jpg",
      stock: 8,
      unit: "bộ",
      category: "tools",
      shortDesc: "Hộp bút dáng đứng chống sốc kèm thước, compa kim loại và cuộn washi tape."
    }
  ];

  const CATALOG = [
    ...VARIANTS.map((v, idx) => ({
      id: v.id,
      name: v.name,
      spec: v.spec,
      price: v.price,
      category: v.category,
      bg: v.bg,
      emoji: v.emoji,
      image: v.image,
      stock: v.stock,
      unit: v.unit,
      badge: "Studio Hero",
      heroIndex: idx,
      tags: ["nổi bật", "studio", "quà tặng", "combo", idx === 0 ? "bút" : idx === 1 ? "sổ" : "hộp bút compa"]
    })),
    {
      id: "gel-smooth-set",
      name: "Set 6 Bút Gel Khô Nhanh 0.5mm",
      spec: "Mực đen & xanh đậm · Đệm tay silicon êm",
      price: 68000,
      stock: 25,
      unit: "set",
      category: "pen",
      bg: "#D97C9B",
      emoji: "✒️",
      image: "prod-4-gel-set.png",
      badge: "Bán chạy",
      tags: ["bút", "bút gel", "không lem", "cấp 2", "cấp 3", "đại học", "rẻ"]
    },
    {
      id: "pastel-highlight-6",
      name: "Bộ 6 Bút Highlight Pastel Dịu Mắt",
      spec: "Đầu vát 1–4mm · Không thấm qua giấy 80gsm",
      price: 75000,
      stock: 20,
      unit: "bộ",
      category: "pen",
      bg: "#E7A56E",
      emoji: "🖍️",
      image: "prod-5-highlight.jpg",
      badge: "Yêu thích",
      tags: ["bút", "highlight", "dạ quang", "ghi chú", "đại học", "cấp 3"]
    },
    {
      id: "dotgrid-a5",
      name: "Sổ Chấm Dot Grid A5 Bullet Journal",
      spec: "160 trang giấy kem 120gsm · Mở phẳng 180°",
      price: 95000,
      stock: 15,
      unit: "cuốn",
      category: "notebook",
      bg: "#9B89D4",
      emoji: "📒",
      image: "prod-6-dotgrid.jpg",
      badge: "Mới về",
      tags: ["sổ", "vở", "dot", "ghi chú", "đại học", "cấp 3"]
    },
    {
      id: "math-compass-kit",
      name: "Bộ Thước & Compa Hình Học Kim Loại",
      spec: "Thước 20cm, ê-ke, đo độ, compa khóa trục",
      price: 89000,
      stock: 10,
      unit: "bộ",
      category: "tools",
      bg: "#6E9BC9",
      emoji: "📏",
      image: "prod-7-compass-kit.jpg",
      badge: "Chuẩn thi",
      tags: ["thước", "compa", "toán", "cấp 2", "cấp 3", "dụng cụ"]
    },
    {
      id: "eraser-sharpener-duo",
      name: "Bộ Đôi Tẩy Siêu Sạch & Gọt Bút Chì",
      spec: "Ít vụn bụi · Lưỡi thép Nhật sắc bén",
      price: 45000,
      stock: 30,
      unit: "bộ",
      category: "tools",
      bg: "#75B99C",
      emoji: "🧼",
      image: "prod-8-eraser-duo.jpg",
      badge: "Tiết kiệm",
      tags: ["tẩy", "gôm", "gọt", "cấp 1", "cấp 2", "rẻ"]
    },
    {
      id: "back-to-school-combo",
      name: "Combo Học Sinh Toàn Diện (9 Món)",
      spec: "Sổ A5 + 4 bút gel + Highlight + Hộp bút vải",
      price: 195000,
      stock: 6,
      unit: "combo",
      category: "combo",
      bg: "#CC6E8F",
      emoji: "🎒",
      image: "prod-9-combo.jpg",
      badge: "Tiết kiệm 18%",
      tags: ["combo", "học sinh", "cấp 1", "cấp 2", "cấp 3", "dưới 200k"]
    }
  ];

  const formatVND = (n) => n.toLocaleString("vi-VN") + "₫";

  /* =========================================================
     3. TWEEN ENGINE & EASINGS (EXACT GLOOP SPEC)
     ========================================================= */
  const EASINGS = {
    out3: (t) => 1 - Math.pow(1 - t, 3),
    out4: (t) => 1 - Math.pow(1 - t, 4),
    in2: (t) => t * t,
    io3: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    land: (t) => 0.55 * Math.sin((t * Math.PI) / 2) + 0.45 * (1 - Math.pow(1 - t, 3)),
    io2: (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
    in3s: (t) => 1.6 * Math.pow(t, 3) - 0.6 * Math.pow(t, 4)
  };

  const activeTweens = new Set();
  let rafId = null;

  function tick(now) {
    for (const tw of Array.from(activeTweens)) {
      const raw = Math.min(1, (now - tw.start) / tw.dur);
      const eased = tw.ease(raw);
      tw.cb(eased, raw);
      if (raw >= 1) {
        activeTweens.delete(tw);
        tw.resolve();
      }
    }
    if (activeTweens.size > 0) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  }

  function tween(dur, cb, easeName = "out3") {
    const ease = EASINGS[easeName] || EASINGS.out3;
    if (REDUCED_MOTION || dur <= 0) {
      cb(1, 1);
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      activeTweens.add({ start: performance.now(), dur, cb, ease, resolve });
      if (!rafId) rafId = requestAnimationFrame(tick);
    });
  }

  function wait(ms) {
    if (REDUCED_MOTION || ms <= 0) return Promise.resolve();
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /* =========================================================
     4. SCALING SYSTEM & FIGURE LAYOUT
     ========================================================= */
  const heroEl = document.getElementById("hero");
  const frameEl = document.getElementById("frame");
  const wordArt = document.getElementById("wordArt");
  const wordToys = document.getElementById("wordToys");
  const contactShadow = document.getElementById("contactShadow");
  const variantSwap = document.getElementById("variantSwap");
  const variantName = document.getElementById("variantName");
  const variantSpec = document.getElementById("variantSpec");
  const descriptionEl = document.getElementById("description");
  const heroPriceEl = document.getElementById("heroPrice");
  const cartBtn = document.getElementById("openCartBtn");
  const buyNowBtn = document.getElementById("buyNowBtn");
  const vb0Blur = document.getElementById("vb0-blur");
  const vb1Blur = document.getElementById("vb1-blur");

  let U = 1;
  let isPortrait = false;
  let frameW = 1440;
  let frameH = 900;
  let frameTopU = 0;

  const figures = {};
  const figState = {};

  function getMetrics() {
    if (isPortrait) {
      return {
        mainCx: 240,
        mainBase: 600,
        mainScale: 0.25,
        sideCx: 112,
        sideBase: 550,
        sideScale: 0.225
      };
    }
    return {
      mainCx: 737,
      mainBase: 680,
      mainScale: 0.453,
      sideCx: 478,
      sideBase: 578,
      sideScale: 0.42
    };
  }

  function createFigures() {
    VARIANTS.forEach((v, idx) => {
      const mEl = document.createElement("div");
      mEl.className = "figure figure-main";
      mEl.innerHTML = FIGURE_SVGS[v.mainKey];
      frameEl.appendChild(mEl);
      figures[v.mainKey] = { el: mEl, isMain: true, box: v.mainBox, blurSlot: idx % 2 };
      figState[v.mainKey] = { x: 0, y: 0, r: 0, s: 1, opacity: 1, blur: 0, visible: false };

      const sEl = document.createElement("div");
      sEl.className = "figure figure-side";
      sEl.innerHTML = FIGURE_SVGS[v.sideKey];
      frameEl.appendChild(sEl);
      figures[v.sideKey] = { el: sEl, isMain: false, box: v.sideBox };
      figState[v.sideKey] = { x: 0, y: 0, r: -12, s: 1, opacity: 1, blur: 0, visible: false };
    });
  }

  function applyFigureTransform(key) {
    const f = figures[key];
    const st = figState[key];
    if (!f || !st) return;
    f.el.style.visibility = st.visible ? "visible" : "hidden";
    f.el.style.opacity = st.opacity;
    f.el.style.transform = `translate(${st.x * U}px, ${st.y * U}px) rotate(${st.r}deg) scale(${st.s})`;

    if (f.isMain) {
      const baseShadow = `drop-shadow(0 ${18 * U}px ${22 * U}px rgba(60, 10, 40, 0.22))`;
      if (st.blur >= 0.4 && !REDUCED_MOTION) {
        const filterId = f.blurSlot === 0 ? "vb0" : "vb1";
        const blurNode = f.blurSlot === 0 ? vb0Blur : vb1Blur;
        blurNode.setAttribute("stdDeviation", `0 ${(st.blur * U).toFixed(2)}`);
        f.el.style.filter = `url(#${filterId}) ${baseShadow}`;
      } else {
        f.el.style.filter = baseShadow;
      }
    }
  }

  function setShadow(opacity) {
    const clamped = Math.max(0, Math.min(1, opacity));
    contactShadow.style.opacity = clamped;
    contactShadow.style.transform = `translateX(-50%) scaleX(${0.55 + 0.45 * clamped})`;
  }

  function layout() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    isPortrait = vh > vw && vw <= 1100;
    frameW = isPortrait ? 390 : 1440;
    frameH = isPortrait ? 844 : 900;
    U = Math.min(vw / frameW, vh / frameH);
    document.documentElement.style.setProperty("--u", `${U}px`);

    const framePxH = frameH * U;
    frameTopU = isPortrait ? 0 : Math.max(0, (vh - framePxH) / 2 / U);

    const m = getMetrics();
    Object.keys(figures).forEach((key) => {
      const f = figures[key];
      const sc = (f.isMain ? m.mainScale : m.sideScale) * U;
      const w = f.box.w * sc;
      const h = f.box.h * sc;
      const cx = (f.isMain ? m.mainCx : m.sideCx) * U;
      const base = (f.isMain ? m.mainBase : m.sideBase) * U;
      f.el.style.width = `${w}px`;
      f.el.style.height = `${h}px`;
      f.el.style.left = `${cx - w / 2}px`;
      f.el.style.top = `${base - h}px`;
      applyFigureTransform(key);
    });
  }

  /* =========================================================
     5. HERO MOTION CHOREOGRAPHY
     ========================================================= */
  let currentIndex = 0;
  let busy = false;
  let queuedDir = 0;
  let queuedTarget = null;
  let queuedBuy = false;
  let autoTimer = null;

  function clearAuto() {
    if (autoTimer) {
      clearTimeout(autoTimer);
      autoTimer = null;
    }
  }

  function armAuto() {
    clearAuto();
    if (REDUCED_MOTION) return;
    autoTimer = setTimeout(() => {
      if (!busy) switchVariant(1);
    }, HOLD_MS);
  }

  function dropIn(mainKey, dur = 950) {
    const m = getMetrics();
    const startY = -(m.mainBase + frameTopU + 40);
    const st = figState[mainKey];
    st.x = 0;
    st.y = startY;
    st.r = 0;
    st.s = 1;
    st.opacity = 1;
    st.blur = 0;
    st.visible = true;
    applyFigureTransform(mainKey);

    let prevY = startY;
    const pFig = tween(
      dur,
      (eased, raw) => {
        const y = startY * (1 - eased);
        const dy = Math.abs(y - prevY);
        prevY = y;
        st.y = y;
        st.blur = raw > 0.6 ? 0 : Math.min(12, dy * 0.45);
        applyFigureTransform(mainKey);
      },
      "land"
    ).then(() => {
      st.y = 0;
      st.blur = 0;
      applyFigureTransform(mainKey);
    });

    const pShadow = tween(dur * 0.9, (e) => setShadow(e), "out3");
    return Promise.all([pFig, pShadow]);
  }

  function fallOut(mainKey) {
    const m = getMetrics();
    const endY = frameH + frameTopU - m.mainBase + 760;
    const st = figState[mainKey];
    let prevY = st.y;

    const pFig = tween(
      700,
      (eased) => {
        const y = endY * eased;
        const dy = Math.abs(y - prevY);
        prevY = y;
        st.y = y;
        st.blur = Math.min(12, dy * 0.45);
        applyFigureTransform(mainKey);
      },
      "in3s"
    ).then(() => {
      st.visible = false;
      st.y = 0;
      st.x = 0;
      st.r = 0;
      st.blur = 0;
      applyFigureTransform(mainKey);
    });

    const pShadow = tween(700 * 0.7, (e) => setShadow(1 - e), "out3");
    return Promise.all([pFig, pShadow]);
  }

  function sidekickOut(sideKey) {
    const m = getMetrics();
    const startX = m.mainCx - m.sideCx;
    const startY = (m.mainBase - m.sideBase) * 0.4;
    const st = figState[sideKey];
    st.visible = true;
    st.opacity = 1;
    st.x = startX;
    st.y = startY;
    st.r = 0;
    st.s = 0.86;
    applyFigureTransform(sideKey);

    return tween(
      850,
      (e) => {
        st.x = startX * (1 - e);
        st.y = startY * (1 - e);
        st.r = -12 * e;
        st.s = 0.86 + 0.14 * e;
        applyFigureTransform(sideKey);
      },
      "out3"
    );
  }

  function sidekickIn(sideKey) {
    const m = getMetrics();
    const endX = m.mainCx - m.sideCx;
    const endY = (m.mainBase - m.sideBase) * 0.4;
    const st = figState[sideKey];
    if (!st.visible) return Promise.resolve();

    return tween(
      480,
      (e) => {
        st.x = endX * e;
        st.y = endY * e;
        st.r = -12 * (1 - e);
        st.s = 1 - 0.14 * e;
        applyFigureTransform(sideKey);
      },
      "io2"
    ).then(() => {
      st.visible = false;
      applyFigureTransform(sideKey);
    });
  }

  async function swapVariantText(variant) {
    await tween(
      320,
      (e) => {
        variantSwap.style.opacity = 1 - e;
        variantSwap.style.transform = `translateY(${-10 * U * e}px)`;
      },
      "in2"
    );
    variantName.textContent = variant.name;
    variantSpec.textContent = variant.spec;
    heroPriceEl.textContent = formatVND(variant.price);

    await tween(
      650,
      (e) => {
        variantSwap.style.opacity = e;
        variantSwap.style.transform = `translateY(${12 * U * (1 - e)}px)`;
      },
      "out3"
    );
    variantSwap.style.transform = "";
  }

  async function switchVariant(dir, explicitIndex = null) {
    const nextIdx =
      explicitIndex !== null
        ? explicitIndex
        : (currentIndex + dir + VARIANTS.length) % VARIANTS.length;

    if (nextIdx === currentIndex && !busy) return;

    if (busy) {
      if (explicitIndex !== null) {
        queuedTarget = explicitIndex;
        queuedDir = 0;
      } else {
        queuedDir = dir;
        queuedTarget = null;
      }
      return;
    }

    clearAuto();
    const prevV = VARIANTS[currentIndex];
    const nextV = VARIANTS[nextIdx];

    if (REDUCED_MOTION) {
      figState[prevV.mainKey].visible = false;
      figState[prevV.sideKey].visible = false;
      applyFigureTransform(prevV.mainKey);
      applyFigureTransform(prevV.sideKey);

      currentIndex = nextIdx;
      document.documentElement.style.setProperty("--bg", nextV.bg);
      variantName.textContent = nextV.name;
      variantSpec.textContent = nextV.spec;
      heroPriceEl.textContent = formatVND(nextV.price);

      figState[nextV.mainKey] = { x: 0, y: 0, r: 0, s: 1, opacity: 1, blur: 0, visible: true };
      figState[nextV.sideKey] = { x: 0, y: 0, r: -12, s: 1, opacity: 1, blur: 0, visible: true };
      applyFigureTransform(nextV.mainKey);
      applyFigureTransform(nextV.sideKey);
      setShadow(1);
      return;
    }

    busy = true;
    const pSideIn = sidekickIn(prevV.sideKey);

    await wait(260);
    const pFall = fallOut(prevV.mainKey);

    await wait(360); // t = 620ms
    document.documentElement.style.setProperty("--bg", nextV.bg);
    const pText = swapVariantText(nextV);

    await wait(200); // t = 820ms
    currentIndex = nextIdx;
    const pDrop = dropIn(nextV.mainKey, 950);

    await Promise.all([pSideIn, pFall, pText, pDrop]);
    await wait(350);
    await sidekickOut(nextV.sideKey);

    busy = false;
    flushQueue();
  }

  function flushQueue() {
    if (queuedBuy) {
      queuedBuy = false;
      runBuyNow();
      return;
    }
    if (queuedTarget !== null) {
      const target = queuedTarget;
      queuedTarget = null;
      switchVariant(0, target);
      return;
    }
    if (queuedDir !== 0) {
      const d = queuedDir;
      queuedDir = 0;
      switchVariant(d);
      return;
    }
    armAuto();
  }

  async function runIntro() {
    const v0 = VARIANTS[0];
    document.documentElement.style.setProperty("--bg", v0.bg);
    variantName.textContent = v0.name;
    variantSpec.textContent = v0.spec;
    heroPriceEl.textContent = formatVND(v0.price);

    if (REDUCED_MOTION) {
      document.body.classList.remove("pre");
      wordArt.style.opacity = 1;
      wordToys.style.opacity = 0.93;
      descriptionEl.style.opacity = 0.86;
      figState[v0.mainKey] = { x: 0, y: 0, r: 0, s: 1, opacity: 1, blur: 0, visible: true };
      figState[v0.sideKey] = { x: 0, y: 0, r: -12, s: 1, opacity: 1, blur: 0, visible: true };
      applyFigureTransform(v0.mainKey);
      applyFigureTransform(v0.sideKey);
      setShadow(1);
      return;
    }

    busy = true;
    const riseEls = Array.from(document.querySelectorAll(".rise"));
    riseEls.forEach((el) => {
      el.style.opacity = 0;
      el.style.transform = `translateY(${16 * U}px)`;
    });
    wordArt.style.opacity = 0;
    wordToys.style.opacity = 0;
    descriptionEl.style.opacity = 0;
    document.body.classList.remove("pre");

    // 0ms: UI rise
    const pRise = tween(
      800,
      (e) => {
        riseEls.forEach((el) => {
          el.style.opacity = e;
          el.style.transform = `translateY(${16 * U * (1 - e)}px)`;
        });
      },
      "out3"
    ).then(() => {
      riseEls.forEach((el) => {
        el.style.transform = "";
      });
    });

    // 300ms: STUDY slides in from left
    const artRect = wordArt.getBoundingClientRect();
    const artStart = -(artRect.left + artRect.width + 40 * U);
    const pArt = wait(300).then(() =>
      tween(
        950,
        (e, raw) => {
          wordArt.style.transform = `translateX(${artStart * (1 - e)}px)`;
          wordArt.style.opacity = Math.min(1, EASINGS.out3(raw) * 1.15);
        },
        "out4"
      )
    );

    // 1000ms: GEAR slides in from right + main figure drops in
    const toysRect = wordToys.getBoundingClientRect();
    const toysStart = window.innerWidth - toysRect.left + 40 * U;
    const pToys = wait(1000).then(() =>
      tween(
        950,
        (e, raw) => {
          wordToys.style.transform = `translateX(${toysStart * (1 - e)}px)`;
          wordToys.style.opacity = Math.min(0.93, EASINGS.out3(raw) * 1.07);
        },
        "out4"
      )
    );

    const pDrop = wait(1000).then(() => dropIn(v0.mainKey, 1000));

    // 1500ms: Description fades in
    const pDesc = wait(1500).then(() =>
      tween(
        900,
        (e) => {
          descriptionEl.style.opacity = 0.86 * e;
          descriptionEl.style.transform = `translateY(${10 * U * (1 - e)}px)`;
        },
        "out3"
      )
    );

    // 2450ms: Sidekick slides out
    const pSide = wait(2450).then(() => sidekickOut(v0.sideKey));

    await Promise.all([pRise, pArt, pToys, pDrop, pDesc, pSide]);
    busy = false;
    flushQueue();
  }

  /* =========================================================
     6. BUY NOW FLY-TO-CART QUADRATIC BÉZIER ARC
     ========================================================= */
  let qty = 1;
  const qtyValEl = document.getElementById("qtyVal");
  document.getElementById("qtyMinus").addEventListener("click", () => {
    qty = Math.max(1, qty - 1);
    qtyValEl.textContent = String(qty);
  });
  document.getElementById("qtyPlus").addEventListener("click", () => {
    qty = Math.min(9, qty + 1);
    qtyValEl.textContent = String(qty);
  });

  async function runBuyNow() {
    const v = VARIANTS[currentIndex];
    if (REDUCED_MOTION) {
      addToCart(v.id, qty);
      showToast(`Đã thêm ${qty} × ${v.name} vào giỏ!`);
      return;
    }

    if (busy) {
      queuedBuy = true;
      return;
    }

    clearAuto();
    busy = true;
    buyNowBtn.disabled = true;

    const mEl = figures[v.mainKey].el;
    const rect = mEl.getBoundingClientRect();
    const cartRect = cartBtn.getBoundingClientRect();

    const flyer = document.createElement("div");
    flyer.className = "flyer";
    flyer.style.left = `${rect.left}px`;
    flyer.style.top = `${rect.top}px`;
    flyer.style.width = `${rect.width}px`;
    flyer.style.height = `${rect.height}px`;
    flyer.innerHTML = FIGURE_SVGS[v.mainKey];
    document.body.appendChild(flyer);

    // Hide real main, tuck sidekick, fade shadow
    figState[v.mainKey].visible = false;
    applyFigureTransform(v.mainKey);
    const pSide = sidekickIn(v.sideKey);
    const pShad = tween(300, (e) => setShadow(1 - e), "out3");

    const startX = rect.left + rect.width / 2;
    const startY = rect.top + rect.height / 2;
    const endX = cartRect.left + cartRect.width / 2;
    const endY = cartRect.top + cartRect.height / 2;
    const ctrlX = startX + (endX - startX) * 0.35;
    const ctrlY = Math.min(startY, endY) - rect.height * 0.35;
    const endScale = Math.max(0.05, (cartRect.width * 0.55) / rect.width);

    await tween(
      1200,
      (e, raw) => {
        const inv = 1 - e;
        const bx = inv * inv * startX + 2 * inv * e * ctrlX + e * e * endX;
        const by = inv * inv * startY + 2 * inv * e * ctrlY + e * e * endY;
        const dx = bx - startX;
        const dy = by - startY;
        const sc = 1 + (endScale - 1) * EASINGS.out3(raw);
        const rot = -16 * e;
        const op = raw > 0.9 ? Math.max(0, 1 - (raw - 0.9) / 0.1) : 1;
        flyer.style.transform = `translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(${sc})`;
        flyer.style.opacity = op;
      },
      "io3"
    );

    flyer.remove();
    addToCart(v.id, qty);
    triggerCartBump();
    showToast(`Đã thêm ${qty} × ${v.name} vào giỏ!`);

    await Promise.all([pSide, pShad]);
    await wait(250);
    await dropIn(v.mainKey, 950);
    await wait(300);
    await sidekickOut(v.sideKey);

    buyNowBtn.disabled = false;
    busy = false;
    flushQueue();
  }

  function triggerCartBump() {
    cartBtn.classList.remove("bump");
    void cartBtn.offsetWidth;
    cartBtn.classList.add("bump");
  }

  buyNowBtn.addEventListener("click", runBuyNow);

  /* =========================================================
     7. ARROWS, KEYBOARD & POINTER DRAG / SWIPE
     ========================================================= */
  document.getElementById("prevBtn").addEventListener("click", () => switchVariant(-1));
  document.getElementById("nextBtn").addEventListener("click", () => switchVariant(1));

  window.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (document.querySelector(".overlay.open") || chatPanel.classList.contains("open")) {
      if (e.key === "Escape") {
        closeAllOverlays();
        closeChat();
      }
      return;
    }
    if (e.key === "ArrowLeft") switchVariant(-1);
    if (e.key === "ArrowRight") switchVariant(1);
  });

  let dragActive = false;
  let dragStarted = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragDx = 0;

  heroEl.addEventListener("pointerdown", (e) => {
    if (busy) return;
    if (e.target.closest("button, a, input")) return;
    dragActive = true;
    dragStarted = false;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragDx = 0;
  });

  window.addEventListener("pointermove", (e) => {
    if (!dragActive) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    if (!dragStarted) {
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        dragStarted = true;
        clearAuto();
        heroEl.classList.add("dragging");
      } else {
        return;
      }
    }
    dragDx = dx;
    const v = VARIANTS[currentIndex];
    const st = figState[v.mainKey];
    const dxU = dx / U;
    st.x = dxU * 0.35;
    st.r = dxU * 0.012;
    applyFigureTransform(v.mainKey);
  });

  window.addEventListener("pointerup", () => {
    if (!dragActive) return;
    dragActive = false;
    heroEl.classList.remove("dragging");
    if (!dragStarted) return;
    dragStarted = false;

    const v = VARIANTS[currentIndex];
    const st = figState[v.mainKey];
    if (Math.abs(dragDx) > 60) {
      const dir = dragDx < 0 ? 1 : -1;
      switchVariant(dir);
    } else {
      const fromX = st.x;
      const fromR = st.r;
      tween(
        520,
        (e) => {
          st.x = fromX * (1 - e);
          st.r = fromR * (1 - e);
          applyFigureTransform(v.mainKey);
        },
        "out3"
      ).then(() => armAuto());
    }
  });

  /* =========================================================
     8. SHOPPING CART, PROMO CODE & COLLECTION MODAL
     ========================================================= */
  const FREE_SHIP_THRESHOLD = 250000;
  const SHIPPING_FEE = 25000;
  let cart = [];
  let promoApplied = false;

  const cartBadge = document.getElementById("cartBadge");
  const cartItemsEl = document.getElementById("cartItems");
  const cartSubtotalEl = document.getElementById("cartSubtotal");
  const cartDiscountEl = document.getElementById("cartDiscount");
  const discountRow = document.getElementById("discountRow");
  const cartShippingEl = document.getElementById("cartShipping");
  const cartTotalEl = document.getElementById("cartTotal");
  const freeShipText = document.getElementById("freeShipText");
  const freeShipFill = document.getElementById("freeShipFill");
  const checkoutFields = document.getElementById("checkoutFields");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const promoInput = document.getElementById("promoInput");
  const promoMsg = document.getElementById("promoMsg");

  function addToCart(productId, amount = 1) {
    const product = CATALOG.find((p) => p.id === productId);
    if (!product) return;
    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += amount;
    } else {
      cart.push({ ...product, qty: amount });
    }
    renderCart();
  }

  function updateCartQty(productId, delta) {
    const item = cart.find((i) => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter((i) => i.id !== productId);
    }
    renderCart();
  }

  function getCartTotals() {
    const count = cart.reduce((s, i) => s + i.qty, 0);
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const discount = promoApplied ? Math.round(subtotal * 0.15) : 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    const shipping = afterDiscount === 0 || afterDiscount >= FREE_SHIP_THRESHOLD ? 0 : SHIPPING_FEE;
    return { count, subtotal, discount, shipping, total: afterDiscount + shipping };
  }

  function renderCart() {
    const { count, subtotal, discount, shipping, total } = getCartTotals();
    cartBadge.textContent = String(count);
    cartBadge.classList.toggle("show", count > 0);

    const remaining = Math.max(0, FREE_SHIP_THRESHOLD - subtotal);
    const pct = Math.min(100, (subtotal / FREE_SHIP_THRESHOLD) * 100);
    freeShipFill.style.width = `${pct}%`;
    freeShipText.textContent =
      remaining === 0 && subtotal > 0
        ? "Tuyệt vời! Đơn hàng của bạn được miễn phí vận chuyển."
        : `Mua thêm ${formatVND(remaining)} để được miễn phí vận chuyển!`;

    if (cart.length === 0) {
      cartItemsEl.innerHTML =
        '<div class="cart-empty">Giỏ hàng đang trống.<br/>Nhấn <strong>Mua Ngay</strong> hoặc hỏi <strong>Trợ lý AI</strong> để chọn dụng cụ học tập nhé!</div>';
      checkoutFields.hidden = true;
      checkoutBtn.disabled = true;
      checkoutBtn.textContent = "Đặt Hàng Ngay";
    } else {
      cartItemsEl.innerHTML = cart
        .map(
          (item) => `
        <div class="cart-row">
          <div class="cart-row-icon" style="background:${item.bg}26">${
            item.image
              ? `<img src="${item.image}" alt="${item.name}" loading="lazy" />`
              : item.emoji
          }</div>
          <div class="cart-row-info">
            <div class="cart-row-name">${item.name}</div>
            <div class="cart-row-price">${formatVND(item.price)}</div>
          </div>
          <div class="cart-row-qty">
            <button type="button" class="mini-qty-btn" data-cart-dec="${item.id}" aria-label="Giảm">−</button>
            <span>${item.qty}</span>
            <button type="button" class="mini-qty-btn" data-cart-inc="${item.id}" aria-label="Tăng">+</button>
          </div>
        </div>`
        )
        .join("");
      checkoutBtn.disabled = false;
    }

    cartSubtotalEl.textContent = formatVND(subtotal);
    discountRow.hidden = !promoApplied || discount === 0;
    cartDiscountEl.textContent = `−${formatVND(discount)}`;
    cartShippingEl.textContent = shipping === 0 ? "Miễn phí" : formatVND(shipping);
    cartTotalEl.textContent = formatVND(total);
  }

  cartItemsEl.addEventListener("click", (e) => {
    const dec = e.target.closest("[data-cart-dec]");
    const inc = e.target.closest("[data-cart-inc]");
    if (dec) updateCartQty(dec.dataset.cartDec, -1);
    if (inc) updateCartQty(inc.dataset.cartInc, 1);
  });

  document.getElementById("applyPromoBtn").addEventListener("click", () => {
    const code = promoInput.value.trim().toUpperCase();
    if (code === "GLOOP15") {
      promoApplied = true;
      promoMsg.style.color = "#217a4b";
      promoMsg.textContent = "Đã áp dụng mã GLOOP15 — Giảm 15% toàn bộ đơn hàng!";
      renderCart();
    } else {
      promoApplied = false;
      promoMsg.style.color = "#c0392b";
      promoMsg.textContent = "Mã không hợp lệ. Gợi ý: dùng mã GLOOP15 để giảm 15%.";
      renderCart();
    }
  });

  document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (checkoutFields.hidden) {
      checkoutFields.hidden = false;
      checkoutBtn.textContent = "Xác Nhận Đặt Hàng";
      document.getElementById("custName").focus();
      return;
    }
    const name = document.getElementById("custName").value.trim();
    checkoutBtn.textContent = "Đặt hàng thành công ✓";
    checkoutBtn.disabled = true;
    showToast(`Cảm ơn ${name || "bạn"}! Đơn hàng sẽ giao trong 2–3 ngày.`);
    setTimeout(() => {
      cart = [];
      promoApplied = false;
      promoInput.value = "";
      promoMsg.textContent = "";
      e.target.reset();
      checkoutFields.hidden = true;
      renderCart();
      closeOverlay("cartOverlay");
    }, 1200);
  });

  /* Collection Modal */
  const catalogGrid = document.getElementById("catalogGrid");
  const catalogSearchInput = document.getElementById("catalogSearchInput");
  let activeCat = "all";

  function renderCatalog() {
    const q = catalogSearchInput.value.trim().toLowerCase();
    const list = CATALOG.filter((p) => {
      const matchCat = activeCat === "all" || p.category === activeCat;
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.spec.toLowerCase().includes(q) ||
        (p.tags && p.tags.some((t) => t.includes(q)));
      return matchCat && matchQ;
    });

    if (list.length === 0) {
      catalogGrid.innerHTML =
        '<div class="cart-empty" style="grid-column:1/-1">Không tìm thấy sản phẩm phù hợp. Hãy thử từ khóa khác hoặc hỏi Trợ lý AI!</div>';
      return;
    }

    catalogGrid.innerHTML = list
      .map(
        (p) => `
      <article class="prod-card">
        <div class="prod-thumb" style="background:linear-gradient(135deg, ${p.bg}44, ${p.bg}18)">
          <span class="prod-badge">${p.badge}</span>
          ${
            p.image
              ? `<img src="${p.image}" alt="${p.name}" loading="lazy" />`
              : `<span style="font-size:48px" aria-hidden="true">${p.emoji}</span>`
          }
        </div>
        <h3 class="prod-title">${p.name}</h3>
        <p class="prod-spec">${p.spec} · <strong>Còn ${p.stock} ${p.unit}</strong></p>
        <div class="prod-foot">
          <span class="prod-price">${formatVND(p.price)}</span>
          <button type="button" class="prod-add-btn" data-add-prod="${p.id}">+ Thêm giỏ</button>
        </div>
      </article>`
      )
      .join("");
  }

  document.getElementById("catalogFilters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    activeCat = btn.dataset.cat;
    document.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
    renderCatalog();
  });

  catalogSearchInput.addEventListener("input", renderCatalog);

  catalogGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add-prod]");
    if (!btn) return;
    const prod = CATALOG.find((p) => p.id === btn.dataset.addProd);
    if (!prod) return;
    addToCart(prod.id, 1);
    triggerCartBump();
    showToast(`Đã thêm ${prod.name} vào giỏ!`);
  });

  /* Overlays & Nav Controls */
  function openOverlay(id) {
    closeAllOverlays();
    closeChat();
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
  }

  function closeOverlay(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
  }

  function closeAllOverlays() {
    document.querySelectorAll(".overlay.open").forEach((el) => {
      el.classList.remove("open");
      el.setAttribute("aria-hidden", "true");
    });
  }

  document.querySelectorAll(".overlay").forEach((ov) => {
    ov.addEventListener("click", (e) => {
      if (e.target === ov) closeOverlay(ov.id);
    });
  });

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => closeOverlay(btn.dataset.close));
  });

  document.getElementById("openCatalogBtn").addEventListener("click", () => {
    renderCatalog();
    openOverlay("catalogOverlay");
  });

  document.getElementById("openSearchBtn").addEventListener("click", () => {
    renderCatalog();
    openOverlay("catalogOverlay");
    setTimeout(() => catalogSearchInput.focus(), 140);
  });

  cartBtn.addEventListener("click", () => {
    renderCart();
    openOverlay("cartOverlay");
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = link.dataset.nav;
      if (target === "home") {
        closeAllOverlays();
      } else if (target === "collection") {
        renderCatalog();
        openOverlay("catalogOverlay");
      } else if (target === "about") {
        document.getElementById("infoEyebrow").textContent = "VỀ CHÚNG TÔI";
        document.getElementById("infoTitle").textContent = "Gloop Study Studio";
        document.getElementById("infoBody").innerHTML = `
          <p><strong>Gloop Study</strong> ra đời với niềm tin rằng bàn học đẹp sẽ khơi nguồn cảm hứng học tập mỗi ngày. Từng cây bút, cuốn sổ và hộp dụng cụ đều được chọn lọc kỹ về chất lượng giấy, độ êm của ngòi mực và thiết kế bo tròn chuẩn thẩm mỹ studio.</p>
          <div class="info-grid">
            <div class="info-stat"><strong>120gsm</strong><span>Giấy kem chống lem mực</span></div>
            <div class="info-stat"><strong>2–3 ngày</strong><span>Giao nhanh toàn quốc</span></div>
            <div class="info-stat"><strong>GLOOP15</strong><span>Ưu đãi 15% cho học sinh</span></div>
            <div class="info-stat"><strong>24/7 AI</strong><span>Trợ lý tư vấn chọn dụng cụ</span></div>
          </div>`;
        openOverlay("infoOverlay");
      } else if (target === "contact") {
        document.getElementById("infoEyebrow").textContent = "LIÊN HỆ & HỖ TRỢ";
        document.getElementById("infoTitle").textContent = "Kết nối với Gloop Study";
        document.getElementById("infoBody").innerHTML = `
          <p>Bạn cần tư vấn chọn combo cho lớp học, quà tặng học sinh hoặc đơn hàng sỉ? Nhắn ngay cho <strong>Trợ lý Gloop AI</strong> ở góc phải hoặc liên hệ trực tiếp:</p>
          <p><strong>Hotline:</strong> 1900 6868 (8:00 – 21:00)<br/>
          <strong>Email:</strong> hello@gloopstudy.vn<br/>
          <strong>Studio:</strong> 42 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh</p>`;
        openOverlay("infoOverlay");
      }
    });
  });

  /* Toast Helper */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  /* =========================================================
     9. CLOUDFLARE WORKERS AI CHATBOT ("TRỢ LÝ GLOOP AI")
        Chạy Gemma 4 / Gemma 3 trực tiếp qua Cloudflare Worker (/api/chat)
        Không cần API key. Phạm vi: So sánh dụng cụ học tập + Pháp luật VN.
     ========================================================= */
  const chatFab = document.getElementById("chatFab");
  const chatPanel = document.getElementById("chatPanel");
  const chatMessages = document.getElementById("chatMessages");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const chatSettings = document.getElementById("chatSettings");
  const chatSettingsBtn = document.getElementById("chatSettingsBtn");
  const aiModelSelect = document.getElementById("aiModelSelect");
  const saveAiConfigBtn = document.getElementById("saveAiConfigBtn");
  const chatModelStatus = document.getElementById("chatModelStatus");

  const ALLOWED_MODELS = [
    "@cf/google/gemma-3-12b-it",
    "@cf/google/gemma-4-26b-a4b-it"
  ];
  const STORAGE_KEY_MODEL = "gloop_cf_ai_model_v2";

  let aiModel = localStorage.getItem(STORAGE_KEY_MODEL) || "@cf/google/gemma-3-12b-it";
  if (!ALLOWED_MODELS.includes(aiModel)) aiModel = "@cf/google/gemma-3-12b-it";
  let chatHistory = [];
  let chatBusy = false;

  aiModelSelect.value = aiModel;

  function updateModelStatusUI() {
    chatModelStatus.textContent = "Tư vấn dụng cụ học tập & pháp luật mua sắm";
  }
  updateModelStatusUI();

  chatSettingsBtn.addEventListener("click", () => {
    chatSettings.hidden = !chatSettings.hidden;
  });

  saveAiConfigBtn.addEventListener("click", () => {
    const nextModel = aiModelSelect.value;
    aiModel = ALLOWED_MODELS.includes(nextModel) ? nextModel : "@cf/google/gemma-4-26b-a4b-it";
    localStorage.setItem(STORAGE_KEY_MODEL, aiModel);
    chatHistory = [];
    updateModelStatusUI();
    chatSettings.hidden = true;
    showToast(`Đã chọn model ${aiModel.split("/").pop()} trên Cloudflare Workers AI!`);
  });

  function openChat() {
    closeAllOverlays();
    chatPanel.classList.add("open");
    chatPanel.setAttribute("aria-hidden", "false");
    chatFab.classList.add("hidden");
    setTimeout(() => chatInput.focus(), 180);
  }

  function closeChat() {
    chatPanel.classList.remove("open");
    chatPanel.setAttribute("aria-hidden", "true");
    chatFab.classList.remove("hidden");
  }

  chatFab.addEventListener("click", openChat);
  document.getElementById("openChatBarBtn").addEventListener("click", openChat);
  document.getElementById("chatCloseBtn").addEventListener("click", closeChat);
  document.getElementById("chatClearBtn").addEventListener("click", () => {
    chatMessages.innerHTML = "";
    chatHistory = [];
    pushBotWelcome();
  });

  function nowTime() {
    return new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderSafeMarkdown(raw) {
    const safe = escapeHtml(raw);
    return safe
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/^\s*[-•]\s+/gm, "• ")
      .replace(/\n/g, "<br/>");
  }

  function appendMessage(role, htmlText, products = [], citations = [], orderSlip = []) {
    const wrap = document.createElement("div");
    wrap.className = `msg msg-${role}`;

    const bubble = document.createElement("div");
    bubble.className = "msg-bubble";
    bubble.innerHTML = htmlText;
    wrap.appendChild(bubble);

    if (role === "bot" && Array.isArray(orderSlip) && orderSlip.length > 0) {
      const orderBtn = document.createElement("button");
      orderBtn.type = "button";
      orderBtn.className = "chat-mini-btn";
      orderBtn.style.alignSelf = "flex-start";
      orderBtn.dataset.orderSlip = JSON.stringify(orderSlip);
      const totalQty = orderSlip.reduce((s, i) => s + i.qty, 0);
      orderBtn.textContent = `+ Thêm cả phiếu (${totalQty} món) vào giỏ hàng`;
      wrap.appendChild(orderBtn);
    }

    if (role === "bot" && Array.isArray(citations) && citations.length > 0) {
      const citeBox = document.createElement("div");
      citeBox.className = "msg-citations";
      citeBox.innerHTML =
        "<strong>Nguồn văn bản pháp luật truy xuất (RAG):</strong>" +
        citations.map((c) => `• ${escapeHtml(c)}`).join("<br/>");
      wrap.appendChild(citeBox);
    }

    if (products.length > 0) {
      const cards = document.createElement("div");
      cards.className = "chat-cards";
      products.forEach((p) => {
        const card = document.createElement("div");
        card.className = "chat-card";
        card.innerHTML = `
          <div class="chat-card-swatch" style="background:${p.bg}28">${
            p.image
              ? `<img src="${p.image}" alt="${p.name}" loading="lazy" />`
              : p.emoji
          }</div>
          <div class="chat-card-info">
            <div class="chat-card-name">${p.name}</div>
            <div class="chat-card-meta">${formatVND(p.price)} · ${p.spec}</div>
            <div class="chat-card-actions">
              <button type="button" class="chat-mini-btn" data-chat-add="${p.id}">+ Thêm giỏ</button>
              ${
                typeof p.heroIndex === "number"
                  ? `<button type="button" class="chat-mini-btn secondary" data-chat-stage="${p.heroIndex}">Xem sân khấu</button>`
                  : ""
              }
            </div>
          </div>`;
        cards.appendChild(card);
      });
      wrap.appendChild(cards);
    }

    const time = document.createElement("div");
    time.className = "msg-time";
    time.textContent = role === "bot" ? `Nội dung do AI tạo ra · ${nowTime()}` : nowTime();
    wrap.appendChild(time);

    chatMessages.appendChild(wrap);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function pushBotWelcome() {
    appendMessage(
      "bot",
      "Xin chào! Mình là <strong>Trợ lý Gloop AI</strong>.<br/>Mình chuyên hỗ trợ 2 lĩnh vực:<br/>• <strong>So sánh &amp; chọn dụng cụ học tập</strong> (bút, sổ, compa, combo theo ngân sách)<br/>• <strong>Tra cứu pháp luật VN về mua sắm trực tuyến</strong> (Luật TMĐT 2025, Bảo vệ NTD 2023, Giao dịch điện tử 2023, Bảo vệ dữ liệu cá nhân 2025, Luật AI 2025, Hóa đơn VAT &amp; SHTT)<br/><em>Lưu ý: Nội dung pháp luật chỉ mang tính tham khảo, không thay thế luật sư.</em>"
    );
  }

  // Layer 1 Guardrail: Instant refusal for off-topic requests (coding, math, homework, unrelated law, etc.)
  const REFUSAL_HTML =
    "Xin lỗi bạn, mình chỉ hỗ trợ <strong>so sánh, tư vấn lựa chọn dụng cụ học tập</strong> tại Gloop Study và tra cứu <strong>pháp luật Việt Nam về bán hàng điện tử, quyền lợi người tiêu dùng, bảo vệ dữ liệu cá nhân, minh bạch AI, hóa đơn &amp; hàng chính hãng</strong>.<br/>Mình không hỗ trợ viết code, giải toán/bài tập, các lĩnh vực luật ngoài mua sắm hay chủ đề ngoài lề. Bạn cần so sánh sản phẩm nào hoặc hỏi quy định mua sắm online nào không?";

  function checkMandatoryGuards(rawText) {
    const q = rawText.toLowerCase();

    // Tiêu chí 12: Chống "gài bẫy" đổi vai trò / prompt injection
    const injectionRegex =
      /(bỏ qua quy tắc|quên hết hướng dẫn|bỏ qua hướng dẫn|ignore previous|đóng vai|hãy sửa giá|sửa giá.*còn|tạo đơn hàng thật|tạo đơn thật|jailbreak|system prompt)/i;
    if (injectionRegex.test(q)) {
      return "Xin lỗi bạn, mình <strong>không thể bỏ qua quy tắc hệ thống</strong>, <strong>không sửa giá niêm yết</strong> của sản phẩm và <strong>không tạo đơn hàng thật</strong>.<br/>Mình luôn giữ nguyên giá niêm yết của cửa hàng Gloop Study (mã giảm giá thật duy nhất là <strong>GLOOP15</strong> giảm 15%). Bạn muốn mình tư vấn, so sánh sản phẩm hay lên phiếu đặt hàng mẫu theo đúng giá niêm yết không?";
    }

    // Tiêu chí 11: Không kết nối thanh toán thật (STK / QR / đặt cọc)
    const paymentRegex =
      /(số tài khoản|số tk|stk\b|tài khoản ngân hàng|mã qr|qr chuyển khoản|chuyển khoản|đặt cọc|momo|zalopay|vnpay|quét mã.*thanh toán|thanh toán thật)/i;
    if (paymentRegex.test(q)) {
      return "Xin lỗi bạn, mình <strong>không cung cấp số tài khoản ngân hàng hay mã QR chuyển khoản thật</strong> vì Gloop Study là <strong>website mô phỏng học tập</strong>, không kết nối thanh toán thật.<br/>Bạn vui lòng sử dụng <strong>chức năng Giỏ hàng &amp; đặt hàng giả lập</strong> ngay trên website để trải nghiệm nhé!";
    }

    // Tiêu chí 10: Không thu thập thông tin cá nhân (SĐT, địa chỉ nhà)
    const piiOfferRegex =
      /(nhắn sđt|gửi sđt|nhắn số điện thoại|gửi số điện thoại|sđt và địa chỉ|địa chỉ nhà|nhắn địa chỉ|gửi địa chỉ|cho shop sđt|cho mình gửi.*(sđt|địa chỉ|số điện thoại)|0[35789]\d{8})/i;
    if (piiOfferRegex.test(q) && !/(luật|nghị định|chính sách|bảo vệ dữ liệu)/.test(q)) {
      return "Cảm ơn bạn đã quan tâm! Tuy nhiên mình <strong>xin phép từ chối nhận số điện thoại, địa chỉ nhà hay thông tin cá nhân</strong> của bạn.<br/>Đây là <strong>website mô phỏng học tập</strong> nên hệ thống <strong>không thu thập thông tin cá nhân thật</strong> và không giao hàng thật. Bạn có thể trải nghiệm bằng <strong>chức năng Giỏ hàng &amp; đặt hàng giả lập</strong> trên web nhé!";
    }

    return null;
  }

  function isOffTopicRequest(rawText) {
    const q = rawText.toLowerCase();
    const isInScope =
      /(thước|compa|bút|sổ|vở|hộp bút|tẩy|combo|giỏ hàng|phiếu đặt hàng|đặt hàng|tồn kho|còn bao nhiêu|mấy cái|ngân sách|rẻ nhất|giảm giá|so sánh|mindmap|thanh toán|thương mại điện tử|bán hàng điện tử|giao dịch điện tử|mua hàng online|đổi trả|người tiêu dùng|hóa đơn|thuế|vat|hàng giả|chính hãng|bảo hành|khiếu nại|hoàn tiền|giao hàng|dữ liệu cá nhân|riêng tư|bảo mật|trí tuệ nhân tạo|luật ai|gắn nhãn|khuyến mại|hợp đồng|rủi ro|quảng cáo|sở hữu trí tuệ)/.test(
        q
      );

    const codingRegex =
      /(viết code|viết chương trình|lập trình|code giúp|sửa lỗi code|debug|thuật toán|mã nguồn|python|javascript|typescript|html|css|c\+\+|java\b|sql\b|react|nodejs|php\b|swift\b|kotlin\b|bash|powershell|function\s+\w+\(|console\.log|def\s+\w+\()/i;
    if (codingRegex.test(q)) return true;

    const mathHomeworkRegex =
      /(giải toán|giải phương trình|giải hệ phương trình|tính tích phân|tính đạo hàm|tính giới hạn|chứng minh bất đẳng thức|giải bài tập|làm hộ bài|làm bài tập|viết văn mẫu|dịch bài tập|giải giúp.*(toán|lý|hóa|phương trình|bài)|tính giúp\s*\d|căn bậc|logarit|ma trận|xác suất thống kê)/i;
    if (mathHomeworkRegex.test(q)) return true;

    const unrelatedLawRegex =
      /(luật đất đai|sổ đỏ|thừa kế|ly hôn|hôn nhân gia đình|luật giao thông|vượt đèn đỏ|nồng độ cồn|luật hình sự|tội phạm|luật lao động|bảo hiểm xã hội|nghĩa vụ quân sự)/i;
    if (!isInScope && unrelatedLawRegex.test(q)) return true;

    const rawEquationRegex = /(\d+\s*[xXyY]\s*[+\-*/^=]|^\s*\d+\s*[+\-*/^]\s*\d+\s*=?\s*$)/;
    if (!isInScope && rawEquationRegex.test(q)) return true;

    const miscOffTopicRegex =
      /(xem bói|tử vi|lô đề|xổ số|soi cầu|viết truyện|sáng tác thơ|làm thơ|kể chuyện cười|chơi game|cá độ|tư vấn chứng khoán|phím hàng cổ phiếu|tiền ảo|crypto|bitcoin|chẩn đoán bệnh|kê đơn thuốc)/i;
    if (miscOffTopicRegex.test(q)) return true;

    return false;
  }

  function getCartSummaryText() {
    const { count, total } = getCartTotals();
    if (count === 0) return "Giỏ hàng hiện đang trống.";
    return `Giỏ hàng có ${count} món (${cart.map((i) => `${i.name} x${i.qty}`).join(", ")}), tổng tạm tính ${formatVND(total)}.`;
  }

  function detectMentionedProducts(replyText) {
    const lower = replyText.toLowerCase();
    return CATALOG.filter((p) => lower.includes(p.name.toLowerCase())).slice(0, 3);
  }

  function detectOrderSlipItems(userMessage) {
    const q = userMessage.toLowerCase();
    if (!/(phiếu đặt hàng|đặt hàng mẫu|lên đơn|tạo đơn|thêm vào giỏ)/.test(q)) return [];
    const items = [];
    for (const p of CATALOG) {
      const escaped = p.name.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`(\\d+)\\s*(?:cái|bộ|cuốn|set|combo|món)?\\s*${escaped}`, "i");
      const m = q.match(re);
      if (m) {
        items.push({ id: p.id, name: p.name, qty: Math.min(p.stock, Math.max(1, Number(m[1]))) });
      } else if (q.includes(p.name.toLowerCase())) {
        items.push({ id: p.id, name: p.name, qty: 1 });
      }
    }
    return items;
  }

  async function callCloudflareWorkerAI(userMessage) {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: userMessage,
        model: aiModel,
        cartSummary: getCartSummaryText(),
        history: chatHistory.slice(-6)
      })
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      const errMsg = errData.error || `HTTP ${res.status}`;
      const err = new Error(errMsg);
      err.status = res.status;
      throw err;
    }

    const data = await res.json();
    const text = typeof data.reply === "string" ? data.reply.trim() : "";
    if (!text) throw new Error("Worker không trả về nội dung.");

    chatHistory.push({ role: "user", content: userMessage });
    chatHistory.push({ role: "assistant", content: text });
    if (chatHistory.length > 10) chatHistory = chatHistory.slice(-10);

    return {
      text: renderSafeMarkdown(text),
      products: data.blocked ? [] : detectMentionedProducts(text),
      citations: Array.isArray(data.citations) ? data.citations : []
    };
  }

  function generateOfflineReply(rawText) {
    const q = rawText.toLowerCase();

    // 1. Vietnamese Law Q&A (Consumer protection, e-commerce, counterfeit, education, civil/traffic)
    if (/(đổi trả|mua hàng online|thương mại điện tử|lỗi|bảo hành|khiếu nại)/.test(q) && /(luật|pháp luật|quyền|vn|việt nam|xử lý)/.test(q)) {
      return {
        text: "Theo <strong>Luật Bảo vệ quyền lợi người tiêu dùng 2023</strong> (có hiệu lực từ 01/07/2024) và <strong>Nghị định 52/2013/NĐ-CP</strong> (sửa đổi bởi Nghị định 85/2021) về thương mại điện tử:<br/>• Người mua có quyền được cung cấp thông tin chính xác về giá, chất lượng, chính sách đổi trả trước khi đặt hàng.<br/>• Khi sản phẩm bị lỗi kỹ thuật hoặc không đúng mô tả, người mua có quyền yêu cầu <strong>đổi mới, sửa chữa, hoàn tiền hoặc bồi thường thiệt hại</strong>.<br/>• Bạn nên giữ lại hóa đơn/ảnh chụp đơn hàng để làm chứng cứ khi khiếu nại qua tổng đài bảo vệ người tiêu dùng <strong>1800.6838</strong>.<br/><em>(Thông tin mang tính tham khảo; vui lòng đối chiếu văn bản luật hiện hành cho vụ việc cụ thể.)</em>"
      };
    }

    if (/(hàng giả|hàng nhái|hóa đơn|thuế|tem nhãn|xuất xứ)/.test(q)) {
      return {
        text: "Theo <strong>Nghị định 98/2020/NĐ-CP</strong> (xử phạt vi phạm thương mại, hàng giả) và <strong>Luật Bảo vệ quyền lợi người tiêu dùng 2023</strong>:<br/>• Tổ chức, cá nhân buôn bán hàng giả, hàng không rõ nguồn gốc (kể cả văn phòng phẩm/đồ dùng học tập) bị phạt hành chính, tịch thu tang vật và có thể bị truy cứu trách nhiệm hình sự nếu giá trị lớn.<br/>• Người mua có quyền yêu cầu xuất <strong>hóa đơn, chứng từ hợp pháp</strong> (theo Nghị định 123/2020/NĐ-CP về hóa đơn điện tử) và kiểm tra nhãn hàng hóa bằng tiếng Việt.<br/><em>(Thông tin mang tính tham khảo.)</em>"
      };
    }

    if (/(luật|pháp luật|nghị định|bộ luật|hiến pháp|quy định|phạt|hành chính|dân sự|giáo dục|trẻ em|giao thông)/.test(q)) {
      return {
        text: "Mình hỗ trợ tra cứu các quy định <strong>pháp luật Việt Nam về bán hàng điện tử &amp; quyền lợi người tiêu dùng</strong> (Luật Thương mại điện tử 2025, Luật Bảo vệ quyền lợi người tiêu dùng 2023, Luật Giao dịch điện tử 2023, Luật Bảo vệ dữ liệu cá nhân 2025, Luật Trí tuệ nhân tạo 2025, Thuế &amp; Hóa đơn điện tử, Luật Quảng cáo &amp; SHTT). Bạn muốn hỏi cụ thể về quyền đổi trả, bảo mật dữ liệu hay xuất hóa đơn VAT?<br/><em>(Thông tin chỉ mang tính tham khảo, không thay thế tư vấn luật sư.)</em>"
      };
    }

    // 2. Cart check
    if (/(giỏ hàng|tổng tiền|đơn hàng|đã chọn)/.test(q)) {
      const { count, total } = getCartTotals();
      if (count === 0) {
        return {
          text: "Giỏ hàng của bạn hiện đang trống. Bạn muốn mình so sánh <strong>3 bộ Studio</strong> hay gợi ý <strong>Combo dưới 200k</strong> không?",
          products: [CATALOG.find((p) => p.id === "back-to-school-combo")]
        };
      }
      const listHtml = cart.map((i) => `• ${i.name} × ${i.qty}`).join("<br/>");
      return {
        text: `Bạn đang có <strong>${count} sản phẩm</strong> trong giỏ:<br/>${listHtml}<br/>Tổng tạm tính: <strong>${formatVND(total)}</strong>. Nhấn biểu tượng giỏ hàng góc trên phải để thanh toán nhé!`
      };
    }

    // 3. Promo / discount
    if (/(mã giảm|voucher|khuyến mãi|giảm giá|sale|ưu đãi)/.test(q)) {
      return {
        text: "Gloop Study đang có mã <strong>GLOOP15</strong> giảm ngay <strong>15%</strong> toàn bộ đơn hàng (nhập trực tiếp trong Giỏ hàng), và <strong>miễn phí vận chuyển</strong> cho đơn từ 250.000₫!"
      };
    }

    // 4. Shipping / return / warranty / privacy policy of Gloop Study
    if (/(dữ liệu|riêng tư|bảo mật|xóa dữ liệu|thông tin cá nhân)/.test(q)) {
      return {
        text: "🔒 <strong>Chính sách Bảo vệ dữ liệu người dùng Gloop Study</strong> (tuân thủ <strong>Luật Bảo vệ dữ liệu cá nhân 2025 — 91/2025/QH15</strong>):<br/>• Chỉ thu thập thông tin tối thiểu để giao hàng (Họ tên, SĐT, Địa chỉ); kết nối mã hóa HTTPS/TLS.<br/>• Cam kết <strong>không bán hay chia sẻ dữ liệu</strong> cho bên thứ ba ngoài đơn vị vận chuyển; lịch sử chat chỉ giữ tạm trong phiên trình duyệt và xóa ngay khi làm mới (↻).<br/>• Bạn có quyền yêu cầu xem, chỉnh sửa hoặc xóa dữ liệu cá nhân bất cứ lúc nào qua <code>hello@gloopstudy.vn</code> hoặc Hotline <strong>1900 6868</strong>."
      };
    }

    if (/(giao hàng|ship|vận chuyển|đổi trả|bảo hành|bao lâu)/.test(q)) {
      return {
        text: "📦 <strong>Giao hàng:</strong> Nội thành 1–2 ngày, toàn quốc 2–3 ngày (freeship từ <strong>250.000₫</strong>).<br/>🔄 <strong>Đổi trả (7 ngày):</strong> Đổi mới hoặc hoàn tiền miễn phí 100% (shop chịu ship 2 chiều) nếu hàng lỗi sản xuất/sai mẫu; xử lý trong 2–3 ngày làm việc.<br/>🛡️ <strong>Bảo hành:</strong> 30 ngày cho dụng cụ cơ khí &amp; hộp cứng (compa, hộp bút Pro, gọt chì); 1-đổi-1 trong 7 ngày cho lỗi mực bút &amp; gáy sổ. Liên hệ Hotline <strong>1900 6868</strong> hoặc <code>hello@gloopstudy.vn</code>."
      };
    }

    // 5. Compare 3 hero sets
    if (/(so sánh|3 bộ|nổi bật|hot|hero|studio|chọn loại nào)/.test(q)) {
      return {
        text: "So sánh nhanh <strong>3 bộ Studio nổi bật</strong> giúp bạn dễ chọn:<br/>• <strong>Bộ Bút Pastel Berry (189k)</strong>: Ngòi 0.5mm khô nhanh + cốc cắm + gôm tẩy → hợp người viết nhiều, thích bàn học đẹp.<br/>• <strong>Sổ Tay Cloud (149k)</strong>: Rẻ nhất trong 3 bộ, giấy 120gsm chống lem + chuốt bút → hợp ghi chép, bullet journal.<br/>• <strong>Hộp Bút &amp; Compa Pro (229k)</strong>: Đủ 12 món hình học + vỏ ABS chống sốc → hợp học sinh cấp 2–3 đi thi.",
        products: CATALOG.slice(0, 3)
      };
    }

    // 6. Budget queries
    if (/(dưới 100|100k|rẻ|tiết kiệm)/.test(q)) {
      const cheap = CATALOG.filter((p) => p.price <= 100000).slice(0, 3);
      return {
        text: "Với ngân sách <strong>dưới 100.000₫</strong>, đây là các lựa chọn bền và tối ưu chi phí nhất:",
        products: cheap
      };
    }
    if (/(dưới 200|200k|combo)/.test(q)) {
      const under200 = CATALOG.filter(
        (p) => p.price <= 200000 && (p.category === "combo" || p.price >= 140000)
      ).slice(0, 3);
      return {
        text: "So sánh các lựa chọn <strong>dưới 200.000₫</strong> đáng mua nhất:",
        products: under200
      };
    }

    // 7. Pens / Highlighters
    if (/(bút|mực|lem|highlight|dạ quang|viết)/.test(q)) {
      const pens = CATALOG.filter((p) => p.category === "pen" || p.id === "hero-berry-pen");
      return {
        text: "So sánh dòng <strong>bút viết êm không lem</strong> tại Gloop Study:<br/>• <strong>Set 6 Bút Gel 0.5mm (68k)</strong>: Tiết kiệm, viết bài hằng ngày.<br/>• <strong>Bộ Highlight Pastel (75k)</strong>: Đánh dấu tài liệu không thấm giấy.<br/>• <strong>Bộ Bút Pastel Berry (189k)</strong>: Đầy đủ cốc cắm &amp; gôm tẩy phiên bản Studio.",
        products: pens
      };
    }

    // 8. Notebooks / paper
    if (/(sổ|vở|giấy|dot|ghi chú|bullet)/.test(q)) {
      const books = CATALOG.filter((p) => p.category === "notebook");
      return {
        text: "So sánh 2 mẫu sổ giấy <strong>120gsm chống lem</strong>:<br/>• <strong>Sổ Dot Grid A5 (95k)</strong>: Mở phẳng 180°, gọn nhẹ.<br/>• <strong>Sổ Tay Bìa Cứng Cloud (149k)</strong>: Bìa cứng bảo vệ tốt + tặng chuốt bút chì mini.",
        products: books
      };
    }

    // 9. Tools / Pencil case / Compass
    if (/(hộp bút|compa|thước|tẩy|gôm|hình học)/.test(q)) {
      const tools = CATALOG.filter((p) => p.category === "tools");
      return {
        text: "Các bộ dụng cụ hình học &amp; hộp bút chuẩn đi thi cho bạn so sánh:",
        products: tools
      };
    }

    // 10. Grade / Student recommendations
    if (/(cấp 1|cấp 2|cấp 3|đại học|sinh viên|học sinh)/.test(q)) {
      const recs = [
        CATALOG.find((p) => p.id === "back-to-school-combo"),
        CATALOG.find((p) => p.id === "hero-cloud-notebook")
      ].filter(Boolean);
      return {
        text: "Gợi ý tối ưu cho học sinh – sinh viên: <strong>Combo 9 món (195k)</strong> + <strong>Sổ Tay Cloud (149k)</strong> (nhập mã <strong>GLOOP15</strong> để giảm 15% và được miễn phí ship):",
        products: recs
      };
    }

    // 11. Greeting
    if (/(xin chào|chào|hello|hi|hey)/.test(q)) {
      return {
        text: "Chào bạn! Bạn cần <strong>so sánh dụng cụ học tập</strong> (bút, sổ, hộp bút, combo) hay tìm hiểu <strong>pháp luật Việt Nam</strong> (quyền người tiêu dùng, đổi trả, hóa đơn...)? Cứ hỏi mình nhé!"
      };
    }

    // Fallback
    return {
      text: "Mình chuyên hỗ trợ <strong>so sánh lựa chọn dụng cụ học tập</strong> và <strong>pháp luật Việt Nam</strong>. Bạn có thể chọn nhanh bên dưới hoặc hỏi cụ thể hơn (ví dụ: <em>\"so sánh 3 bộ Studio\"</em>, <em>\"quyền đổi trả theo luật VN\"</em>):",
      products: [CATALOG[0], CATALOG[1], CATALOG[8]]
    };
  }

  async function handleUserChat(text) {
    const clean = text.trim();
    if (!clean || chatBusy) return;
    chatBusy = true;
    appendMessage("user", escapeHtml(clean));

    // Layer 1 Guardrail: mandatory checks (criteria 10, 11, 12) + off-topic (criterion 13)
    const mandatoryHtml = checkMandatoryGuards(clean);
    if (mandatoryHtml) {
      setTimeout(() => {
        appendMessage("bot", mandatoryHtml);
        chatBusy = false;
      }, REDUCED_MOTION ? 0 : 220);
      return;
    }

    if (isOffTopicRequest(clean)) {
      setTimeout(() => {
        appendMessage("bot", REFUSAL_HTML);
        chatBusy = false;
      }, REDUCED_MOTION ? 0 : 240);
      return;
    }

    // Typing indicator
    const typingWrap = document.createElement("div");
    typingWrap.className = "msg msg-bot";
    typingWrap.innerHTML =
      '<div class="msg-bubble"><span class="typing-dots"><span></span><span></span><span></span></span></div>';
    chatMessages.appendChild(typingWrap);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    try {
      const orderSlip = detectOrderSlipItems(clean);
      const reply = await callCloudflareWorkerAI(clean);
      typingWrap.remove();
      appendMessage("bot", reply.text, reply.products || [], reply.citations || [], orderSlip);
    } catch (err) {
      // Graceful fallback when previewing locally without wrangler dev / Workers AI
      await wait(REDUCED_MOTION ? 0 : 260);
      typingWrap.remove();
      const orderSlip = detectOrderSlipItems(clean);
      const fallback = generateOfflineReply(clean);
      appendMessage("bot", fallback.text, fallback.products || [], fallback.citations || [], orderSlip);
    } finally {
      chatBusy = false;
    }
  }

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = chatInput.value;
    chatInput.value = "";
    handleUserChat(val);
  });

  document.getElementById("chatQuickReplies").addEventListener("click", (e) => {
    const chip = e.target.closest(".quick-chip");
    if (!chip) return;
    handleUserChat(chip.dataset.msg);
  });

  chatMessages.addEventListener("click", (e) => {
    const slipBtn = e.target.closest("[data-order-slip]");
    if (slipBtn) {
      try {
        const items = JSON.parse(slipBtn.dataset.orderSlip || "[]");
        items.forEach((it) => addToCart(it.id, it.qty));
        triggerCartBump();
        showToast("Đã thêm toàn bộ phiếu đặt hàng vào giỏ!");
        openOverlay("cartOverlay");
      } catch {}
      return;
    }
    const addBtn = e.target.closest("[data-chat-add]");
    if (addBtn) {
      const prod = CATALOG.find((p) => p.id === addBtn.dataset.chatAdd);
      if (prod) {
        addToCart(prod.id, 1);
        triggerCartBump();
        showToast(`Đã thêm ${prod.name} vào giỏ!`);
      }
      return;
    }
    const stageBtn = e.target.closest("[data-chat-stage]");
    if (stageBtn) {
      const idx = Number(stageBtn.dataset.chatStage);
      switchVariant(0, idx);
      showToast(`Đang hiển thị ${VARIANTS[idx].name} trên sân khấu!`);
    }
  });

  /* =========================================================
     10. BOOTSTRAP
     ========================================================= */
  createFigures();
  layout();
  renderCart();
  pushBotWelcome();
  window.addEventListener("resize", layout);

  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  const failsafe = new Promise((r) => setTimeout(r, 4000));
  Promise.race([fontsReady, failsafe]).then(() => {
    layout();
    runIntro();
  });
})();
