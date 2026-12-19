import { lineLength, type LngLat } from "./geo";
import { iceRisk, type Conditions } from "./ice";
import type { Mode, Place, RouteResult } from "./types";

export const HOSTED_DEMO = process.env.NEXT_PUBLIC_CLEARWAY_DEMO === "1";

export const DEMO_START: Place = { label: "West Loop (sample start)", lng: -87.6418, lat: 41.8792 };
export const DEMO_END: Place = { label: "The Loop (sample destination)", lng: -87.623, lat: 41.8808 };

const start: LngLat = [DEMO_START.lng, DEMO_START.lat];
const end: LngLat = [DEMO_END.lng, DEMO_END.lat];
const direct: LngLat[] = [start, [-87.623, 41.8792], end];
const detour: LngLat[] = [start, [-87.6418, 41.8834], [-87.623, 41.8834], end];

const sampleSpeed: Record<Mode, number> = { drive: 6.5, walk: 1.35, wheelchair: 0.95 };

// Illustrative paths for the judging demo. Live routing still uses OpenRouteService.
export function demoRoute(mode: Mode, from: Place, useDetour: boolean): RouteResult {
  const coordinates = [...(useDetour ? detour : direct)];
  if (from.lng === DEMO_END.lng && from.lat === DEMO_END.lat) coordinates.reverse();
  const distance = lineLength(coordinates);
  return {
    mode,
    geometry: { type: "LineString", coordinates },
    distance,
    duration: distance / sampleSpeed[mode],
    steps: [],
  };
}

export function clearDemoConditions(): Conditions {
  return {
    simulated: true,
    updatedAt: Date.now(),
    tempF: 46,
    weather: "Clear",
    snowing: false,
    snowLast12In: 0,
    snowDepthIn: 0,
    windMph: 6,
    isDay: true,
    alerts: [],
    ice: iceRisk({
      tempC: 8,
      dewPointC: 2,
      maxTempLast12C: 8,
      precipLast12Mm: 0,
      snowLast12Cm: 0,
      snowDepthM: 0,
      isDay: true,
      weatherCode: 0,
    }),
  };
}
