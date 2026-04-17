import { Alert, StyleSheet, Text, View } from 'react-native';

import { BigActionButton } from '../components/BigActionButton';
import { SectionCard } from '../components/SectionCard';
import { useAppStore } from '../hooks/useAppStore';
import { buildDaySummary, buildMonthSummary, getClosureForDay } from '../utils/analytics';
import { formatReadableDate } from '../utils/date';
import { formatCurrency, formatQuantity } from '../utils/format';
import { exportDailyClosurePdf, exportMonthlySummaryPdf } from '../utils/reports';

export function ReportsScreen() {
  const { state, closeDay } = useAppStore();
  const daySummary = buildDaySummary(state);
  const monthlySummary = buildMonthSummary(state);
  const closure = getClosureForDay(state.dayClosures, daySummary.dateKey);

  async function handleCloseDay() {
    closeDay(daySummary.dateKey);
    Alert.alert('Caja cerrada', 'Se guardó el resumen del día para revisión posterior.');
  }

  async function handleExportDaily() {
    const safeClosure = closure ?? {
      ...daySummary,
      generatedAt: new Date().toISOString(),
    };

    await exportDailyClosurePdf(safeClosure);
  }

  async function handleExportMonthly() {
    await exportMonthlySummaryPdf(monthlySummary);
  }

  return (
    <>
      <SectionCard title="Cierre del día" subtitle={formatReadableDate()}>
        <MetricRow label="Total vendido" value={formatCurrency(daySummary.totalSales)} />
        <MetricRow label="Ventas registradas" value={formatQuantity(daySummary.salesCount)} />
        <MetricRow label="Total en caja" value={formatCurrency(daySummary.totalCash)} />
        <BigActionButton label={closure ? 'Actualizar cierre de hoy' : 'Cerrar día'} onPress={handleCloseDay} />
        <BigActionButton label="Exportar cierre en PDF" tone="secondary" onPress={handleExportDaily} />
      </SectionCard>

      <SectionCard title="Reporte mensual" subtitle="Pensado para revisión del contador">
        <MetricRow label="Total del mes" value={formatCurrency(monthlySummary.totalSales)} />
        <MetricRow label="Ventas del mes" value={formatQuantity(monthlySummary.salesCount)} />
        <BigActionButton label="Exportar mes en PDF" tone="secondary" onPress={handleExportMonthly} />

        <View style={styles.topProductsBox}>
          <Text style={styles.topProductsTitle}>Productos más vendidos</Text>
          {monthlySummary.topProducts.length === 0 ? (
            <Text style={styles.emptyText}>Aún no hay suficientes ventas en el mes.</Text>
          ) : (
            monthlySummary.topProducts.slice(0, 5).map((product) => (
              <View key={product.productId} style={styles.topProductRow}>
                <Text style={styles.topProductName}>{product.productName}</Text>
                <Text style={styles.topProductValue}>{formatQuantity(product.quantity)} pzas</Text>
              </View>
            ))
          )}
        </View>
      </SectionCard>
    </>
  );
}

function MetricRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.metricRow}>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  metricRow: {
    minHeight: 66,
    borderRadius: 18,
    backgroundColor: '#f7ecdb',
    paddingHorizontal: 16,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metricLabel: {
    fontSize: 19,
    fontWeight: '700',
    color: '#684f39',
  },
  metricValue: {
    fontSize: 22,
    fontWeight: '900',
    color: '#3d291c',
  },
  topProductsBox: {
    marginTop: 10,
    borderRadius: 22,
    backgroundColor: '#fff8ec',
    padding: 14,
    borderWidth: 1,
    borderColor: '#e7d8bb',
  },
  topProductsTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#3d291c',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 18,
    color: '#7b6248',
  },
  topProductRow: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#eadfc9',
  },
  topProductName: {
    fontSize: 19,
    fontWeight: '700',
    color: '#3d291c',
  },
  topProductValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#b15530',
  },
});