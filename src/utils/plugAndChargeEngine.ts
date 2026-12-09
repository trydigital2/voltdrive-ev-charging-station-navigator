export type AuthCredentialMethod = 'ISO_15118_PLUG_AND_CHARGE' | 'NFC_RFID_CARD' | 'APP_QR_HANDSHAKE';

export interface FleetAuthToken {
  emaid: string; // e-Mobility Account Identifier
  rfidTagUid: string;
  driverName: string;
  fleetVehicleVin: string;
  monthlyLimitPaise: number;
  monthlySpentPaise: number;
  certificateValidUntilIso: string;
  autoChargeEnabled: boolean;
}

export interface AuthValidationResult {
  authorized: boolean;
  remainingAllowancePaise: number;
  methodUsed: AuthCredentialMethod;
  reason?: string;
}

/**
 * Validates ISO 15118 Plug & Charge TLS certificate and fleet credit allowance.
 */
export function validateFleetAuthorization(
  token: FleetAuthToken,
  estimatedSessionPaise: number,
  method: AuthCredentialMethod
): AuthValidationResult {
  const remainingAllowancePaise = Math.max(0, token.monthlyLimitPaise - token.monthlySpentPaise);
  const certValid = new Date(token.certificateValidUntilIso).getTime() > Date.now();

  if (method === 'ISO_15118_PLUG_AND_CHARGE' && (!token.autoChargeEnabled || !certValid)) {
    return {
      authorized: false,
      remainingAllowancePaise,
      methodUsed: method,
      reason: 'Vehicle TLS contract certificate expired or AutoCharge disabled.',
    };
  }

  if (remainingAllowancePaise < estimatedSessionPaise) {
    return {
      authorized: false,
      remainingAllowancePaise,
      methodUsed: method,
      reason: 'Monthly corporate fleet credit allowance exceeded.',
    };
  }

  return {
    authorized: true,
    remainingAllowancePaise,
    methodUsed: method,
  };
}

export function getSampleFleetAuthToken(): FleetAuthToken {
  return {
    emaid: 'IN-VLT-992014-8',
    rfidTagUid: '04:A2:88:19:F1:22:80',
    driverName: 'Sandeep Chauhan (EV Fleet)',
    fleetVehicleVin: 'MAT621094NVP04128',
    monthlyLimitPaise: 2500000, // ₹25,000
    monthlySpentPaise: 1120000, // ₹11,200
    certificateValidUntilIso: '2027-06-30T23:59:59Z',
    autoChargeEnabled: true,
  };
}
