// Genel Bakış'taki gün batımı görseli; yalnızca süs, ekran okuyucudan gizli.
export default function Landscape() {
  return (
    <svg
      className="landscape"
      viewBox="0 0 600 360"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c8b9c8" />
          <stop offset="0.55" stopColor="#e9c4b6" />
          <stop offset="1" stopColor="#f6d6c0" />
        </linearGradient>
        <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff4ea" />
          <stop offset="0.6" stopColor="#fbdcc5" />
          <stop offset="1" stopColor="#f6c4a6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e6c6c0" />
          <stop offset="1" stopColor="#bfaebd" />
        </linearGradient>
        <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4e8e3" />
          <stop offset="1" stopColor="#e7d6d2" />
        </linearGradient>
      </defs>
      <rect width="600" height="360" fill="url(#sky)" />
      {/* Tepe ve deniz sonra çizildiği için güneş onların arkasından yükselir (App.css, "Hareket"). */}
      <g className="sun">
        <circle cx="398" cy="206" r="78" fill="url(#sun)" />
        <circle cx="398" cy="206" r="34" fill="#fff1e4" />
      </g>
      <path
        d="M0 214c70-20 128-30 196-22s120 20 196 10 150-18 208-6v40H0Z"
        fill="#d6b5b4"
      />
      <rect y="226" width="600" height="134" fill="url(#water)" />
      <ellipse className="glint" cx="398" cy="252" rx="64" ry="5" fill="#fbe3d2" opacity="0.8" />
      <ellipse className="glint" cx="398" cy="270" rx="38" ry="3" fill="#fbe3d2" opacity="0.55" />
      <path
        d="M0 300c90-26 190-30 290-16s170 22 310 4v72H0Z"
        fill="url(#sand)"
      />
    </svg>
  );
}
