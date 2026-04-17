import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useAppStore } from '../hooks/useAppStore';
import { buildDaySummary, buildMonthSummary } from '../utils/analytics';
import { formatReadableDate } from '../utils/date';
import { formatCurrency, formatQuantity } from '../utils/format';
import { BigActionButton } from '../components/BigActionButton';
import { SectionCard } from '../components/SectionCard';

type Props = {
  onOpenSales: () => void;
};

export function DashboardScreen({ onOpenSales }: Props) {
  const { state } = useAppStore();
  const day = buildDaySummary(state);
  const month = buildMonthSummary(state);

  return (
    <>
      <SectionCard title="Resumen de hoy" subtitle={formatReadableDate()}>
        <View style={styles.metricsRow}>
          <Metric label="Vendió hoy" value={formatCurrency(day.totalSales)} />
          <Metric label="En caja" value={formatCurrency(day.totalCash)} />
        </View>
        <View style={styles.metricsRow}>
          <Metric label="Ventas hechas" value={formatQuantity(day.salesCount)} />
          <Metric label="Lo que más sale" value={day.topProducts[0]?.productName ?? 'Sin datos'} />
        </View>
        <BigActionButton label="Abrir libreta de ventas" onPress={onOpenSales} />
      </SectionCard>

      <SectionCard title="Qué se vende más" subtitle="Así puede ver rápido lo que se movió hoy">
        {day.topProducts.length === 0 ? (
          <Text style={styles.emptyText}>Todavía no hay ventas registradas en el día.</Text>
        ) : (
          day.topProducts.map((product) => (
            <Pressable key={product.productId} style={styles.rankRow}>
              <View>
                <Text style={styles.rankName}>{product.productName}</Text>
                <Text style={styles.rankMeta}>{formatQuantity(product.quantity)} piezas</Text>
              </View>
              <Text style={styles.rankValue}>{formatCurrency(product.total)}</Text>
            </Pressable>
          ))
        )}
      </SectionCard>

      <SectionCard title="Mes actual" subtitle="Vista pensada para compartir con el contador">
        <View style={styles.monthHighlight}>
          <Text style={styles.monthTitle}>{month.label}</Text>
          <Text style={styles.monthValue}>{formatCurrency(month.totalSales)}</Text>
          <Text style={styles.monthCaption}>{formatQuantity(month.salesCount)} ventas acumuladas</Text>
        </View>
      </SectionCard>
    </>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.metricCard}>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  metricsRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  metricCard: {
    flex: 1,
    minHeight: 110,
    borderRadius: 22,
    backgroundColor: '#f7ecdb',
    padding: 14,
    marginRight: 10,
    justifyContent: 'space-between',
  },
  metricLabel: {
    fontSize: 16,
    color: '#7d644d',
    fontWeight: '700',
  },
  metricValue: {
    fontSize: 25,
    color: '#3d291c',
    fontWeight: '900',
  },
  emptyText: {
    fontSize: 18,
    color: '#7b6248',
  },
  rankRow: {
    minHeight: 70,
    borderRadius: 18,
    padding: 14,
    backgroundColor: '#f7ecdb',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  rankName: {
    fontSize: 21,
    fontWeight: '800',
    color: '#3d291c',
  },
  rankMeta: {
    marginTop: 4,
    fontSize: 16,
    color: '#7b6248',
  },
  rankValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#b15530',
  },
  monthHighlight: {
    borderRadius: 22,
    backgroundColor: '#3d291c',
    padding: 18,
  },
  monthTitle: {
    fontSize: 19,
    color: '#f2e4cd',
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  monthValue: {
    marginTop: 8,
    fontSize: 34,
    color: '#fff8ec',
    fontWeight: '900',
  },
  monthCaption: {
    marginTop: 6,
    fontSize: 17,
    color: '#f2d8aa',
  },
});