export interface GreenChargingLedger {
  totalSolarKwhCharged: number;
  totalGridKwhCharged: number;
  iceEquivalentDistanceKm: number;
  co2AvoidedKg: number;
  carbonCreditsEarned: number;
  creditCashValuePaise: number;
}

/**
 * Calculates carbon credits & CO2 avoided compared to an ICE petrol vehicle (142g CO2/km).
 */
export function calculateCarbonOffsetLedger(
  solarKwh: number,
  gridKwh: number,
  efficiencyKmPerKwh: number = 6.8
): GreenChargingLedger {
  const totalKwh = Math.max(0, solarKwh + gridKwh);
  const iceEquivalentDistanceKm = Math.round(totalKwh * efficiencyKmPerKwh);

  // ICE baseline = 0.142 kg CO2/km; Coal grid intensity = 0.72 kg/kWh; Solar = 0.04 kg/kWh
  const iceEmissionsKg = iceEquivalentDistanceKm * 0.142;
  const evEmissionsKg = solarKwh * 0.04 + gridKwh * 0.72;
  const co2AvoidedKg = Math.max(0, Math.round((iceEmissionsKg - evEmissionsKg) * 10) / 10);

  // 1 micro-credit per 10 kg net CO2 avoided, valued at ₹25/credit
  const carbonCreditsEarned = Math.floor(co2AvoidedKg / 10);
  const creditCashValuePaise = carbonCreditsEarned * 2500;

  return {
    totalSolarKwhCharged: solarKwh,
    totalGridKwhCharged: gridKwh,
    iceEquivalentDistanceKm,
    co2AvoidedKg,
    carbonCreditsEarned,
    creditCashValuePaise,
  };
}
