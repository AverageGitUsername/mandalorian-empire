export default function WeaponIcon({ kind }) {
  switch (kind) {
    case 'firepuncher':
      return (
        <svg className="w-icon-svg" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M4 28h5v11H4z" />
          <path d="M9 29l7-2v10l-7-1" />
          <path d="M16 37l-2 9h4l2-9" />
          <path d="M16 27h21l2 2v5l-3 1H16z" />
          <path d="M22 35v6h5v-6" />
          <path d="M18 20h15l2 3H16z" />
          <line x1="21" y1="23" x2="21" y2="27" />
          <line x1="30" y1="23" x2="30" y2="27" />
          <line x1="39" y1="30" x2="60" y2="30" />
          <line x1="41" y1="27" x2="41" y2="33" stroke="#ece9df" strokeWidth="1.8" />
          <line x1="43.5" y1="27" x2="43.5" y2="33" stroke="#ece9df" strokeWidth="1.8" />
          <line x1="46" y1="27" x2="46" y2="33" stroke="#ece9df" strokeWidth="1.8" />
          <line x1="48.5" y1="27" x2="48.5" y2="33" stroke="#ece9df" strokeWidth="1.8" />
          <rect x="50" y="28" width="10" height="4.5" />
        </svg>
      );
    case 'westar':
      return (
        <svg className="w-icon-svg" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M11 23h39l5 3v6l-4 2H26l-2 4H14l-3-4V23z" />
          <path d="M15 36l-3 14h8l4-14" />
          <path d="M25 36v5h5v-5" />
          <path d="M38 23l3-4h10l2 4" />
          <line x1="55" y1="28.5" x2="59" y2="28.5" />
          <line x1="20" y1="27" x2="34" y2="27" stroke="#ece9df" strokeWidth="1.4" />
        </svg>
      );
    case 'slugthrower':
      return (
        <svg className="w-icon-svg" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M12 24h29v7H12z" />
          <path d="M41 25h17v4H41z" />
          <path d="M14 31l-4 17 8 1 4-15" />
          <path d="M24 31v6h6v-6" />
          <circle cx="24" cy="27.5" r="1.4" />
          <path d="M35 24l1-3h4l1 3" />
          <path d="M13 38h6" stroke="#b58d47" />
        </svg>
      );
    case 'dc15s':
      return (
        <svg className="w-icon-svg" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M8 27h34l3 3v5l-3 2H17l-2-4H8z" />
          <path d="M19 37l-2 10h6l2-10" />
          <path d="M45 29h12v5H45z" />
          <path d="M25 27l3-4h9l2 4" />
          <line x1="30" y1="30" x2="39" y2="30" />
          <line x1="30" y1="33" x2="39" y2="33" />
        </svg>
      );
    case 'repulsor':
      return (
        <svg className="w-icon-svg" viewBox="0 0 64 64" aria-hidden="true">
          <polygon points="18,14 46,14 50,22 48,46 40,50 24,50 16,46 14,22" />
          <rect x="24" y="20" width="16" height="22" />
          <circle cx="32" cy="31" r="4" stroke="#ece9df" />
          <path d="M14 26l-5 5v10l5 3" />
          <path d="M50 26l5 5v10l-5 3" />
          <path d="M22 50l-2 6m12-6v7m10-7l2 6" stroke="#c4c0b5" />
        </svg>
      );
    default:
      return (
        <svg className="w-icon-svg" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M16 29c0-11 7-17 16-17s16 6 16 17v13l-6 9H22l-6-9V29z" />
          <path d="M19 28h26v4H34v13h-4V32H19v-4z" />
          <path d="M48 16v14" />
          <rect x="46" y="13" width="6" height="3" />
          <path d="M24 33l3 11 2-9z" stroke="#ece9df" fill="#ece9df" />
          <path d="M40 33l-3 11-2-9z" stroke="#ece9df" fill="#ece9df" />
        </svg>
      );
  }
}
