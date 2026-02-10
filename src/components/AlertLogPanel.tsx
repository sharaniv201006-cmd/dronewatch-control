import type { AlertLog } from "@/hooks/useDashboardData";
import { StatusIndicator } from "./StatusIndicator";

export function AlertLogPanel({ logs }: { logs: AlertLog[] }) {
  return (
    <div className="panel h-full flex flex-col">
      <div className="panel-header flex items-center gap-2">
        <div className="h-2 w-2 rounded-full bg-alert-red animate-pulse" />
        Alert Log
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-1.5 max-h-[400px]">
        {logs.length === 0 && (
          <p className="text-xs text-muted-foreground font-mono text-center py-8">No alerts yet...</p>
        )}
        {logs.map((log) => (
          <div key={log.id} className="flex items-start gap-2 px-2 py-1.5 rounded bg-secondary/30 text-xs font-mono">
            <StatusIndicator level={log.level} size="sm" showPulse={false} />
            <div className="flex-1 min-w-0">
              <span className="text-muted-foreground">{log.timestamp}</span>
              <span className="mx-1.5 text-border">|</span>
              <span className="text-foreground">{log.zone}</span>
              <span className="mx-1.5 text-border">—</span>
              <span className={
                log.level === "green" ? "text-alert-green" : log.level === "yellow" ? "text-alert-yellow" : "text-alert-red"
              }>{log.message}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
