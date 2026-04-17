import { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppStore } from './hooks/useAppStore';
import { DashboardScreen } from './screens/DashboardScreen';
import { ProductsScreen } from './screens/ProductsScreen';
import { ReportsScreen } from './screens/ReportsScreen';
import { SalesScreen } from './screens/SalesScreen';

type TabKey = 'inicio' | 'ventas' | 'productos' | 'reportes';

const tabs: { key: TabKey; label: string }[] = [
  { key: 'inicio', label: 'Inicio' },
  { key: 'ventas', label: 'Libreta' },
  { key: 'productos', label: 'Productos' },
  { key: 'reportes', label: 'Reportes' },
];

export function MainShell() {
  const [activeTab, setActiveTab] = useState<TabKey>('inicio');
  const { isHydrated } = useAppStore();

  if (!isHydrated) {
    return (
      <SafeAreaView style={styles.loadingScreen}>
        <ActivityIndicator size="large" color="#c86b3c" />
        <Text style={styles.loadingText}>Preparando la libreta de Doña Carmen...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>Cooperativa</Text>
        <Text style={styles.title}>Doña Carmen</Text>
        <Text style={styles.subtitle}>Pantallas grandes, pasos simples y reportes listos para compartir.</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {activeTab === 'inicio' ? <DashboardScreen onOpenSales={() => setActiveTab('ventas')} /> : null}
        {activeTab === 'ventas' ? <SalesScreen /> : null}
        {activeTab === 'productos' ? <ProductsScreen /> : null}
        {activeTab === 'reportes' ? <ReportsScreen /> : null}
      </ScrollView>

      <View style={styles.tabBar}>
        {tabs.map((tab) => {
          const selected = tab.key === activeTab;

          return (
            <Pressable
              key={tab.key}
              accessibilityRole="tab"
              onPress={() => setActiveTab(tab.key)}
              style={[styles.tabButton, selected && styles.tabButtonActive]}
            >
              <Text style={[styles.tabLabel, selected && styles.tabLabelActive]}>{tab.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f8f1e6',
  },
  loadingScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f1e6',
    padding: 24,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 22,
    fontWeight: '700',
    color: '#493526',
    textAlign: 'center',
  },
  hero: {
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 12,
    backgroundColor: '#f2e1c2',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  eyebrow: {
    fontSize: 18,
    fontWeight: '700',
    color: '#7b6248',
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    color: '#3d291c',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 18,
    lineHeight: 26,
    color: '#684f39',
  },
  content: {
    padding: 16,
    paddingBottom: 110,
  },
  tabBar: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 14,
    backgroundColor: '#fff8ec',
    borderRadius: 24,
    padding: 8,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#e7d8bb',
  },
  tabButton: {
    flex: 1,
    minHeight: 56,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabButtonActive: {
    backgroundColor: '#c86b3c',
  },
  tabLabel: {
    fontSize: 18,
    fontWeight: '800',
    color: '#6d5843',
  },
  tabLabelActive: {
    color: '#fffdf9',
  },
});