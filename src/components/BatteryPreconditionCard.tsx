import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../theme';
import { calculateBatteryPreconditioning } from '../utils/thermalPreconditioningEngine';

export const BatteryPreconditionCard: React.FC = () => {
  const [heatingActive, setHeatingActive] = useState(false);
  const plan = calculateBatteryPreconditioning(8, 11, 380);

  const handleTogglePrecondition = () => {
    setHeatingActive(!heatingActive);
    Alert.alert(
      heatingActive ? 'PTC Heater Paused' : 'Thermal Preconditioning Active 🔥',
      heatingActive
        ? 'Pack thermal prep stopped.'
        : `Warming battery from ${plan.currentPackTempC}°C to ${plan.optimalFastChargeTempC}°C (${plan.leadTimeMinutes} mins). Fast-charge peak speed boosted +${plan.maxChargeSpeedBoostPercent}%.`
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>🔥 THERMAL PRECONDITIONING</Text>
        </View>
        <Text style={styles.tempText}>{plan.currentPackTempC}°C → {plan.optimalFastChargeTempC}°C</Text>
      </View>

      <Text style={styles.title}>En-Route DC Fast-Charge Pack Prep</Text>
      <Text style={styles.subtitle}>
        Boosts cold-weather charging speed by +{plan.maxChargeSpeedBoostPercent}% upon arrival
      </Text>

      <View style={styles.metricsRow}>
        <View style={styles.metricCol}>
          <Text style={styles.metricLabel}>Lead Time</Text>
          <Text style={styles.metricVal}>{plan.leadTimeMinutes} mins</Text>
        </View>
        <View style={styles.metricCol}>
          <Text style={styles.metricLabel}>PTC Draw</Text>
          <Text style={styles.metricVal}>{plan.heatingEnergyRequiredKwh} kWh</Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.prepBtn, heatingActive && styles.prepBtnActive]}
        onPress={handleTogglePrecondition}
        activeOpacity={0.8}
      >
        <Text style={styles.prepBtnText}>
          {heatingActive ? '● Preconditioning Pack (5.5kW PTC)' : 'Start Battery Preconditioning'}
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
    backgroundColor: '#422006',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    color: '#FBBF24',
  },
  tempText: {
    fontSize: typography.fontSize.xs,
    color: colors.primaryLight,
    fontWeight: typography.fontWeight.bold,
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
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.surfaceSecondary,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
  },
  metricCol: {
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 9,
    color: colors.textMuted,
    textTransform: 'uppercase',
  },
  metricVal: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginTop: 2,
  },
  prepBtn: {
    backgroundColor: colors.primaryDark,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  prepBtnActive: {
    backgroundColor: '#D97706',
  },
  prepBtnText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
});
