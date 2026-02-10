import type { AlertLevel } from "@/hooks/useDashboardData";

interface StatusIndicatorProps {
  level: AlertLevel;
  size?: "sm" | "md" | "lg";
  label?: string;
  showPulse?: boolean;
}

const sizeMap = {
  sm: "h-3 w-3",
  md: "h-5 w-5",
  lg: "h-8 w-8",
};

const colorMap: Record<AlertLevel, string> = {
  green: "bg-alert-green",
  yellow: "bg-alert-yellow",
  red: "bg-alert-red",
};

const glowMap: Record<AlertLevel, string> = {
  green: "glow-green",
  yellow: "glow-yellow",
  red: "glow-red",
};

export function StatusIndicator({ level, size = "md", label, showPulse = true }: StatusIndicatorProps) {
  return (
    <div className="flex items-center gap-2">
      <div className={`relative rounded-full ${sizeMap[size]} ${colorMap[level]} ${glowMap[level]}`}>
        {showPulse && level === "red" && (
          <div className={`absolute inset-0 rounded-full ${colorMap[level]} animate-ping opacity-40`} />
        )}
      </div>
      {label && <span className="font-mono text-xs text-muted-foreground uppercase tracking-wide">{label}</span>}
    </div>
  );
}
