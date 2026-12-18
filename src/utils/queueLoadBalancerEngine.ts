export interface HubChargerBay {
  bayId: string;
  maxKw: number;
  isOccupied: boolean;
  remainingMinutesTo80Percent: number;
}

export interface QueueLoadResult {
  stationMaxGridKw: number;
  activeAllocatedKw: number;
  estimatedWaitMinutes: number;
  recommendedBayId: string;
  loadBalanceMode: 'FULL_POWER' | 'DYNAMIC_SHARING';
}

/**
 * Estimates EV station queue wait time and dynamic power load sharing across dual-gun bays.
 */
export function calculateHubQueueAndLoadBalance(
  bays: HubChargerBay[],
  stationMaxGridKw: number = 240
): QueueLoadResult {
  const activeBays = bays.filter((b) => b.isOccupied);
  const freeBay = bays.find((b) => !b.isOccupied);

  const requestedKw = activeBays.reduce((sum, b) => sum + b.maxKw, 0);
  const loadBalanceMode = requestedKw > stationMaxGridKw ? 'DYNAMIC_SHARING' : 'FULL_POWER';
  const activeAllocatedKw = Math.min(stationMaxGridKw, requestedKw);

  if (freeBay) {
    return {
      stationMaxGridKw,
      activeAllocatedKw,
      estimatedWaitMinutes: 0,
      recommendedBayId: freeBay.bayId,
      loadBalanceMode,
    };
  }

  const earliestFinish = [...bays].sort(
    (a, b) => a.remainingMinutesTo80Percent - b.remainingMinutesTo80Percent
  )[0];

  return {
    stationMaxGridKw,
    activeAllocatedKw,
    estimatedWaitMinutes: earliestFinish?.remainingMinutesTo80Percent ?? 15,
    recommendedBayId: earliestFinish?.bayId ?? 'BAY-1',
    loadBalanceMode,
  };
}

export function getSampleHubBays(): HubChargerBay[] {
  return [
    { bayId: 'BAY-DC-01', maxKw: 150, isOccupied: true, remainingMinutesTo80Percent: 14 },
    { bayId: 'BAY-DC-02', maxKw: 120, isOccupied: true, remainingMinutesTo80Percent: 22 },
    { bayId: 'BAY-DC-03', maxKw: 60, isOccupied: false, remainingMinutesTo80Percent: 0 },
  ];
}
