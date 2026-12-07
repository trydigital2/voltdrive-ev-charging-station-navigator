import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../theme';
import {
  OcppChargerDiagnostic,
  evaluateOcppChargerHealth,
  getSampleOcppDiagnostic,
} from '../utils/ocppTelemetryEngine';

export const OcppDiagnosticsCard: React.FC = () => {
  const [diag, setDiag] = useState<OcppChargerDiagnostic>(getSampleOcppDiagnostic());
  const report = evaluateOcppChargerHealth(diag);

  const handleSendHeartbeat = () => {
    const jitter = Math.floor(80 + Math.random() * 160);
    setDiag((prev) => ({ ...prev, lastHeartbeatLatencyMs: jitter }));
    Alert.alert('OCPP BootNotification / Heartbeat', `ACK received in ${jitter}ms (${diag.ocppProtocol}).`);
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{diag.ocppProtocol} • {report.health}</Text>
        </View>
        <Text style={styles.cpText}>{diag.chargePointId}</Text>
      </View>

      <Text style={styles.title}>OCPP Charger Telemetry & Grid Health</Text>
      <Text style={styles.subtitle}>Firmware {diag.firmwareVersion} • Heartbeat {diag.lastHeartbeatLatencyMs}ms</Text>

      <View style={styles.metricsRow}>
        <View style={styles.metricCell}>
          <Text style={styles.metricLabel}>Phase Imbalance</Text>
          <Text style={styles.metricValue}>{report.phaseImbalancePercent}%</Text>
        </View>
        <View style={styles.metricCell}>
          <Text style={styles.metricLabel}>Cabinet Temp</Text>
          <Text style={styles.metricValue}>{diag.internalCabinTempC}°C</Text>
        </View>
        <View style={styles.metricCell}>
          <Text style={styles.metricLabel}>Uptime Score</Text>
          <Text style={[styles.metricValue, { color: colors.primaryLight }]}>{report.uptimeScore}%</Text>
        </View>
      </View>

      <View style={styles.notesBox}>
        {report.diagnosticNotes.map((note, idx) => (
          <Text key={idx} style={styles.noteText}>• {note}</Text>
        ))}
      </View>

      <TouchableOpacity style={styles.pingBtn} onPress={handleSendHeartbeat} activeOpacity={0.8}>
        <Text style={styles.pingBtnText}>Ping OCPP Heartbeat Frame</Text>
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
  cpText: {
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
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.surfaceSecondary,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
  },
  metricCell: {
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 9,
    color: colors.textMuted,
    textTransform: 'uppercase',
  },
  metricValue: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginTop: 2,
  },
  notesBox: {
    backgroundColor: '#0B0F19',
    padding: spacing.sm,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
  },
  noteText: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  pingBtn: {
    backgroundColor: colors.primaryDark,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  pingBtnText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
});
