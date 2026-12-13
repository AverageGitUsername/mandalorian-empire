export default function WeaponIcon({ kind }) {
  switch (kind) {
    /* 773 Firepuncher (_refs/icons/773.jpeg) — sniper + suppressor + 4 bone cooling rings + open stock */
    case 'firepuncher':
      return (
        <svg className="w-icon-svg" viewBox="0 0 112 80" aria-hidden="true">
          {/* Open skeletonized buttstock & lower strut */}
          <path d="M98 37 L106 38 L106 58 L91 55 L86 48" fill="#1a1916" stroke="#c4c0b5" strokeWidth="1.35" />
          <path d="M87 38 L104 38 L104 42 L87 42 Z" fill="#23211d" stroke="#c4c0b5" strokeWidth="1.2" />
          <polygon points="89,42 101,42 101,53 90,51" fill="#0d0d0c" stroke="#625f58" strokeWidth="0.9" />
          {/* Raked pistol grip */}
          <polygon points="82,42 88,42 92,56 85,57" fill="#1e1d1a" stroke="#c4c0b5" strokeWidth="1.3" />
          {/* Trigger & guard */}
          <path d="M76 42 L82 42 L82 46 L77 46 Z" fill="none" stroke="#8e8a80" strokeWidth="1" />
          {/* Upper stepped receiver & ribbed underbarrel power block */}
          <polygon points="56,34 89,34 91,39 87,42 56,42" fill="#201f1b" stroke="#ece9df" strokeWidth="1.3" />
          <polygon points="62,42 78,42 78,48 64,48 61,45" fill="#161513" stroke="#c4c0b5" strokeWidth="1.2" />
          <line x1="65" y1="43" x2="65" y2="47" stroke="#625f58" strokeWidth="1" />
          <line x1="69" y1="43" x2="69" y2="47" stroke="#625f58" strokeWidth="1" />
          <line x1="73" y1="43" x2="73" y2="47" stroke="#625f58" strokeWidth="1" />
          <circle cx="60" cy="45" r="1.4" fill="#c4c0b5" />
          {/* Tapered handguard with 3 cooling vents */}
          <polygon points="44,36 56,34 56,43 44,41" fill="#191815" stroke="#c4c0b5" strokeWidth="1.25" />
          <circle cx="48" cy="37.5" r="0.8" fill="#ece9df" />
          <circle cx="51" cy="37.5" r="0.8" fill="#ece9df" />
          <circle cx="54" cy="37.5" r="0.8" fill="#ece9df" />
          {/* Scope mounts & large long-range optic */}
          <rect x="65" y="30" width="3" height="4" fill="#8e8a80" />
          <rect x="77" y="30" width="3" height="4" fill="#8e8a80" />
          <polygon points="59,24 67,25.5 79,25.5 85,24 85,30 79,28.8 67,28.8 59,30.5" fill="#1e1d1a" stroke="#ece9df" strokeWidth="1.3" />
          <line x1="61" y1="25.5" x2="61" y2="29" stroke="#4ec5e6" strokeWidth="1.2" />
          {/* Barrel neck & 4 iconic bone-white cooling rings */}
          <rect x="30" y="36.8" width="14" height="3.2" fill="#11100f" stroke="#8e8a80" strokeWidth="1" />
          <rect x="31.5" y="34.2" width="2.3" height="8.4" rx="0.6" fill="#ece9df" stroke="#090908" strokeWidth="0.6" />
          <rect x="35" y="34.2" width="2.3" height="8.4" rx="0.6" fill="#ece9df" stroke="#090908" strokeWidth="0.6" />
          <rect x="38.5" y="34.2" width="2.3" height="8.4" rx="0.6" fill="#ece9df" stroke="#090908" strokeWidth="0.6" />
          <rect x="42" y="34.2" width="2.3" height="8.4" rx="0.6" fill="#ece9df" stroke="#090908" strokeWidth="0.6" />
          {/* Long cylindrical front suppressor/stabilizer */}
          <polygon points="5,35.5 26,35 30,36.8 30,40 26,41.8 5,41.3" fill="#1b1a17" stroke="#ece9df" strokeWidth="1.3" />
          <rect x="8" y="37.6" width="5" height="1.6" rx="0.8" fill="#090908" stroke="#8e8a80" strokeWidth="0.7" />
        </svg>
      );

    /* WESTAR-35 (_refs/icons/westar-35.png) — bright brushed metallic slide, 45° front shroud, brown ribbed grip + screw pin */
    case 'westar':
      return (
        <svg className="w-icon-svg" viewBox="0 0 112 80" aria-hidden="true">
          {/* Bright brushed upper metallic slide & 45-deg front shroud */}
          <polygon
            points="10,19 98,19 101,22 101,27 42,27 25,38 14,33 10,27"
            fill="#d4d0c5"
            stroke="#ece9df"
            strokeWidth="1.35"
          />
          {/* Subtle stepped notch on front silver shroud */}
          <polygon points="15,25 22,25 24,28 19,31" fill="#8e8a80" stroke="#48453e" strokeWidth="0.7" />
          <line x1="12" y1="21" x2="97" y2="21" stroke="#ece9df" strokeWidth="0.8" opacity="0.65" />

          {/* Dark gunmetal lower receiver & underbarrel block */}
          <polygon
            points="25,38 42,27 84,27 84,36 60,36 58,42 25,42"
            fill="#1a1916"
            stroke="#625f58"
            strokeWidth="1.25"
          />
          <line x1="28" y1="36" x2="55" y2="36" stroke="#48453e" strokeWidth="1" />

          {/* Trigger guard & skeletonized 3-slot curved trigger */}
          <path d="M58,36 L73,36 L72,47 L58,47 Z" fill="#0d0d0c" stroke="#8e8a80" strokeWidth="1.2" />
          <path d="M64,37 Q62,42 66,46" fill="none" stroke="#c4c0b5" strokeWidth="1.6" />

          {/* Hammer / rear tang */}
          <path d="M84,27 L96,27 L91,34 L84,31 Z" fill="#8e8a80" stroke="#c4c0b5" strokeWidth="1" />

          {/* Iconic dark-brown ribbed grip with silver top screw */}
          <polygon
            points="74,31 85,31 95,62 79,63 72,46"
            fill="#6b3b26"
            stroke="#c4c0b5"
            strokeWidth="1.25"
          />
          {/* Horizontal grip ribs */}
          <line x1="74" y1="38" x2="86" y2="38" stroke="#3c1e12" strokeWidth="1.2" />
          <line x1="75" y1="42" x2="88" y2="42" stroke="#3c1e12" strokeWidth="1.2" />
          <line x1="76" y1="46" x2="89" y2="46" stroke="#3c1e12" strokeWidth="1.2" />
          <line x1="77" y1="50" x2="91" y2="50" stroke="#3c1e12" strokeWidth="1.2" />
          <line x1="78" y1="54" x2="92" y2="54" stroke="#3c1e12" strokeWidth="1.2" />
          <line x1="79" y1="58" x2="93" y2="58" stroke="#3c1e12" strokeWidth="1.2" />
          {/* Silver grip screw pin */}
          <circle cx="79.5" cy="34.5" r="2" fill="#ece9df" stroke="#161513" strokeWidth="0.7" />

          {/* Flared angled metallic magazine baseplate / pommel */}
          <polygon
            points="76,62 96,60 103,69 73,72"
            fill="#5e5b53"
            stroke="#ece9df"
            strokeWidth="1.2"
          />
          <circle cx="95" cy="66" r="1.2" fill="#ece9df" />
        </svg>
      );

    /* Kelvarek KD-30 "Dissuader" (_refs/icons/Slug.png mirrored left) — heavy shroud, 10-slot ribs, twin vented underbarrel, brown ribbed grip w/ 2 pins */
    case 'slugthrower':
      return (
        <svg className="w-icon-svg" viewBox="0 0 112 80" aria-hidden="true">
          {/* Protruding front barrel muzzle & angular front sight */}
          <rect x="7" y="25.5" width="6" height="7" fill="#161513" stroke="#ece9df" strokeWidth="1.2" />
          <polygon points="14,19 18,19 19,22 14,22" fill="#c4c0b5" />

          {/* Swept lower frame arch curving from heavy underbarrel into trigger guard */}
          <path
            d="M15,38 L46,38 L78,38 L75,41 L60,41 Q50,41 44,48 L36,56 L19,56 L15,52 Z"
            fill="#161513"
            stroke="#c4c0b5"
            strokeWidth="1.2"
          />

          {/* Two-tiered forward underbarrel lugs with 3 vertical vents on each tier */}
          <polygon points="14,39 45,39 41,46 14,46" fill="#1b1a17" stroke="#8e8a80" strokeWidth="1.05" />
          <polygon points="16,47 39,47 35,53.5 18,53.5" fill="#1b1a17" stroke="#8e8a80" strokeWidth="1.05" />
          {/* Front vents (tier 1 & tier 2) */}
          <line x1="17.5" y1="40.5" x2="17.5" y2="44.5" stroke="#ece9df" strokeWidth="1.05" />
          <line x1="20.5" y1="40.5" x2="20.5" y2="44.5" stroke="#ece9df" strokeWidth="1.05" />
          <line x1="23.5" y1="40.5" x2="23.5" y2="44.5" stroke="#ece9df" strokeWidth="1.05" />
          <line x1="19" y1="48.5" x2="19" y2="52" stroke="#c4c0b5" strokeWidth="1.05" />
          <line x1="22" y1="48.5" x2="22" y2="52" stroke="#c4c0b5" strokeWidth="1.05" />
          <line x1="25" y1="48.5" x2="25" y2="52" stroke="#c4c0b5" strokeWidth="1.05" />

          {/* Bulky front barrel shroud with 10-ribbed rectangular cooling window */}
          <polygon points="12,22 46,22 47,38 12,38" fill="#1f1e1a" stroke="#ece9df" strokeWidth="1.35" />
          <line x1="14" y1="24.5" x2="44" y2="24.5" stroke="#8e8a80" strokeWidth="0.9" />
          <rect x="16" y="26.5" width="26" height="6.5" fill="#0d0d0c" stroke="#c4c0b5" strokeWidth="1" />
          <path
            d="M18.6,26.5 V33 M21.2,26.5 V33 M23.8,26.5 V33 M26.4,26.5 V33 M29,26.5 V33 M31.6,26.5 V33 M34.2,26.5 V33 M36.8,26.5 V33 M39.4,26.5 V33"
            stroke="#c4c0b5"
            strokeWidth="0.85"
          />

          {/* Stepped rear receiver / slide + top sight rail + rear tang bevel */}
          <polygon points="46,24 94,24 97,29 94,35 76,38 46,38" fill="#23211d" stroke="#ece9df" strokeWidth="1.3" />
          {/* Raised middle top rail */}
          <polygon points="56,21 71,21 72,24 55,24" fill="#2c2a26" stroke="#ece9df" strokeWidth="1.1" />
          {/* Small rear sight block & pin */}
          <polygon points="87,22 93,22 94,24 86,24" fill="#c4c0b5" />
          <circle cx="91" cy="26.5" r="1.1" fill="#ece9df" />
          {/* Longitudinal beveled ridge along rear slide */}
          <polygon points="48,28 89,28 92,31.2 89,34 48,34" fill="#161513" stroke="#8e8a80" strokeWidth="1" />
          <line x1="49" y1="31" x2="88" y2="31" stroke="#625f58" strokeWidth="0.9" />

          {/* Angular trapezoidal trigger guard & curved trigger */}
          <polygon points="61,38 76,38 74,47.5 64,47.5" fill="#0d0d0c" stroke="#c4c0b5" strokeWidth="1.25" />
          <path d="M68,39 Q65.5,43.5 69.5,46.8" fill="none" stroke="#ece9df" strokeWidth="1.5" />

          {/* Raked dark-brown composite/synthwood grip with horizontal ribs & 2 light pins */}
          <polygon
            points="75,38 89,38 100,60 85,64 74,47"
            fill="#5e3824"
            stroke="#c4c0b5"
            strokeWidth="1.3"
          />
          <path
            d="M75,43 H88 M76,46.5 H90 M78,50 H92 M80,53.5 H94.5 M82,57 H97 M84,60.5 H98.5"
            stroke="#3c1e12"
            strokeWidth="1.25"
          />
          {/* Two distinctive grip screw pins */}
          <circle cx="82.5" cy="48.2" r="1.75" fill="#ece9df" stroke="#161513" strokeWidth="0.7" />
          <circle cx="88.5" cy="56.8" r="1.75" fill="#ece9df" stroke="#161513" strokeWidth="0.7" />

          {/* Angled magazine baseplate / heel spur */}
          <polygon points="83,63.5 101.5,59 103.5,64 85.5,68.5" fill="#2c2a26" stroke="#ece9df" strokeWidth="1.15" />
        </svg>
      );

    /* DC-15S (_refs/icons/dc15s.jpg) — Republic carbine, fluted barrel shroud, twin wire front sight, underfolded stock */
    case 'dc15s':
      return (
        <svg className="w-icon-svg" viewBox="0 0 112 80" aria-hidden="true">
          {/* Rear receiver & upper block */}
          <polygon points="56,28 104,28 104,38 66,38 63,41 56,41" fill="#1b1a17" stroke="#c4c0b5" strokeWidth="1.3" />
          {/* Rear sight notch & side silver charge bar */}
          <rect x="57" y="24" width="4" height="4" fill="#c4c0b5" />
          <rect x="53" y="31" width="11" height="4" rx="1" fill="#2c2a26" stroke="#ece9df" strokeWidth="1" />
          {/* Fluted heavy blaster barrel shroud */}
          <rect x="10" y="29" width="46" height="9" fill="#161513" stroke="#ece9df" strokeWidth="1.3" />
          <line x1="16" y1="32" x2="52" y2="32" stroke="#8e8a80" strokeWidth="1" />
          <line x1="16" y1="35" x2="52" y2="35" stroke="#8e8a80" strokeWidth="1" />
          <rect x="7" y="30.5" width="4" height="6" fill="#2c2a26" stroke="#c4c0b5" strokeWidth="1.1" />
          {/* Twin curved wire front sight loop on barrel collar */}
          <path d="M13,29 Q16,21 20,29" fill="none" stroke="#ece9df" strokeWidth="1.2" />
          <path d="M15,29 Q18,22 21,29" fill="none" stroke="#8e8a80" strokeWidth="1" />
          {/* Long folding stock folded horizontally beneath barrel */}
          <rect x="26" y="40" width="40" height="3.2" fill="#262420" stroke="#c4c0b5" strokeWidth="1.1" />
          <polygon points="8,39 30,40.5 30,44.5 9,45.5" fill="#191815" stroke="#ece9df" strokeWidth="1.2" />
          <circle cx="67" cy="41.5" r="2.6" fill="#2c2a26" stroke="#c4c0b5" strokeWidth="1" />
          {/* Trigger guard & curved trigger */}
          <path d="M70,38 L81,38 L79,48 L69,48 Z" fill="#0d0d0c" stroke="#8e8a80" strokeWidth="1.2" />
          {/* Forward-raked riveted pistol grip */}
          <polygon points="81,38 93,38 87,62 77,60" fill="#1e1d1a" stroke="#ece9df" strokeWidth="1.3" />
          <circle cx="85" cy="43" r="1.2" fill="#c4c0b5" />
          <circle cx="83" cy="56" r="1.2" fill="#c4c0b5" />
        </svg>
      );

    /* Stealth Anti-Grav Repulsor Pack (Custom Mandalorian design — sleek chamfered beskar shell + cyan grav core) */
    case 'repulsor':
      return (
        <svg className="w-icon-svg" viewBox="0 0 112 80" aria-hidden="true">
          {/* Dorsal shoulder harness anchors */}
          <polygon points="34,9 44,9 46,16 32,16" fill="#1e1d1a" stroke="#8e8a80" strokeWidth="1.1" />
          <polygon points="68,9 78,9 80,16 66,16" fill="#1e1d1a" stroke="#8e8a80" strokeWidth="1.1" />
          {/* Main low-profile chamfered beskar shell */}
          <polygon
            points="30,15 82,15 90,26 86,57 74,64 38,64 26,57 22,26"
            fill="#191815"
            stroke="#ece9df"
            strokeWidth="1.4"
          />
          {/* Side stealth intake louvers */}
          <polygon points="22,28 16,33 17,50 25,54" fill="#131210" stroke="#8e8a80" strokeWidth="1.1" />
          <polygon points="90,28 96,33 95,50 87,54" fill="#131210" stroke="#8e8a80" strokeWidth="1.1" />
          {/* Recessed inner housing */}
          <polygon
            points="36,21 76,21 81,28 78,52 70,58 42,58 34,52 31,28"
            fill="#100f0e"
            stroke="#48453e"
            strokeWidth="1.1"
          />
          {/* Central surgical-cyan anti-grav field coil */}
          <circle cx="56" cy="38" r="12" fill="#091820" stroke="#4ec5e6" strokeWidth="1.5" />
          <circle cx="56" cy="38" r="6.5" fill="none" stroke="#7ad8f2" strokeWidth="1.1" strokeDasharray="3 2" />
          <circle cx="56" cy="38" r="2.6" fill="#7ad8f2" />
          {/* Flush downward grav emitter vents (zero rocket nozzles) */}
          <rect x="40" y="64" width="9" height="4" fill="#23211d" stroke="#c4c0b5" strokeWidth="1" />
          <rect x="51.5" y="64" width="9" height="4" fill="#23211d" stroke="#c4c0b5" strokeWidth="1" />
          <rect x="63" y="64" width="9" height="4" fill="#23211d" stroke="#c4c0b5" strokeWidth="1" />
          {/* Subtle silent grav field arcs */}
          <path d="M41,72 Q56,77 71,72" fill="none" stroke="#4ec5e6" strokeWidth="1.2" opacity="0.8" />
        </svg>
      );

    /* Beskar'gam (_refs/Helmet.jpeg) — Kodashi Mandalorian helmet with left rangefinder, brow ridge, T-visor & 2 prominent fangs */
    default:
      return (
        <svg className="w-icon-svg" viewBox="0 0 112 80" aria-hidden="true">
          {/* Left earcap & tall rangefinder stalk + angled head */}
          <line x1="27" y1="11" x2="27" y2="41" stroke="#c4c0b5" strokeWidth="2.1" />
          <polygon points="24,8 37,8 35,13 24,13" fill="#2c2a26" stroke="#ece9df" strokeWidth="1.2" />
          <rect x="23" y="40" width="7" height="17" rx="1" fill="#1e1d1a" stroke="#c4c0b5" strokeWidth="1.2" />
          <circle cx="26.5" cy="45" r="2.2" fill="#2c2a26" stroke="#ece9df" strokeWidth="1" />

          {/* Main Mandalorian domed crown & sculpted mandible silhouette */}
          <path
            d="M30,40 C30,20 42,13 58,13 C74,13 85,21 86,40 L87,56 L77,67 L66,69 L58,69 L49,69 L38,67 L29,56 Z"
            fill="#1e1d1a"
            stroke="#c4c0b5"
            strokeWidth="1.45"
          />
          {/* Right earcap edge */}
          <rect x="85" y="42" width="4" height="13" fill="#161513" stroke="#8e8a80" strokeWidth="1" />

          {/* Characteristic stepped brow ridge */}
          <path d="M31,34 L46,32 L58,35 L71,32 L85,34" fill="none" stroke="#ece9df" strokeWidth="1.2" opacity="0.85" />

          {/* Dark recessed cheek panels */}
          <polygon points="32,42 52,46 52,65 37,62 31,54" fill="#100f0e" stroke="#48453e" strokeWidth="0.9" />
          <polygon points="84,42 64,46 64,65 79,62 85,54" fill="#100f0e" stroke="#48453e" strokeWidth="0.9" />

          {/* Solid black T-visor */}
          <path
            d="M32,37 L84,37 L83,42 L62,44 L61,67 L55,67 L54,44 L33,42 Z"
            fill="#060605"
            stroke="#8e8a80"
            strokeWidth="1"
          />
          {/* Subtle visor reflection glint */}
          <line x1="74" y1="38.5" x2="81" y2="38.5" stroke="#ece9df" strokeWidth="1.2" opacity="0.7" />

          {/* Prominent upper cheek ridge framing visor */}
          <path d="M32,41 L53,45 L53,54" fill="none" stroke="#c4c0b5" strokeWidth="1.2" />
          <path d="M84,41 L63,45 L63,54" fill="none" stroke="#c4c0b5" strokeWidth="1.2" />

          {/* Two iconic bone-white predator fangs flanking the vertical visor */}
          <polygon points="48,45 53.5,46 53.5,62" fill="#ece9df" stroke="#090908" strokeWidth="0.9" />
          <polygon points="68,45 62.5,46 62.5,62" fill="#ece9df" stroke="#090908" strokeWidth="0.9" />
        </svg>
      );
  }
}
