import { buildDaySummary, buildMonthSummary } from '../src/utils/analytics';
import { AppState } from '../src/types/models';

const sampleState: AppState = {
  products: [
    {
      id: 'prod-1',
      name: 'Pan dulce',
      price: 14,
      createdAt: '2026-04-17T10:00:00.000Z',
      updatedAt: '2026-04-17T10:00:00.000Z',
    },
    {
      id: 'prod-2',
      name: 'Leche',
      price: 28,
      createdAt: '2026-04-17T10:00:00.000Z',
      updatedAt: '2026-04-17T10:00:00.000Z',
    },
  ],
  sales: [
    {
      id: 'sale-1',
      createdAt: '2026-04-17T10:00:00.000Z',
      total: 42,
      items: [
        {
          productId: 'prod-1',
          productName: 'Pan dulce',
          quantity: 1,
          unitPrice: 14,
          subtotal: 14,
        },
        {
          productId: 'prod-2',
          productName: 'Leche',
          quantity: 1,
          unitPrice: 28,
          subtotal: 28,
        },
      ],
    },
    {
      id: 'sale-2',
      createdAt: '2026-04-17T12:00:00.000Z',
      total: 28,
      items: [
        {
          productId: 'prod-2',
          productName: 'Leche',
          quantity: 1,
          unitPrice: 28,
          subtotal: 28,
        },
      ],
    },
    {
      id: 'sale-3',
      createdAt: '2026-03-10T12:00:00.000Z',
      total: 14,
      items: [
        {
          productId: 'prod-1',
          productName: 'Pan dulce',
          quantity: 1,
          unitPrice: 14,
          subtotal: 14,
        },
      ],
    },
  ],
  dayClosures: [],
};

describe('analytics summaries', () => {
  it('builds the correct daily summary', () => {
    const summary = buildDaySummary(sampleState, '2026-04-17');

    expect(summary.totalSales).toBe(70);
    expect(summary.totalCash).toBe(70);
    expect(summary.salesCount).toBe(2);
    expect(summary.topProducts[0]).toMatchObject({
      productId: 'prod-2',
      productName: 'Leche',
      quantity: 2,
      total: 56,
    });
  });

  it('builds the correct monthly summary', () => {
    const summary = buildMonthSummary(sampleState, new Date('2026-04-17T00:00:00.000Z'));

    expect(summary.totalSales).toBe(70);
    expect(summary.salesCount).toBe(2);
    expect(summary.topProducts).toHaveLength(2);
    expect(summary.topProducts[1]).toMatchObject({
      productId: 'prod-1',
      quantity: 1,
      total: 14,
    });
  });
});