export interface TripEfficiencyTelemetry {
  tripDistanceKm: number;
  grossMotorEnergyKwh: number;
  regenRecoveredKwh: number;
  averageSpeedKmh: number;
  harshAccelerationCount: number;
}

export interface EfficiencyScoreResult {
  netEnergyKwh: number;
  efficiencyWhPerKm: number;
  regenRecoveryRatioPercent: number;
  ecoDriverScore: number; // 0 to 100
  efficiencyGrade: 'ECO_MASTER' | 'BALANCED' | 'SPORT_HEAVY';
}

/**
 * Evaluates EV driver eco-efficiency score, Wh/km intensity, and regenerative braking ratio.
 */
export function evaluateDriveEfficiency(trip: TripEfficiencyTelemetry): EfficiencyScoreResult {
  const netEnergyKwh = Math.max(0.5, Math.round((trip.grossMotorEnergyKwh - trip.regenRecoveredKwh) * 10) / 10);
  const efficiencyWhPerKm = Math.round((netEnergyKwh * 1000) / Math.max(1, trip.tripDistanceKm));
  const regenRecoveryRatioPercent =
    trip.grossMotorEnergyKwh > 0
      ? Math.round((trip.regenRecoveredKwh / trip.grossMotorEnergyKwh) * 1000) / 10
      : 0;

  // Baseline target is 145 Wh/km
  const whPenalty = Math.max(0, (efficiencyWhPerKm - 145) * 0.4);
  const accelPenalty = trip.harshAccelerationCount * 3;
  const regenBonus = Math.min(12, regenRecoveryRatioPercent * 0.4);

  const ecoDriverScore = Math.min(100, Math.max(20, Math.round(92 - whPenalty - accelPenalty + regenBonus)));
  const efficiencyGrade =
    ecoDriverScore >= 85 ? 'ECO_MASTER' : ecoDriverScore >= 65 ? 'BALANCED' : 'SPORT_HEAVY';

  return {
    netEnergyKwh,
    efficiencyWhPerKm,
    regenRecoveryRatioPercent,
    ecoDriverScore,
    efficiencyGrade,
  };
}

export function getSampleTripEfficiency(): TripEfficiencyTelemetry {
  return {
    tripDistanceKm: 64.5,
    grossMotorEnergyKwh: 11.4,
    regenRecoveredKwh: 2.3,
    averageSpeedKmh: 52,
    harshAccelerationCount: 2,
  };
}
