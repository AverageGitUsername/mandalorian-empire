/**
 * High-detail tactical wireframe / blueprint schematic traced from src/assets/char.jpg
 * (Veksis Kyr'an · Beskar'gam + 773 Firepuncher, viewBox 0 0 400 500).
 * Palette: Variant A ("Выскобленный бескар и кость") — bone/ash technical line-art
 * with surgical optical cyan ONLY on optics & right-vambrace mini-dataplate.
 */
export default function BeskarWireframeSvg({ selectedId }) {
  const z = id => `armor-zone${selectedId === id ? ' is-active' : ''}`;

  return (
    <g className="beskar-wireframe" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <pattern id="wfGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(236, 233, 223, 0.036)" strokeWidth="0.7" />
        </pattern>
        <filter id="wfCyanGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="wfScanFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(236, 233, 223, 0)" />
          <stop offset="50%" stopColor="rgba(236, 233, 223, 0.045)" />
          <stop offset="100%" stopColor="rgba(236, 233, 223, 0)" />
        </linearGradient>
      </defs>

      {/* ── BACKGROUND BLUEPRINT GRID & AUSPEX CONCENTRIC RINGS ── */}
      <rect x="0" y="0" width="400" height="500" fill="url(#wfGrid)" />
      <rect x="0" y="170" width="400" height="120" fill="url(#wfScanFade)" />
      <line x1="196" y1="12" x2="196" y2="490" stroke="rgba(236, 233, 223, 0.09)" strokeWidth="0.8" />
      <line x1="18" y1="224" x2="382" y2="224" stroke="rgba(236, 233, 223, 0.08)" strokeWidth="0.8" />

      <circle cx="196" cy="224" r="76" fill="none" stroke="rgba(196, 192, 181, 0.1)" strokeWidth="0.75" strokeDasharray="3 5" />
      <circle cx="196" cy="224" r="118" fill="none" stroke="rgba(236, 233, 223, 0.12)" strokeWidth="0.8" strokeDasharray="8 6" />
      <circle cx="196" cy="224" r="158" fill="none" stroke="rgba(196, 192, 181, 0.11)" strokeWidth="0.8" strokeDasharray="2 7" />
      <circle cx="196" cy="224" r="186" fill="none" stroke="rgba(236, 233, 223, 0.06)" strokeWidth="0.7" />
      {/* Subtle ground calibration shadow */}
      <ellipse cx="196" cy="484" rx="92" ry="7" fill="none" stroke="rgba(236, 233, 223, 0.14)" strokeWidth="0.8" strokeDasharray="4 4" />

      {/* ── 06. REPULSOR PACK (DORSAL HOUSINGS PEEKING BEHIND SHOULDERS) ── */}
      <g className={z('repulsorpack')}>
        {/* Left-viewer dorsal pod */}
        <path
          d="M140,104 L138,86 L144,77 L166,76 L172,84 L172,102 Z"
          fill="#11100f"
          stroke="#b8b3a8"
          strokeWidth="1.2"
        />
        <path d="M145,82 L164,82 L166,95 L144,95 Z" fill="#0b0b0a" stroke="#7d7970" strokeWidth="0.85" />
        <line x1="147" y1="86" x2="162" y2="86" stroke="#8e8a80" strokeWidth="0.8" />
        <line x1="147" y1="90" x2="162" y2="90" stroke="#8e8a80" strokeWidth="0.8" />
        <rect x="148" y="73" width="11" height="4" fill="#181714" stroke="#b8b3a8" strokeWidth="0.85" />
        <circle cx="155" cy="88" r="2.2" fill="none" stroke="#4ec5e6" strokeWidth="0.85" opacity="0.75" />

        {/* Right-viewer dorsal pod peeking above cape */}
        <path
          d="M220,98 L222,82 L229,77 L244,81 L248,93 L244,104 Z"
          fill="#11100f"
          stroke="#999489"
          strokeWidth="1.15"
        />
        <line x1="227" y1="85" x2="241" y2="87" stroke="#6e6a60" strokeWidth="0.85" />
        <line x1="227" y1="90" x2="241" y2="92" stroke="#6e6a60" strokeWidth="0.85" />
        <rect x="230" y="74" width="9" height="4" fill="#181714" stroke="#999489" strokeWidth="0.8" />
      </g>

      {/* ── 03. ASYMMETRIC TATTERED SNAKE-SCALE HALF-CAPE (BACK LAYER) ── */}
      <g className={z('half-cape')}>
        {/* Main tattered flowing cloth behind left arm & hip */}
        <path
          d="M214,96 C230,96 254,102 266,118 C275,142 280,192 288,244 L283,262 L292,292 L281,286 L285,318 L274,306 L278,348 L266,368 L259,346 L252,358 L248,332 L240,342 L236,312 L222,324 L216,294 L214,240 Z"
          fill="#0f0e0d"
          stroke="#b8b3a8"
          strokeWidth="1.25"
        />
        {/* Inner cape drape fold lines */}
        <path d="M254,132 C264,175 270,224 274,284" fill="none" stroke="#5e5b53" strokeWidth="0.85" />
        <path d="M242,148 C252,196 256,256 262,332" fill="none" stroke="#5e5b53" strokeWidth="0.8" />
        <path d="M268,144 C274,186 278,230 282,276" fill="none" stroke="#48453e" strokeWidth="0.75" />
        {/* Torn jagged lower highlight edges */}
        <path
          d="M285,318 L274,306 L278,348 L266,368 L259,346 L252,358 L248,332"
          fill="none"
          stroke="#ece9df"
          strokeWidth="0.95"
          opacity="0.7"
        />
        {/* Upper shoulder drape across collar */}
        <path
          d="M196,98 C216,96 244,100 264,116 C272,126 274,148 272,168 C256,154 242,144 226,134 C216,122 204,112 196,104 Z"
          fill="#151412"
          stroke="#d4d0c5"
          strokeWidth="1.2"
        />
        {/* Iconic faded white snake-scale diamond lattice on upper cape shoulder */}
        <g stroke="#ece9df" strokeWidth="0.75" fill="none" opacity="0.82">
          <path d="M226,105 L234,109 L226,113 L218,109 Z" />
          <path d="M238,107 L246,111 L238,115 L230,111 Z" />
          <path d="M250,111 L258,116 L250,120 L242,115 Z" />
          <path d="M234,115 L242,120 L234,124 L226,119 Z" />
          <path d="M246,118 L254,123 L246,127 L238,122 Z" />
          <path d="M258,122 L265,128 L257,132 L250,127 Z" />
          <path d="M242,126 L250,131 L242,135 L234,130 Z" />
          <path d="M254,130 L262,136 L254,140 L246,134 Z" />
          <path d="M262,138 L269,144 L261,148 L254,142 Z" />
        </g>
      </g>

      {/* ── LEGS: FLIGHTSUIT TROUSERS, THIGH PLATES, KNEES, GREAVES & BOOTS ── */}
      <g className="armor-static-legs">
        {/* Flightsuit hips & thighs base */}
        <path
          d="M150,236 L242,236 L252,334 L216,338 L196,282 L176,338 L140,334 Z"
          fill="#100f0e"
          stroke="#7d7970"
          strokeWidth="1.1"
        />
        {/* Trouser crease lines */}
        <path d="M180,256 L196,268 L212,256" fill="none" stroke="#48453e" strokeWidth="0.8" />
        <path d="M178,286 L186,312 M214,286 L206,312" fill="none" stroke="#48453e" strokeWidth="0.75" />

        {/* Viewer-Left (Character Right) Drop-Leg Holster + WESTAR-35 Grip */}
        <path d="M133,254 L145,254 L144,312 L132,308 Z" fill="#12110f" stroke="#999489" strokeWidth="1.05" />
        <path d="M134,254 L138,244 L144,246 L142,254" fill="#5e3824" stroke="#c4c0b5" strokeWidth="0.9" />
        <line x1="145" y1="268" x2="152" y2="268" stroke="#7d7970" strokeWidth="1" />
        <line x1="144" y1="296" x2="151" y2="296" stroke="#7d7970" strokeWidth="1" />
        {/* Diagonal hip strap */}
        <path d="M158,236 L140,262" fill="none" stroke="#8e8a80" strokeWidth="1.6" />

        {/* Viewer-Right (Character Left) Drop-Leg Holster + Slugthrower */}
        <path d="M245,252 L256,252 L254,306 L243,308 Z" fill="#12110f" stroke="#8e8a80" strokeWidth="1" />
        <path d="M246,252 L249,243 L254,245 L252,252" fill="#4a2b1a" stroke="#999489" strokeWidth="0.85" />
        <path d="M234,236 L248,260" fill="none" stroke="#8e8a80" strokeWidth="1.5" />

        {/* Viewer-Left Beskar Thigh Plate */}
        <path
          d="M153,262 L176,260 L182,272 L174,328 L151,324 L147,276 Z"
          fill="#161513"
          stroke="#d4d0c5"
          strokeWidth="1.25"
        />
        <path d="M156,268 L173,267 L170,320 L154,318 Z" fill="none" stroke="#625f58" strokeWidth="0.8" />
        <line x1="164" y1="266" x2="162" y2="320" stroke="#8e8a80" strokeWidth="0.75" />
        {/* Thigh retention strap */}
        <path d="M145,308 L178,314" fill="none" stroke="#999489" strokeWidth="1.8" />

        {/* Viewer-Right Beskar Thigh Plate */}
        <path
          d="M214,260 L238,262 L244,276 L240,324 L217,328 L209,272 Z"
          fill="#161513"
          stroke="#d4d0c5"
          strokeWidth="1.25"
        />
        <path d="M218,267 L235,268 L237,318 L220,320 Z" fill="none" stroke="#625f58" strokeWidth="0.8" />
        <line x1="227" y1="266" x2="229" y2="320" stroke="#8e8a80" strokeWidth="0.75" />
        <path d="M214,314 L246,308" fill="none" stroke="#999489" strokeWidth="1.8" />

        {/* Calves under-suit */}
        <path d="M142,366 L168,366 L164,454 L136,454 Z" fill="#0d0d0c" stroke="#5e5b53" strokeWidth="0.9" />
        <path d="M222,366 L248,366 L256,454 L228,454 Z" fill="#0d0d0c" stroke="#5e5b53" strokeWidth="0.9" />

        {/* Viewer-Left Articulated Knee Guard */}
        <path
          d="M141,340 L170,340 L174,354 L168,368 L144,368 L138,354 Z"
          fill="#191815"
          stroke="#ece9df"
          strokeWidth="1.25"
        />
        <path d="M145,346 L166,346 L164,362 L147,362 Z" fill="none" stroke="#6e6a60" strokeWidth="0.8" />
        <rect x="135" y="348" width="4" height="8" fill="#1e1d1a" stroke="#b8b3a8" strokeWidth="0.8" />

        {/* Viewer-Right Articulated Knee Guard */}
        <path
          d="M220,340 L249,340 L253,354 L247,368 L223,368 L217,354 Z"
          fill="#191815"
          stroke="#ece9df"
          strokeWidth="1.25"
        />
        <path d="M225,346 L246,346 L244,362 L227,362 Z" fill="none" stroke="#6e6a60" strokeWidth="0.8" />
        <rect x="252" y="348" width="4" height="8" fill="#1e1d1a" stroke="#b8b3a8" strokeWidth="0.8" />

        {/* Viewer-Left Shin Greave */}
        <path
          d="M141,374 L168,374 L170,398 L160,448 L138,448 L136,398 Z"
          fill="#161513"
          stroke="#d4d0c5"
          strokeWidth="1.25"
        />
        <line x1="152" y1="376" x2="149" y2="446" stroke="#8e8a80" strokeWidth="0.85" />
        <path d="M141,384 L166,384" fill="none" stroke="#5e5b53" strokeWidth="0.8" />

        {/* Viewer-Right Shin Greave */}
        <path
          d="M222,374 L249,374 L255,398 L254,448 L232,448 L222,398 Z"
          fill="#161513"
          stroke="#d4d0c5"
          strokeWidth="1.25"
        />
        <line x1="238" y1="376" x2="243" y2="446" stroke="#8e8a80" strokeWidth="0.85" />
        <path d="M224,384 L249,384" fill="none" stroke="#5e5b53" strokeWidth="0.8" />

        {/* Viewer-Left Boot & Instep Armor */}
        <path
          d="M138,448 L160,448 L162,466 L158,484 L128,484 L128,472 L136,462 Z"
          fill="#131210"
          stroke="#b8b3a8"
          strokeWidth="1.25"
        />
        <path d="M135,454 L158,454 L157,469 L132,469 Z" fill="#1a1916" stroke="#ece9df" strokeWidth="0.95" />
        <line x1="129" y1="479" x2="157" y2="479" stroke="#625f58" strokeWidth="1" />

        {/* Viewer-Right Boot & Instep Armor (angled slightly outward) */}
        <path
          d="M232,448 L254,448 L266,468 L268,480 L234,480 L228,468 Z"
          fill="#131210"
          stroke="#b8b3a8"
          strokeWidth="1.25"
        />
        <path d="M233,454 L255,454 L263,467 L235,467 Z" fill="#1a1916" stroke="#ece9df" strokeWidth="0.95" />
        <line x1="231" y1="475" x2="266" y2="475" stroke="#625f58" strokeWidth="1" />
      </g>

      {/* ── TORSO: BESKAR CHEST PLATES, KAR'TA BESKAR DIAMOND, ABDOMEN & UTILITY BELT ── */}
      <g className="armor-static-torso">
        {/* Flightsuit torso backing */}
        <path d="M148,104 L242,104 L238,224 L154,224 Z" fill="#100f0e" stroke="#5e5b53" strokeWidth="0.95" />

        {/* Collar armor yoke */}
        <path
          d="M158,102 L176,94 L216,94 L232,102 L226,112 L164,112 Z"
          fill="#181714"
          stroke="#d4d0c5"
          strokeWidth="1.2"
        />

        {/* Viewer-Left Pectoral Plate */}
        <path
          d="M154,114 L190,114 L190,130 L185,136 L190,144 L190,162 L158,158 L152,136 Z"
          fill="#1a1916"
          stroke="#d4d0c5"
          strokeWidth="1.25"
        />
        <path d="M159,119 L185,119 L184,155 L162,152 Z" fill="none" stroke="#5e5b53" strokeWidth="0.75" />

        {/* Viewer-Right Pectoral Plate */}
        <path
          d="M202,114 L236,114 L238,136 L232,158 L202,162 L202,144 L207,136 L202,130 Z"
          fill="#1a1916"
          stroke="#d4d0c5"
          strokeWidth="1.25"
        />
        <path d="M207,119 L231,119 L229,152 L208,155 Z" fill="none" stroke="#5e5b53" strokeWidth="0.75" />
        {/* Small chest status bar on viewer-right pec */}
        <rect x="210" y="125" width="13" height="4" fill="#100f0e" stroke="#ece9df" strokeWidth="0.8" />
        <line x1="212" y1="127" x2="218" y2="127" stroke="#d44d42" strokeWidth="1.1" />

        {/* Iconic Central Hexagonal Kar'ta Beskar Chest Diamond */}
        <polygon
          points="196,125 204,132 204,144 196,151 188,144 188,132"
          fill="#131210"
          stroke="#ece9df"
          strokeWidth="1.3"
        />
        <rect x="194.5" y="133" width="3" height="10" fill="none" stroke="#c4c0b5" strokeWidth="0.8" />

        {/* Segmented Abdominal Plate */}
        <path
          d="M161,164 L231,164 L228,198 L164,198 Z"
          fill="#161513"
          stroke="#b8b3a8"
          strokeWidth="1.15"
        />
        <line x1="163" y1="178" x2="229" y2="178" stroke="#5e5b53" strokeWidth="0.8" />

        {/* Tactical Utility Belt, Pouches & Buckle */}
        <rect x="144" y="212" width="104" height="22" fill="#131210" stroke="#b8b3a8" strokeWidth="1.2" />
        {/* Center metallic belt buckle */}
        <rect x="184" y="214" width="24" height="18" fill="#1e1d1a" stroke="#ece9df" strokeWidth="1.2" />
        <line x1="191" y1="216" x2="191" y2="230" stroke="#7d7970" strokeWidth="0.85" />
        <line x1="201" y1="216" x2="201" y2="230" stroke="#7d7970" strokeWidth="0.85" />
        {/* Left ammo pouches & charge canisters */}
        <rect x="146" y="213" width="11" height="21" fill="#181714" stroke="#999489" strokeWidth="1" />
        <rect x="159" y="213" width="11" height="21" fill="#181714" stroke="#999489" strokeWidth="1" />
        <rect x="172" y="215" width="4" height="17" fill="#1e1d1a" stroke="#c4c0b5" strokeWidth="0.85" />
        <rect x="178" y="215" width="4" height="17" fill="#1e1d1a" stroke="#c4c0b5" strokeWidth="0.85" />
        {/* Right belt pouches */}
        <rect x="212" y="214" width="12" height="19" fill="#181714" stroke="#999489" strokeWidth="0.95" />
        <rect x="227" y="214" width="12" height="19" fill="#181714" stroke="#999489" strokeWidth="0.95" />
      </g>

      {/* ── 02. RIGHT PAULDRON (VIEWER LEFT) + BLACK MAMBA SIGIL ── */}
      <g className={z('pauldron-right')}>
        {/* Folded dark sleeve beneath pauldron */}
        <path
          d="M114,142 L148,142 L146,178 L112,174 Z"
          fill="#100f0e"
          stroke="#7d7970"
          strokeWidth="1.1"
        />
        <line x1="114" y1="154" x2="144" y2="158" stroke="#48453e" strokeWidth="0.8" />
        <line x1="113" y1="164" x2="143" y2="167" stroke="#48453e" strokeWidth="0.8" />

        {/* Contoured Beskar Pauldron Plate */}
        <path
          d="M112,138 C113,114 126,102 150,101 L156,118 L148,144 L118,146 Z"
          fill="#1a1916"
          stroke="#ece9df"
          strokeWidth="1.35"
        />
        <path d="M118,136 C120,118 130,108 148,107" fill="none" stroke="#625f58" strokeWidth="0.8" />

        {/* Stylized Mini Black Mamba Snake-Head Stencil on Pauldron */}
        <g stroke="#ece9df" strokeWidth="0.95" fill="none">
          <path d="M120,126 C122,116 134,112 144,116 L138,121 L142,126 L131,124 L126,133 L121,130 Z" />
          <path d="M137,118 L139,124 M133,119 L134,123" strokeWidth="0.85" />
          <circle cx="131" cy="116.5" r="1" fill="#ece9df" stroke="none" />
        </g>
      </g>

      {/* ── 05. LEFT VAMBRACE (VIEWER RIGHT — WHIPCORD + VIBRO-SPIKE) ── */}
      <g className={z('vambrace-left')}>
        {/* Left upper sleeve emerging from cape */}
        <path d="M236,144 L262,148 L266,178 L240,178 Z" fill="#100f0e" stroke="#7d7970" strokeWidth="1" />
        {/* Contoured Left Vambrace Gauntlet */}
        <path
          d="M240,174 L267,176 L264,212 L240,214 L236,192 Z"
          fill="#181714"
          stroke="#d4d0c5"
          strokeWidth="1.3"
        />
        {/* Whipcord housing & spool detail */}
        <rect x="245" y="180" width="15" height="24" fill="#100f0e" stroke="#8e8a80" strokeWidth="0.9" />
        <circle cx="252.5" cy="190" r="4.5" fill="none" stroke="#c4c0b5" strokeWidth="0.9" />
        <line x1="246" y1="200" x2="259" y2="200" stroke="#7d7970" strokeWidth="0.85" />
      </g>

      {/* ── 04. RIGHT VAMBRACE (VIEWER LEFT — SURGICAL CYAN MINI-DATAPLATE) ── */}
      <g className={z('vambrace-right')}>
        {/* Contoured Right Vambrace Gauntlet angled across forearm */}
        <path
          d="M114,174 L158,180 L164,196 L156,208 L116,196 L112,186 Z"
          fill="#191815"
          stroke="#ece9df"
          strokeWidth="1.35"
        />
        <line x1="120" y1="179" x2="154" y2="184" stroke="#625f58" strokeWidth="0.8" />
        {/* Twin parallel micro-dart barrel ridges ("Клыки") */}
        <rect x="122" y="173" width="24" height="3.2" fill="#23211d" stroke="#c4c0b5" strokeWidth="0.85" />
        {/* Signature Glowing Surgical-Cyan Mini-Dataplate Screen */}
        <polygon
          points="132,183 149,185 148,194 131,192"
          fill="#071a22"
          stroke="#4ec5e6"
          strokeWidth="1.25"
          filter="url(#wfCyanGlow)"
        />
        <line x1="134" y1="187" x2="145" y2="188.2" stroke="#7ad8f2" strokeWidth="1" />
        <circle cx="143.5" cy="191" r="1.1" fill="#7ad8f2" />
      </g>

      {/* ── 773 FIREPUNCHER SNIPER RIFLE (FOREGROUND DIAGONAL ACROSS CHEST) ── */}
      <g className="armor-rifle-layer">
        {/* Open Skeletonized Buttstock tucked near viewer-left shoulder */}
        <path
          d="M132,140 L142,134 L170,154 L166,162 L144,148 L142,158 L162,170 L158,176 L132,160 Z"
          fill="#161513"
          stroke="#d4d0c5"
          strokeWidth="1.25"
        />
        {/* Main Stepped Receiver & Ribbed Underbarrel Power Cell */}
        <path
          d="M168,154 L236,204 L230,218 L164,170 Z"
          fill="#1b1a17"
          stroke="#ece9df"
          strokeWidth="1.35"
        />
        <path
          d="M196,192 L224,212 L218,224 L190,204 Z"
          fill="#131210"
          stroke="#b8b3a8"
          strokeWidth="1.15"
        />
        {/* Power pack cooling ribs */}
        <line x1="196" y1="205" x2="201" y2="198" stroke="#6e6a60" strokeWidth="0.9" />
        <line x1="202" y1="209" x2="207" y2="202" stroke="#6e6a60" strokeWidth="0.9" />
        <line x1="208" y1="214" x2="213" y2="207" stroke="#6e6a60" strokeWidth="0.9" />
        <line x1="214" y1="218" x2="219" y2="211" stroke="#6e6a60" strokeWidth="0.9" />

        {/* Large Mounted Sniper Scope with Cyan Lens Glint */}
        <path
          d="M198,162 L210,156 L244,182 L236,194 L202,168 Z"
          fill="#181714"
          stroke="#ece9df"
          strokeWidth="1.25"
        />
        <ellipse cx="240" cy="188" rx="4.5" ry="6.5" transform="rotate(-52 240 188)" fill="#081b24" stroke="#4ec5e6" strokeWidth="1.15" />
        <line x1="206" y1="171" x2="203" y2="177" stroke="#b8b3a8" strokeWidth="1.5" />
        <line x1="224" y1="184" x2="221" y2="190" stroke="#b8b3a8" strokeWidth="1.5" />

        {/* Forend / Handguard */}
        <path
          d="M236,204 L264,226 L256,238 L228,216 Z"
          fill="#161513"
          stroke="#d4d0c5"
          strokeWidth="1.25"
        />

        {/* Barrel Neck + 4 Iconic Bright Bone-White Cooling Rings */}
        <path d="M261,227 L289,249 L282,257 L255,235 Z" fill="#100f0e" stroke="#8e8a80" strokeWidth="1" />
        <line x1="262" y1="226" x2="255" y2="236" stroke="#ece9df" strokeWidth="3.2" />
        <line x1="268.5" y1="231" x2="261.5" y2="241" stroke="#ece9df" strokeWidth="3.2" />
        <line x1="275" y1="236" x2="268" y2="246" stroke="#ece9df" strokeWidth="3.2" />
        <line x1="281.5" y1="241" x2="274.5" y2="251" stroke="#ece9df" strokeWidth="3.2" />

        {/* Long Heavy Cylindrical Front Suppressor / Stabilizer */}
        <path
          d="M287,245 L350,295 L340,308 L277,258 Z"
          fill="#171613"
          stroke="#ece9df"
          strokeWidth="1.35"
        />
        <ellipse cx="345" cy="301.5" rx="4.5" ry="8" transform="rotate(-51 345 301.5)" fill="#0b0b0a" stroke="#b8b3a8" strokeWidth="1.1" />
        <line x1="331" y1="287" x2="338" y2="292.5" stroke="#8e8a80" strokeWidth="1.4" />

        {/* Armored Right Hand & Glove gripping rifle */}
        <path
          d="M162,182 L176,182 L184,196 L176,208 L160,204 L158,192 Z"
          fill="#1b1a17"
          stroke="#ece9df"
          strokeWidth="1.2"
        />
        <polygon points="165,187 175,188 172,199" fill="none" stroke="#8e8a80" strokeWidth="0.9" />

        {/* Armored Left Glove cradling rifle forend */}
        <path
          d="M228,214 L244,218 L246,234 L234,238 L224,228 Z"
          fill="#1b1a17"
          stroke="#d4d0c5"
          strokeWidth="1.2"
        />
      </g>

      {/* ── 01. HELMET «МАМБА» (BUY'CE — T-VISOR, RANGEFINDER & 2 FANGS) ── */}
      <g className={z('helmet')}>
        {/* Left-viewer Rangefinder Stalk & Wedge Sensor Head */}
        <line x1="165" y1="12" x2="165" y2="56" stroke="#d4d0c5" strokeWidth="2.1" />
        <polygon points="163,9 175,9 173,15 163,15" fill="#1e1d1a" stroke="#ece9df" strokeWidth="1.15" />
        <circle cx="171" cy="12" r="1.4" fill="#4ec5e6" filter="url(#wfCyanGlow)" />

        {/* Earcap housings */}
        <rect x="162" y="50" width="6" height="24" rx="1" fill="#181714" stroke="#b8b3a8" strokeWidth="1.1" />
        <rect x="223" y="50" width="6" height="24" rx="1" fill="#181714" stroke="#b8b3a8" strokeWidth="1.1" />

        {/* Main Domed Mandalorian Beskar Helmet Crown & Mandibles */}
        <path
          d="M167,52 C167,28 179,19 196,19 C213,19 224,28 225,52 L225,78 L212,92 L202,94 L196,94 L190,94 L180,92 L167,78 Z"
          fill="#191815"
          stroke="#ece9df"
          strokeWidth="1.4"
        />
        {/* Crown dome technical contour lines */}
        <path d="M174,34 C182,25 210,25 218,34" fill="none" stroke="#625f58" strokeWidth="0.8" />
        <path d="M168,46 L184,44 L196,47 L208,44 L224,46" fill="none" stroke="#c4c0b5" strokeWidth="1.1" />

        {/* Sculpted Dark Cheek Recesses */}
        <polygon points="169,56 189,61 189,89 176,84 169,74" fill="#100f0e" stroke="#5e5b53" strokeWidth="0.9" />
        <polygon points="223,56 203,61 203,89 216,84 223,74" fill="#100f0e" stroke="#5e5b53" strokeWidth="0.9" />

        {/* Deep Black T-Visor Slit */}
        <path
          d="M170,50 L222,50 L220,56 L200,59 L199,91 L193,91 L192,59 L172,56 Z"
          fill="#060605"
          stroke="#999489"
          strokeWidth="1"
        />
        {/* Subtle surgical-cyan optical scan glint inside T-visor */}
        <line x1="205" y1="53" x2="218" y2="53" stroke="#4ec5e6" strokeWidth="1.35" filter="url(#wfCyanGlow)" />
        <line x1="175" y1="53" x2="184" y2="53" stroke="#ece9df" strokeWidth="0.85" opacity="0.55" />

        {/* Cheekbone ridges */}
        <path d="M169,55 L190,60 L190,72" fill="none" stroke="#d4d0c5" strokeWidth="1.15" />
        <path d="M223,55 L202,60 L202,72" fill="none" stroke="#d4d0c5" strokeWidth="1.15" />

        {/* Two Iconic Inlaid Bone-White Predator Fangs */}
        <polygon points="184,61 190,62 190,84" fill="#ece9df" stroke="#090908" strokeWidth="0.85" />
        <polygon points="208,61 202,62 202,84" fill="#ece9df" stroke="#090908" strokeWidth="0.85" />
      </g>
    </g>
  );
}
