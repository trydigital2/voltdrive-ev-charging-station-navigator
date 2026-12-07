export type OcppHeartbeatHealth = 'HEALTHY' | 'DEGRADED_LATENCY' | 'LINK_TIMEOUT';

export interface OcppChargerDiagnostic {
  chargePointId: string;
  firmwareVersion: string;
  ocppProtocol: 'OCPP_1.6J' | 'OCPP_2.0.1';
  heartbeatIntervalSec: number;
  lastHeartbeatLatencyMs: number;
  faultCode: 'NoError' | 'GroundFailure' | 'OverCurrentFailure' | 'ConnectorLockFailure';
  gridPhaseVoltageVolts: [number, number, number];
  internalCabinTempC: number;
}

export interface OcppHealthReport {
  health: OcppHeartbeatHealth;
  phaseImbalancePercent: number;
  uptimeScore: number;
  isSafeForHighPowerDc: boolean;
  diagnosticNotes: string[];
}

/**
 * Evaluates OCPP 2.0.1 charger telemetry, 3-phase grid balance, and heartbeat SLA.
 */
export function evaluateOcppChargerHealth(diag: OcppChargerDiagnostic): OcppHealthReport {
  const [v1, v2, v3] = diag.gridPhaseVoltageVolts;
  const avgV = (v1 + v2 + v3) / 3;
  const maxDev = Math.max(Math.abs(v1 - avgV), Math.abs(v2 - avgV), Math.abs(v3 - avgV));
  const phaseImbalancePercent = Math.round((maxDev / Math.max(1, avgV)) * 1000) / 10;

  let health: OcppHeartbeatHealth = 'HEALTHY';
  if (diag.lastHeartbeatLatencyMs > 1800) {
    health = 'LINK_TIMEOUT';
  } else if (diag.lastHeartbeatLatencyMs > 600) {
    health = 'DEGRADED_LATENCY';
  }

  const notes: string[] = [];
  if (diag.faultCode !== 'NoError') {
    notes.push(`Active hardware fault: ${diag.faultCode}`);
  }
  if (phaseImbalancePercent > 3.0) {
    notes.push(`3-phase voltage imbalance (${phaseImbalancePercent}%) exceeds 3% tolerance.`);
  }
  if (diag.internalCabinTempC > 52) {
    notes.push('Power cabinet thermal derating active.');
  }
  if (notes.length === 0) {
    notes.push('All OCPP 2.0.1 telemetry channels nominal.');
  }

  const isSafeForHighPowerDc =
    diag.faultCode === 'NoError' && phaseImbalancePercent <= 3.5 && diag.internalCabinTempC <= 55;

  const uptimeScore = Math.max(
    50,
    100 - (diag.faultCode === 'NoError' ? 0 : 35) - (health === 'HEALTHY' ? 0 : 12)
  );

  return {
    health,
    phaseImbalancePercent,
    uptimeScore,
    isSafeForHighPowerDc,
    diagnosticNotes: notes,
  };
}

export function getSampleOcppDiagnostic(): OcppChargerDiagnostic {
  return {
    chargePointId: 'CP-VOLT-CYBER-04',
    firmwareVersion: 'v4.8.2-OCPP201',
    ocppProtocol: 'OCPP_2.0.1',
    heartbeatIntervalSec: 30,
    lastHeartbeatLatencyMs: 142,
    faultCode: 'NoError',
    gridPhaseVoltageVolts: [414.2, 415.8, 413.5],
    internalCabinTempC: 36.4,
  };
}
