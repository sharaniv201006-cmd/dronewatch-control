import { Camera } from "lucide-react";

export function DroneFeedPanel({ droneId, zone }: { droneId: string; zone: string }) {
  return (
    <div className="panel overflow-hidden">
      <div className="panel-header flex items-center justify-between">
        <span className="flex items-center gap-2">
          <Camera className="h-3 w-3" />
          {droneId}
        </span>
        <span className="text-[10px]">{zone}</span>
      </div>
      <div className="relative aspect-video bg-secondary/30 grid-bg flex items-center justify-center">
        <div className="scanline absolute inset-0 pointer-events-none" />
        <div className="text-center space-y-2 z-10">
          <Camera className="h-8 w-8 text-muted-foreground mx-auto" />
          <p className="font-mono text-xs text-muted-foreground">LIVE FEED — {droneId}</p>
          <div className="flex items-center gap-1.5 justify-center">
            <div className="h-2 w-2 rounded-full bg-alert-green animate-pulse" />
            <span className="font-mono text-[10px] text-alert-green">STREAMING</span>
          </div>
        </div>
        {/* Overlay corners */}
        <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-primary/50" />
        <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-primary/50" />
        <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-primary/50" />
        <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-primary/50" />
      </div>
    </div>
  );
}
