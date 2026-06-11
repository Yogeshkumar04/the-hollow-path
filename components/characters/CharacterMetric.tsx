type CharacterMetricProps = {
  label: string;
  value: number;
};

export function CharacterMetric({ label, value }: CharacterMetricProps) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <dt className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-silver/48">
          {label}
        </dt>
        <dd className="font-mono text-xs text-bone">{value}%</dd>
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-bone/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blood to-gold"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
