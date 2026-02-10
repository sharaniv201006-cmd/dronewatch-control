import { useState, useEffect } from "react";

export type AlertLevel = "green" | "yellow" | "red";

export interface ZoneData {
  id: string;
  name: string;
  level: AlertLevel;
  density: number;
  droneId: string;
  lastUpdate: string;
}

export interface AlertLog {
  id: string;
  zone: string;
  level: AlertLevel;
  message: string;
  timestamp: string;
}

const ZONE_NAMES = ["Zone A - Main Gate", "Zone B - Central Plaza", "Zone C - East Wing", "Zone D - Parking Lot", "Zone E - North Corridor", "Zone F - South Exit"];

const MESSAGES: Record<AlertLevel, string[]> = {
  green: ["Crowd normal", "Flow steady", "Density low"],
  yellow: ["Moderate gathering", "Density rising", "Crowd forming"],
  red: ["High density alert!", "Overcrowding detected!", "Danger zone!"],
};

function randomLevel(): AlertLevel {
  const r = Math.random();
  if (r < 0.5) return "green";
  if (r < 0.8) return "yellow";
  return "red";
}

function generateZones(): ZoneData[] {
  return ZONE_NAMES.map((name, i) => {
    const level = randomLevel();
    return {
      id: `zone-${i}`,
      name,
      level,
      density: level === "green" ? Math.floor(Math.random() * 30 + 10) : level === "yellow" ? Math.floor(Math.random() * 30 + 40) : Math.floor(Math.random() * 25 + 75),
      droneId: `DRN-${String(i + 1).padStart(3, "0")}`,
      lastUpdate: new Date().toLocaleTimeString(),
    };
  });
}

export function useDashboardData() {
  const [zones, setZones] = useState<ZoneData[]>(generateZones);
  const [logs, setLogs] = useState<AlertLog[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setZones((prev) => {
        const updated = [...prev];
        const idx = Math.floor(Math.random() * updated.length);
        const newLevel = randomLevel();
        const zone = updated[idx];
        updated[idx] = {
          ...zone,
          level: newLevel,
          density: newLevel === "green" ? Math.floor(Math.random() * 30 + 10) : newLevel === "yellow" ? Math.floor(Math.random() * 30 + 40) : Math.floor(Math.random() * 25 + 75),
          lastUpdate: new Date().toLocaleTimeString(),
        };

        if (newLevel !== zone.level) {
          const msg = MESSAGES[newLevel][Math.floor(Math.random() * MESSAGES[newLevel].length)];
          setLogs((l) => [
            { id: Date.now().toString(), zone: zone.name, level: newLevel, message: msg, timestamp: new Date().toLocaleTimeString() },
            ...l.slice(0, 49),
          ]);
        }
        return updated;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const counts = {
    green: zones.filter((z) => z.level === "green").length,
    yellow: zones.filter((z) => z.level === "yellow").length,
    red: zones.filter((z) => z.level === "red").length,
  };

  return { zones, logs, counts };
}
