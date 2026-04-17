import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

import { DayClosure, TopProduct } from '../types/models';
import { formatReadableDate, formatReadableMonth } from './date';
import { formatCurrency, formatQuantity } from './format';

type MonthlySummary = {
  label: string;
  totalSales: number;
  salesCount: number;
  topProducts: TopProduct[];
};

function baseDocument(title: string, subtitle: string, body: string) {
  return `
    <html>
      <head>
        <meta charset="utf-8" />
        <style>
          body { font-family: Helvetica, Arial, sans-serif; padding: 24px; color: #2d2a25; }
          h1 { font-size: 24px; margin-bottom: 6px; }
          h2 { font-size: 16px; margin-top: 0; color: #7b6248; }
          table { width: 100%; border-collapse: collapse; margin-top: 18px; }
          th, td { border-bottom: 1px solid #d8cfbf; padding: 10px; text-align: left; font-size: 12px; }
          .chip { display: inline-block; padding: 6px 10px; border-radius: 999px; background: #f3ead7; margin-right: 8px; margin-bottom: 8px; }
          .summary { margin-top: 16px; }
        </style>
      </head>
      <body>
        <h1>${title}</h1>
        <h2>${subtitle}</h2>
        ${body}
      </body>
    </html>
  `;
}

function topProductsTable(topProducts: TopProduct[]) {
  const rows = topProducts
    .map(
      (product) => `
        <tr>
          <td>${product.productName}</td>
          <td>${formatQuantity(product.quantity)}</td>
          <td>${formatCurrency(product.total)}</td>
        </tr>
      `,
    )
    .join('');

  return `
    <table>
      <thead>
        <tr>
          <th>Producto</th>
          <th>Piezas vendidas</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        ${rows || '<tr><td colspan="3">Sin ventas registradas.</td></tr>'}
      </tbody>
    </table>
  `;
}

export async function exportDailyClosurePdf(closure: DayClosure) {
  const body = `
    <div class="summary">
      <span class="chip">Ventas: ${closure.salesCount}</span>
      <span class="chip">Caja: ${formatCurrency(closure.totalCash)}</span>
      <span class="chip">Total vendido: ${formatCurrency(closure.totalSales)}</span>
    </div>
    ${topProductsTable(closure.topProducts)}
  `;

  const file = await Print.printToFileAsync({
    html: baseDocument('Cierre diario', formatReadableDate(closure.dateKey), body),
  });

  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(file.uri, {
      mimeType: 'application/pdf',
      dialogTitle: 'Compartir cierre diario',
    });
  }

  return file.uri;
}

export async function exportMonthlySummaryPdf(summary: MonthlySummary) {
  const body = `
    <div class="summary">
      <span class="chip">Ventas del mes: ${summary.salesCount}</span>
      <span class="chip">Total del mes: ${formatCurrency(summary.totalSales)}</span>
    </div>
    ${topProductsTable(summary.topProducts)}
  `;

  const file = await Print.printToFileAsync({
    html: baseDocument('Reporte mensual', formatReadableMonth(new Date()), body),
  });

  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(file.uri, {
      mimeType: 'application/pdf',
      dialogTitle: 'Compartir reporte mensual',
    });
  }

  return file.uri;
}