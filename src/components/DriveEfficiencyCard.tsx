import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../theme';
import {
  evaluateDriveEfficiency,
  getSampleTripEfficiency,
} from '../utils/driveEfficiencyEngine';

export const DriveEfficiencyCard: React.FC = () => {
  const trip = getSampleTripEfficiency();
  const result = evaluateDriveEfficiency(trip);

  const handleShareScore = () => {
    Alert.alert(
      'Eco Drive Telemetry',
      `Score: ${result.ecoDriverScore}/100 (${result.efficiencyGrade}) • ${result.efficiencyWhPerKm} Wh/km.`
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>🌿 ECO DRIVE TELEMETRY</Text>
        </View>
        <Text style={styles.gradeText}>{result.efficiencyGrade}</Text>
      </View>

      <Text style={styles.title}>Regen Braking & Wh/km Efficiency</Text>
      <Text style={styles.subtitle}>Last Trip: {trip.tripDistanceKm} km @ {trip.averageSpeedKmh} km/h avg</Text>

      <View style={styles.metricsRow}>
        <View style={styles.metricCol}>
          <Text style={styles.metricLabel}>Eco Score</Text>
          <Text style={[styles.metricVal, { color: colors.primaryLight }]}>{result.ecoDriverScore}/100</Text>
        </View>
        <View style={styles.metricCol}>
          <Text style={styles.metricLabel}>Consumption</Text>
          <Text style={styles.metricVal}>{result.efficiencyWhPerKm} Wh/km</Text>
        </View>
        <View style={styles.metricCol}>
          <Text style={styles.metricLabel}>Regen Gain</Text>
          <Text style={[styles.metricVal, { color: colors.accent }]}>{result.regenRecoveryRatioPercent}%</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.shareBtn} onPress={handleShareScore} activeOpacity={0.8}>
        <Text style={styles.shareBtnText}>Inspect Regen Braking Telemetry</Text>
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
  gradeText: {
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
  shareBtn: {
    backgroundColor: colors.primaryDark,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  shareBtnText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
});
