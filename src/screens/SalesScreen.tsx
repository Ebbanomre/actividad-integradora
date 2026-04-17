import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { BigActionButton } from '../components/BigActionButton';
import { SectionCard } from '../components/SectionCard';
import { useAppStore } from '../hooks/useAppStore';
import { SaleItem } from '../types/models';
import { formatReadableDate } from '../utils/date';
import { formatCurrency, formatQuantity } from '../utils/format';

type CartLine = {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
};

export function SalesScreen() {
  const { state, registerSale } = useAppStore();
  const [cart, setCart] = useState<CartLine[]>([]);

  function addProduct(productId: string) {
    const product = state.products.find((item) => item.id === productId);

    if (!product) {
      return;
    }

    setCart((current) => {
      const existing = current.find((item) => item.productId === product.id);

      if (existing) {
        return current.map((item) =>
          item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [
        ...current,
        {
          productId: product.id,
          productName: product.name,
          quantity: 1,
          unitPrice: product.price,
        },
      ];
    });
  }

  function updateQuantity(productId: string, delta: number) {
    setCart((current) =>
      current
        .map((item) =>
          item.productId === productId ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function clearCart() {
    if (cart.length === 0) {
      return;
    }

    Alert.alert('Vaciar libreta', 'Se borrará la venta actual.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Vaciar', style: 'destructive', onPress: () => setCart([]) },
    ]);
  }

  function saveSale() {
    if (cart.length === 0) {
      Alert.alert('Sin productos', 'Agregue productos antes de guardar la venta.');
      return;
    }

    const items: SaleItem[] = cart.map((item) => ({
      ...item,
      subtotal: item.quantity * item.unitPrice,
    }));

    registerSale(items);
    setCart([]);
    Alert.alert('Venta guardada', 'La venta quedó registrada en la libreta y en el resumen del día.');
  }

  const total = cart.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);

  return (
    <>
      <SectionCard title="Libreta de ventas" subtitle={formatReadableDate()}>
        <Text style={styles.helper}>Toque los productos grandes para sumarlos a la venta actual.</Text>
        <View style={styles.productGrid}>
          {state.products.map((product) => (
            <Pressable key={product.id} onPress={() => addProduct(product.id)} style={styles.productButton}>
              <Text style={styles.productButtonName}>{product.name}</Text>
              <Text style={styles.productButtonPrice}>{formatCurrency(product.price)}</Text>
            </Pressable>
          ))}
        </View>
      </SectionCard>

      <SectionCard title="Venta actual" subtitle="Diseño tipo libreta para registrar sin perderse">
        <ScrollView style={styles.ledgerPaper} contentContainerStyle={styles.ledgerContent}>
          {cart.length === 0 ? (
            <Text style={styles.emptyLedger}>La libreta está vacía. Toque un producto para empezar.</Text>
          ) : (
            cart.map((line) => (
              <View key={line.productId} style={styles.ledgerRow}>
                <View style={styles.ledgerNameBox}>
                  <Text style={styles.ledgerName}>{line.productName}</Text>
                  <Text style={styles.ledgerPrice}>{formatCurrency(line.unitPrice)} c/u</Text>
                </View>
                <View style={styles.counterBox}>
                  <Pressable onPress={() => updateQuantity(line.productId, -1)} style={styles.counterButton}>
                    <Text style={styles.counterButtonText}>-</Text>
                  </Pressable>
                  <Text style={styles.counterValue}>{formatQuantity(line.quantity)}</Text>
                  <Pressable onPress={() => updateQuantity(line.productId, 1)} style={styles.counterButton}>
                    <Text style={styles.counterButtonText}>+</Text>
                  </Pressable>
                </View>
                <Text style={styles.lineTotal}>{formatCurrency(line.quantity * line.unitPrice)}</Text>
              </View>
            ))
          )}
        </ScrollView>

        <View style={styles.totalBar}>
          <Text style={styles.totalLabel}>Total de esta venta</Text>
          <Text style={styles.totalValue}>{formatCurrency(total)}</Text>
        </View>

        <BigActionButton label="Guardar venta" onPress={saveSale} />
        <BigActionButton label="Vaciar libreta" tone="secondary" onPress={clearCart} />
      </SectionCard>
    </>
  );
}

const styles = StyleSheet.create({
  helper: {
    fontSize: 18,
    lineHeight: 26,
    color: '#6f5841',
    marginBottom: 12,
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  productButton: {
    width: '48%',
    minHeight: 120,
    borderRadius: 24,
    backgroundColor: '#c86b3c',
    padding: 14,
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  productButtonName: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '900',
    color: '#fffdf9',
  },
  productButtonPrice: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffe6c5',
  },
  ledgerPaper: {
    maxHeight: 360,
    borderRadius: 24,
    backgroundColor: '#fffdf9',
    borderWidth: 1,
    borderColor: '#dfd3bf',
  },
  ledgerContent: {
    padding: 12,
  },
  emptyLedger: {
    fontSize: 20,
    lineHeight: 30,
    color: '#7b6248',
    padding: 10,
  },
  ledgerRow: {
    minHeight: 82,
    borderBottomWidth: 1,
    borderBottomColor: '#e4d9c6',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  ledgerNameBox: {
    flex: 1,
    paddingRight: 10,
  },
  ledgerName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#3d291c',
  },
  ledgerPrice: {
    marginTop: 4,
    fontSize: 15,
    color: '#7b6248',
  },
  counterBox: {
    width: 120,
    minHeight: 52,
    borderRadius: 18,
    backgroundColor: '#f3ead7',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: 8,
    marginRight: 10,
  },
  counterButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#c86b3c',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterButtonText: {
    fontSize: 22,
    color: '#fffdf9',
    fontWeight: '800',
  },
  counterValue: {
    fontSize: 22,
    fontWeight: '900',
    color: '#3d291c',
  },
  lineTotal: {
    width: 92,
    textAlign: 'right',
    fontSize: 18,
    fontWeight: '900',
    color: '#3d291c',
  },
  totalBar: {
    marginTop: 16,
    marginBottom: 8,
    borderRadius: 20,
    backgroundColor: '#3d291c',
    padding: 16,
  },
  totalLabel: {
    fontSize: 18,
    color: '#f3dfbd',
    fontWeight: '700',
  },
  totalValue: {
    marginTop: 6,
    fontSize: 34,
    color: '#fff9ef',
    fontWeight: '900',
  },
});