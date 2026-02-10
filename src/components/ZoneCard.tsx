import type { ZoneData } from "@/hooks/useDashboardData";
import { StatusIndicator } from "./StatusIndicator";

const bgMap = {
  green: "border-alert-green/30 bg-alert-green/5",
  yellow: "border-alert-yellow/30 bg-alert-yellow/5",
  red: "border-alert-red/30 bg-alert-red/5 animate-pulse-glow",
};

export function ZoneCard({ zone }: { zone: ZoneData }) {
  return (
    <div className={`panel border ${bgMap[zone.level]} p-4 space-y-3 transition-all duration-500`}>
      <div className="flex items-center justify-between">
        <h3 className="font-mono text-sm font-semibold text-foreground">{zone.name}</h3>
        <StatusIndicator level={zone.level} size="sm" />
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs font-mono">
        <div>
          <span className="text-muted-foreground">DENSITY</span>
          <p className="text-foreground text-lg font-bold">{zone.density}%</p>
        </div>
        <div>
          <span className="text-muted-foreground">DRONE</span>
          <p className="text-foreground text-lg font-bold">{zone.droneId}</p>
        </div>
      </div>

      {/* Density bar */}
      <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${
            zone.level === "green" ? "bg-alert-green" : zone.level === "yellow" ? "bg-alert-yellow" : "bg-alert-red"
          }`}
          style={{ width: `${zone.density}%` }}
        />
      </div>

      <p className="text-[10px] text-muted-foreground font-mono">UPDATED {zone.lastUpdate}</p>
    </div>
  );
}
