export interface PreconditioningPlan {
  ambientTempC: number;
  currentPackTempC: number;
  optimalFastChargeTempC: number;
  heatingEnergyRequiredKwh: number;
  leadTimeMinutes: number;
  maxChargeSpeedBoostPercent: number;
}

/**
 * Computes EV lithium-ion pack thermal preconditioning energy & lead time prior to DC fast charge.
 */
export function calculateBatteryPreconditioning(
  ambientTempC: number,
  currentPackTempC: number,
  packMassKg: number = 380
): PreconditioningPlan {
  const optimalFastChargeTempC = 28;
  const deltaC = Math.max(0, optimalFastChargeTempC - currentPackTempC);

  // Specific heat capacity of Li-ion pack ~ 1.05 kJ/(kg*C) = 0.0002917 kWh/(kg*C)
  const heatingEnergyRequiredKwh = Math.round(packMassKg * deltaC * 0.0002917 * 1.15 * 10) / 10;
  // ~5.5 kW PTC coolant heater
  const leadTimeMinutes = deltaC > 0 ? Math.max(4, Math.round((heatingEnergyRequiredKwh / 5.5) * 60)) : 0;
  const maxChargeSpeedBoostPercent = currentPackTempC < 15 ? 45 : currentPackTempC < 22 ? 20 : 0;

  return {
    ambientTempC,
    currentPackTempC,
    optimalFastChargeTempC,
    heatingEnergyRequiredKwh,
    leadTimeMinutes,
    maxChargeSpeedBoostPercent,
  };
}
