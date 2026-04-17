import { AppState, DayClosure, Sale, TopProduct } from '../types/models';
import { getDateKey, isSameMonth } from './date';

type Summary = {
  dateKey: string;
  totalSales: number;
  totalCash: number;
  salesCount: number;
  topProducts: TopProduct[];
};

export function getSalesForDay(sales: Sale[], dateKey = getDateKey()) {
  return sales.filter((sale) => getDateKey(sale.createdAt) === dateKey);
}

export function getSalesForMonth(sales: Sale[], monthDate = new Date()) {
  return sales.filter((sale) => isSameMonth(sale.createdAt, monthDate));
}

function computeTopProducts(sales: Sale[]) {
  const productMap = new Map<string, TopProduct>();

  sales.forEach((sale) => {
    sale.items.forEach((item) => {
      const current = productMap.get(item.productId);

      if (current) {
        current.quantity += item.quantity;
        current.total += item.subtotal;
        return;
      }

      productMap.set(item.productId, {
        productId: item.productId,
        productName: item.productName,
        quantity: item.quantity,
        total: item.subtotal,
      });
    });
  });

  return [...productMap.values()].sort((left, right) => right.quantity - left.quantity);
}

export function buildDaySummary(state: AppState, dateKey = getDateKey()): Summary {
  const sales = getSalesForDay(state.sales, dateKey);
  const totalSales = sales.reduce((sum, sale) => sum + sale.total, 0);

  return {
    dateKey,
    totalSales,
    totalCash: totalSales,
    salesCount: sales.length,
    topProducts: computeTopProducts(sales).slice(0, 5),
  };
}

export function buildMonthSummary(state: AppState, monthDate = new Date()) {
  const sales = getSalesForMonth(state.sales, monthDate);
  const totalSales = sales.reduce((sum, sale) => sum + sale.total, 0);

  return {
    label: new Intl.DateTimeFormat('es-MX', {
      month: 'long',
      year: 'numeric',
    }).format(monthDate),
    totalSales,
    salesCount: sales.length,
    topProducts: computeTopProducts(sales).slice(0, 10),
  };
}

export function getClosureForDay(closures: DayClosure[], dateKey = getDateKey()) {
  return closures.find((closure) => closure.dateKey === dateKey);
}