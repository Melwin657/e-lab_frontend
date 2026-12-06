const FOND = 298;
const HAUTEUR_MAX = 270;

const BULLES = [
  { x: 40, delai: "0s" },
  { x: 55, delai: "0.3s" },
  { x: 70, delai: "0.6s" },
  { x: 48, delai: "0.9s" },
  { x: 80, delai: "0.15s" },
  { x: 62, delai: "0.75s" },
];

export default function Eprouvette({ niveau, sediment, agitation, couleur = "#9ccbff" }) {
  const niveauBorne = Math.min(Math.max(niveau, 0), 1);
  const haut = FOND - niveauBorne * HAUTEUR_MAX;
  const montee = Math.max(niveauBorne * HAUTEUR_MAX - 30, 10);

  return (
    <svg className="eprouvette" viewBox="0 0 120 320" role="img" aria-label="Éprouvette graduée de 100 mL">
      <defs>
        <clipPath id="interieur-eprouvette">
          <path d="M24 8 H96 V262 A36 36 0 0 1 24 262 Z" />
        </clipPath>
      </defs>

      <g clipPath="url(#interieur-eprouvette)">
        <g className="liquide" style={{ transform: `translateY(${haut}px)` }}>
          <rect x="0" y="0" width="120" height="320" fill={couleur} />
          <path
            className={agitation ? "vague vague-rapide" : "vague"}
            d="M0 0 Q15 -5 30 0 T60 0 T90 0 T120 0 T150 0 T180 0 V12 H0 Z"
            fill={couleur}
          />
        </g>

        <rect
          className="sediment"
          x="0"
          y="238"
          width="120"
          height="60"
          fill="#f2f5f8"
          style={{ transform: `scaleY(${sediment})` }}
        />

        {agitation &&
          niveauBorne > 0.1 &&
          BULLES.map((bulle) => (
            <circle
              key={bulle.x}
              className="bulle"
              cx={bulle.x}
              cy={FOND - 20}
              r="3"
              fill="#ffffff"
              fillOpacity="0.8"
              style={{ "--montee": `-${montee}px`, animationDelay: bulle.delai }}
            />
          ))}
      </g>

      <rect x="32" y="20" width="5" height="220" rx="2.5" fill="#ffffff" fillOpacity="0.45" />

      {Array.from({ length: 10 }, (_, i) => {
        const y = FOND - (i + 1) * 27;
        const grande = (i + 1) % 5 === 0;
        return (
          <g key={i}>
            <line x1="24" x2={grande ? 40 : 32} y1={y} y2={y} stroke="#5b6b7c" strokeWidth="1.5" />
            {grande && (
              <text x="2" y={y + 3} fontSize="10" fill="#5b6b7c">
                {(i + 1) * 10}
              </text>
            )}
          </g>
        );
      })}

      <path
        d="M24 8 V262 A36 36 0 0 0 96 262 V8"
        fill="none"
        stroke="#8fa6bd"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}