import { Shield, Radio, Eye } from "lucide-react";
import { useDashboardData } from "@/hooks/useDashboardData";
import { ZoneCard } from "@/components/ZoneCard";
import { AlertLogPanel } from "@/components/AlertLogPanel";
import { StatCard } from "@/components/StatCard";
import { DroneFeedPanel } from "@/components/DroneFeedPanel";
import { StatusIndicator } from "@/components/StatusIndicator";

const Index = () => {
  const { zones, logs, counts } = useDashboardData();

  const overallLevel = counts.red > 0 ? "red" : counts.yellow > 0 ? "yellow" : "green";
  const overallLabel = overallLevel === "green" ? "ALL CLEAR" : overallLevel === "yellow" ? "CAUTION" : "ALERT";

  return (
    <div className="min-h-screen bg-background grid-bg">
      {/* Top Bar */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="flex items-center justify-between px-6 py-3">
          <div className="flex items-center gap-3">
            <Shield className="h-8 w-8 text-primary" />
            <div>
              <h1 className="font-mono text-sm font-bold tracking-widest uppercase text-foreground">
                Drone Surveillance Control
              </h1>
              <p className="font-mono text-[10px] text-muted-foreground tracking-wider">
                CROWD MONITORING SYSTEM v2.0
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Radio className="h-4 w-4 text-primary animate-pulse" />
              <span className="font-mono text-xs text-primary">LIVE</span>
            </div>
            <div className={`flex items-center gap-3 px-4 py-2 rounded-lg border ${
              overallLevel === "green" ? "border-alert-green/40 bg-alert-green/10" :
              overallLevel === "yellow" ? "border-alert-yellow/40 bg-alert-yellow/10" :
              "border-alert-red/40 bg-alert-red/10"
            }`}>
              <StatusIndicator level={overallLevel} size="md" />
              <span className={`font-mono text-sm font-bold tracking-wider ${
                overallLevel === "green" ? "text-alert-green" :
                overallLevel === "yellow" ? "text-alert-yellow" :
                "text-alert-red"
              }`}>{overallLabel}</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="h-4 w-4 text-muted-foreground" />
              <span className="font-mono text-xs text-muted-foreground">
                {new Date().toLocaleDateString()} — {new Date().toLocaleTimeString()}
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6 space-y-6">
        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard label="Active Drones" value={zones.length} sub="ALL OPERATIONAL" />
          <StatCard label="Normal Zones" value={counts.green} color="text-alert-green" sub="LOW DENSITY" />
          <StatCard label="Moderate Zones" value={counts.yellow} color="text-alert-yellow" sub="MONITORING" />
          <StatCard label="Danger Zones" value={counts.red} color="text-alert-red" sub="IMMEDIATE ACTION" />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Zone Cards */}
          <div className="lg:col-span-2 space-y-4">
            <div className="panel-header rounded-lg">Zone Status Overview</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {zones.map((zone) => (
                <ZoneCard key={zone.id} zone={zone} />
              ))}
            </div>
          </div>

          {/* Alert Log */}
          <div className="lg:col-span-1">
            <AlertLogPanel logs={logs} />
          </div>
        </div>

        {/* Drone Feeds */}
        <div>
          <div className="panel-header rounded-lg mb-4">Drone Live Feeds</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {zones.slice(0, 3).map((zone) => (
              <DroneFeedPanel key={zone.id} droneId={zone.droneId} zone={zone.name} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
