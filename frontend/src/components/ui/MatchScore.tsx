interface MatchScoreProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'circle' | 'pill';
}

function getColor(score: number) {
  if (score >= 80) return { text: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200', ring: '#22c55e' };
  if (score >= 60) return { text: 'text-fuchsia-600', bg: 'bg-fuchsia-50', border: 'border-fuchsia-200', ring: '#d946ef' };
  if (score >= 40) return { text: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200', ring: '#eab308' };
  return { text: 'text-gray-500', bg: 'bg-gray-50', border: 'border-gray-200', ring: '#9ca3af' };
}

export function MatchScore({ score, size = 'md', variant = 'pill' }: MatchScoreProps) {
  const colors = getColor(score);

  if (variant === 'pill') {
    const sizes = { sm: 'px-2 py-0.5 text-xs', md: 'px-3 py-1 text-sm', lg: 'px-4 py-1.5 text-base' };
    return (
      <span className={`inline-flex items-center font-bold rounded-full border ${colors.bg} ${colors.text} ${colors.border} ${sizes[size]}`}>
        {score}% match
      </span>
    );
  }

  // Circle variant
  const circleSizes = { sm: { size: 56, stroke: 4, font: 'text-sm' }, md: { size: 72, stroke: 5, font: 'text-base' }, lg: { size: 100, stroke: 6, font: 'text-xl' } };
  const { size: d, stroke, font } = circleSizes[size];
  const r = (d - stroke * 2) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: d, height: d }}>
      <svg width={d} height={d} className="-rotate-90">
        <circle cx={d / 2} cy={d / 2} r={r} fill="none" stroke="#f3f4f6" strokeWidth={stroke} />
        <circle
          cx={d / 2} cy={d / 2} r={r} fill="none"
          stroke={colors.ring} strokeWidth={stroke}
          strokeDasharray={circumference} strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
      </svg>
      <span className={`absolute font-bold ${font} ${colors.text}`}>{score}%</span>
    </div>
  );
}

export default MatchScore;
