import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../theme';
import { calculateCarbonOffsetLedger } from '../utils/carbonCreditEngine';

export const CarbonOffsetTrackerCard: React.FC = () => {
  const [redeemed, setRedeemed] = useState(false);
  const ledger = calculateCarbonOffsetLedger(240, 80, 7.0);

  const handleClaimCredits = () => {
    setRedeemed(true);
    Alert.alert(
      'Carbon Credits Credited 🌱',
      `Converted ${ledger.carbonCreditsEarned} verified Green Credits into ₹${(ledger.creditCashValuePaise / 100).toFixed(0)} charging wallet balance.`
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>🌱 SOLAR MICROGRID CARBON LEDGER</Text>
        </View>
        <Text style={styles.creditsText}>{ledger.carbonCreditsEarned} Credits</Text>
      </View>

      <Text style={styles.title}>EV Green Miles & Carbon Offset</Text>
      <Text style={styles.subtitle}>
        {ledger.totalSolarKwhCharged} kWh solar-backed • {ledger.iceEquivalentDistanceKm} clean km driven
      </Text>

      <View style={styles.statsRow}>
        <View style={styles.statCol}>
          <Text style={styles.statLabel}>Net CO2 Saved</Text>
          <Text style={[styles.statVal, { color: colors.primaryLight }]}>{ledger.co2AvoidedKg} kg</Text>
        </View>
        <View style={styles.statCol}>
          <Text style={styles.statLabel}>Wallet Value</Text>
          <Text style={styles.statVal}>₹{(ledger.creditCashValuePaise / 100).toFixed(0)}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.claimBtn, redeemed && styles.claimBtnDone]}
        disabled={redeemed}
        onPress={handleClaimCredits}
        activeOpacity={0.8}
      >
        <Text style={styles.claimBtnText}>
          {redeemed ? '✓ Credits Added to Wallet' : 'Redeem Carbon Credits to Wallet'}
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
  creditsText: {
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
  claimBtn: {
    backgroundColor: colors.primaryDark,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  claimBtnDone: {
    backgroundColor: '#064E3B',
  },
  claimBtnText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
});
