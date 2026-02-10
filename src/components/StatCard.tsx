interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  color?: string;
}

export function StatCard({ label, value, sub, color }: StatCardProps) {
  return (
    <div className="panel p-4 text-center space-y-1">
      <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className={`text-3xl font-bold font-mono ${color || "text-foreground"}`}>{value}</p>
      {sub && <p className="text-[10px] font-mono text-muted-foreground">{sub}</p>}
    </div>
  );
}
