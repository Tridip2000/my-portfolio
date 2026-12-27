// Back-of-envelope capacity planning. Every assumption is a named constant
// so the page can show it next to the result.
export const CONCURRENT_PER_INSTANCE = 50;
export const TARGET_UTILISATION = 0.7;
export const MIN_INSTANCES = 2;
export const SECONDS_PER_DAY = 86_400;

export interface CapacityInput {
  dailyUsers: number;
  requestsPerUser: number;
  peakFactor: number;
  responseMs: number;
  cacheHitPercent: number;
}

export interface CapacityPlan {
  averageRps: number;
  peakRps: number;
  inFlight: number;
  instances: number;
  databaseRps: number;
}

export function planCapacity(input: CapacityInput): CapacityPlan {
  const averageRps = (input.dailyUsers * input.requestsPerUser) / SECONDS_PER_DAY;
  const peakRps = averageRps * input.peakFactor;
  // Little's law: requests in flight = arrival rate x time in the system.
  const inFlight = peakRps * (input.responseMs / 1000);
  const needed = Math.ceil(inFlight / (CONCURRENT_PER_INSTANCE * TARGET_UTILISATION));
  return {
    averageRps,
    peakRps,
    inFlight,
    // One spare, so losing an instance at peak does not overload the rest.
    instances: Math.max(MIN_INSTANCES, needed + 1),
    databaseRps: peakRps * (1 - input.cacheHitPercent / 100),
  };
}
