interface HealthScoreGaugeProps {
  score: number;
  size?: number;
}

export function HealthScoreGauge({ score, size = 160 }: HealthScoreGaugeProps) {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const color = score >= 90 ? "var(--risk-green)" : score >= 70 ? "var(--risk-yellow)" : "var(--risk-red)";
  const label = score >= 90 ? "GO" : score >= 70 ? "RISK" : "NO-GO";
  const glowClass = score >= 90 ? "glow-green" : score >= 70 ? "glow-yellow" : "glow-red";

  return (
    <div className={`relative inline-flex items-center justify-center rounded-full ${glowClass}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 100 100" className="-rotate-90">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="hsl(var(--border))" strokeWidth="6" />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={`hsl(${color})`}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-data text-3xl font-bold text-foreground">{score}</span>
        <span
          className="text-[10px] font-bold uppercase tracking-widest mt-0.5"
          style={{ color: `hsl(${color})` }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
