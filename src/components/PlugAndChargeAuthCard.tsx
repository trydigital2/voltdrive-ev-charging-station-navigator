import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../theme';
import {
  getSampleFleetAuthToken,
  validateFleetAuthorization,
} from '../utils/plugAndChargeEngine';

export const PlugAndChargeAuthCard: React.FC = () => {
  const [token, setToken] = useState(getSampleFleetAuthToken());
  const validation = validateFleetAuthorization(token, 45000, 'ISO_15118_PLUG_AND_CHARGE');

  const handleToggleAutoCharge = () => {
    setToken((prev) => ({ ...prev, autoChargeEnabled: !prev.autoChargeEnabled }));
    Alert.alert('Plug & Charge Updated', `ISO 15118 AutoCharge ${!token.autoChargeEnabled ? 'Enabled' : 'Paused'}.`);
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>🔐 ISO 15118 PLUG & CHARGE</Text>
        </View>
        <Text style={styles.emaidText}>{token.emaid}</Text>
      </View>

      <Text style={styles.title}>Fleet RFID & AutoCharge Contract</Text>
      <Text style={styles.subtitle}>VIN: {token.fleetVehicleVin} • {token.driverName}</Text>

      <View style={styles.statsRow}>
        <View style={styles.statCol}>
          <Text style={styles.statLabel}>Remaining Credit</Text>
          <Text style={[styles.statVal, { color: colors.primaryLight }]}>
            ₹{(validation.remainingAllowancePaise / 100).toFixed(0)}
          </Text>
        </View>
        <View style={styles.statCol}>
          <Text style={styles.statLabel}>RFID Tag</Text>
          <Text style={styles.statVal}>{token.rfidTagUid.slice(0, 11)}...</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.authBtn} onPress={handleToggleAutoCharge} activeOpacity={0.8}>
        <Text style={styles.authBtnText}>
          {token.autoChargeEnabled ? '✓ AutoCharge Armed (Tap to Pause)' : 'Arm ISO 15118 AutoCharge'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.base,
    marginVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  badge: {
    backgroundColor: '#064E3B',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    color: '#34D399',
  },
  emaidText: {
    fontSize: typography.fontSize.xs,
    color: colors.textMuted,
  },
  title: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginTop: spacing.xs,
  },
  subtitle: {
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.surfaceSecondary,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
  },
  statCol: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 9,
    color: colors.textMuted,
    textTransform: 'uppercase',
  },
  statVal: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginTop: 2,
  },
  authBtn: {
    backgroundColor: colors.primaryDark,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  authBtnText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
});
