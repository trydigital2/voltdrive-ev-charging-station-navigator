import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../theme';
import {
  calculateHubQueueAndLoadBalance,
  getSampleHubBays,
} from '../utils/queueLoadBalancerEngine';

export const QueueLoadBalanceCard: React.FC = () => {
  const bays = getSampleHubBays();
  const result = calculateHubQueueAndLoadBalance(bays, 240);

  const handleJoinQueue = () => {
    Alert.alert(
      'Smart Bay Assigned ⚡',
      `Assigned ${result.recommendedBayId} (Estimated wait: ${result.estimatedWaitMinutes} mins, Mode: ${result.loadBalanceMode}).`
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>⚖️ HUB LOAD BALANCER</Text>
        </View>
        <Text style={styles.modeText}>{result.loadBalanceMode.replace('_', ' ')}</Text>
      </View>

      <Text style={styles.title}>Live Charger Queue & Grid Sharing</Text>
      <Text style={styles.subtitle}>
        Grid Draw: {result.activeAllocatedKw} / {result.stationMaxGridKw} kW • Wait: {result.estimatedWaitMinutes}m
      </Text>

      <View style={styles.bayList}>
        {bays.map((b) => (
          <View key={b.bayId} style={styles.bayRow}>
            <Text style={styles.bayId}>{b.bayId} ({b.maxKw}kW)</Text>
            <Text style={[styles.bayState, { color: b.isOccupied ? colors.warning : colors.primaryLight }]}>
              {b.isOccupied ? `Busy (${b.remainingMinutesTo80Percent}m left)` : 'AVAILABLE'}
            </Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.joinBtn} onPress={handleJoinQueue} activeOpacity={0.8}>
        <Text style={styles.joinBtnText}>Assign Optimal Bay ({result.recommendedBayId})</Text>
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
  modeText: {
    fontSize: 10,
    color: colors.accent,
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
  bayList: {
    gap: 6,
    marginBottom: spacing.md,
  },
  bayRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.surfaceSecondary,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
  },
  bayId: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  bayState: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
  joinBtn: {
    backgroundColor: colors.primaryDark,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  joinBtnText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
});
