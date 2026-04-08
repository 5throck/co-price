import * as XLSX from 'xlsx';
import { SimulationState, MonthlyData } from './types';

// ─── Helpers ───────────────────────────────────────────────────────────────

type CellObject = { t: string; v: number | string; z?: string };

function numCell(v: number, fmt = '#,##0'): CellObject {
  return { t: 'n', v, z: fmt };
}

function pctCell(v: number): CellObject {
  return { t: 'n', v: v / 100, z: '0.0%' };
}

function setColWidths(ws: XLSX.WorkSheet, widths: number[]) {
  ws['!cols'] = widths.map(w => ({ wch: w }));
}

function buildSheet(headers: string[], rows: (CellObject | string | number)[][]): XLSX.WorkSheet {
  const headerRow = headers.map(h => ({ t: 's', v: h }));
  const allRows = [headerRow, ...rows.map(row =>
    row.map(cell =>
      typeof cell === 'object' ? cell : { t: typeof cell === 'number' ? 'n' : 's', v: cell }
    )
  )];
  const ws: XLSX.WorkSheet = {};
  allRows.forEach((row, r) => {
    row.forEach((cell, c) => {
      const addr = XLSX.utils.encode_cell({ r, c });
      ws[addr] = cell;
    });
  });
  ws['!ref'] = XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: allRows.length - 1, c: headers.length - 1 } });
  return ws;
}

// ─── Excel Export ──────────────────────────────────────────────────────────

/**
 * Exports simulation results to a professional multi-sheet Excel workbook.
 * Sheets: Overview, Monthly Projections, Annual Summary, Channel Analysis, Product Summary
 */
export function exportToExcel(state: SimulationState, results: MonthlyData[]) {
  if (!results.length) return;

  const wb = XLSX.utils.book_new();
  const projectName = state.project?.name || 'Report';
  const currency = state.currency?.symbol || '₩';
  const fmt = `${currency}#,##0`;

  // ── 1. Overview Sheet ──────────────────────────────────────────────────
  const totalRevenue = results.reduce((a, r) => a + r.revenue, 0);
  const totalOP = results.reduce((a, r) => a + r.operatingProfit, 0);
  const totalQty = results.reduce((a, r) => a + r.qty, 0);
  const avgMargin = results.reduce((a, r) => a + r.margin, 0) / results.length;

  const overviewData: (CellObject | string)[][] = [
    ['AIG Pricing Mgmt Simulation', ''],
    ['Project', projectName],
    ['Industry', state.project?.industry || 'N/A'],
    ['Generated', new Date().toLocaleDateString()],
    ['Simulation Horizon (months)', results.length],
    ['', ''],
    ['── Consolidated Summary ──', ''],
    ['Total Revenue', numCell(totalRevenue, fmt)],
    ['Total Operating Profit', numCell(totalOP, fmt)],
    ['Total Sales Volume (Units)', numCell(totalQty, '#,##0')],
    ['Average Operating Margin', pctCell(avgMargin * 100)],
    ['', ''],
    ['── Products ──', ''],
    ['Count', state.products?.length ?? 0],
    ['── Channels ──', ''],
    ['Active Channels', (state.config?.channels ?? []).filter(c => c.enabled).length],
  ];

  const wsOverview = buildSheet(['Metric', 'Value'], overviewData);
  setColWidths(wsOverview, [36, 22]);
  XLSX.utils.book_append_sheet(wb, wsOverview, 'Overview');

  // ── 2. Monthly Projections Sheet ──────────────────────────────────────
  const monthlyHeaders = ['Year', 'Month', 'Period', 'Units', 'Revenue', 'COGS', 'Gross Profit', 'GP Margin %', 'SG&A', 'Op. Profit', 'OP Margin %'];
  const monthlyRows = results.map(r => {
    const cogs = r.totalCost - r.sgaLabor - r.sgaFixed - r.sgaVariable - r.sgaChannelCommission;
    const grossProfit = r.revenue - cogs;
    const gpMargin = r.revenue > 0 ? grossProfit / r.revenue : 0;
    const sga = r.sgaLabor + r.sgaFixed + r.sgaVariable + r.sgaChannelCommission;
    return [
      r.year,
      r.month,
      `Y${r.year}-M${String(r.month).padStart(2, '0')}`,
      numCell(r.qty, '#,##0'),
      numCell(r.revenue, fmt),
      numCell(cogs, fmt),
      numCell(grossProfit, fmt),
      { t: 'n', v: gpMargin, z: '0.0%' } as CellObject,
      numCell(sga, fmt),
      numCell(r.operatingProfit, fmt),
      { t: 'n', v: r.margin, z: '0.0%' } as CellObject,
    ];
  });

  const wsMonthly = buildSheet(monthlyHeaders, monthlyRows);
  setColWidths(wsMonthly, [6, 6, 10, 12, 18, 18, 18, 12, 18, 18, 12]);
  XLSX.utils.book_append_sheet(wb, wsMonthly, 'Monthly Projections');

  // ── 3. Annual Summary Sheet ────────────────────────────────────────────
  const years = [...new Set(results.map(r => r.year))].sort();
  const annualHeaders = ['Year', 'Units', 'Revenue', 'COGS', 'Gross Profit', 'GP Margin %', 'SG&A', 'Op. Profit', 'OP Margin %', 'YoY Rev Growth'];

  let prevRevenue = 0;
  const annualRows = years.map(yr => {
    const yr_data = results.filter(r => r.year === yr);
    const rev = yr_data.reduce((a, r) => a + r.revenue, 0);
    const cogs_sum = yr_data.reduce((a, r) => a + (r.totalCost - r.sgaLabor - r.sgaFixed - r.sgaVariable - r.sgaChannelCommission), 0);
    const gp = rev - cogs_sum;
    const sga_sum = yr_data.reduce((a, r) => a + r.sgaLabor + r.sgaFixed + r.sgaVariable + r.sgaChannelCommission, 0);
    const op = yr_data.reduce((a, r) => a + r.operatingProfit, 0);
    const qty_sum = yr_data.reduce((a, r) => a + r.qty, 0);
    const yoy = prevRevenue > 0 ? (rev - prevRevenue) / prevRevenue : 0;
    prevRevenue = rev;
    return [
      `Year ${yr}`,
      numCell(qty_sum, '#,##0'),
      numCell(rev, fmt),
      numCell(cogs_sum, fmt),
      numCell(gp, fmt),
      { t: 'n', v: rev > 0 ? gp / rev : 0, z: '0.0%' } as CellObject,
      numCell(sga_sum, fmt),
      numCell(op, fmt),
      { t: 'n', v: rev > 0 ? op / rev : 0, z: '0.0%' } as CellObject,
      { t: 'n', v: yoy, z: '0.0%' } as CellObject,
    ];
  });

  const wsAnnual = buildSheet(annualHeaders, annualRows);
  setColWidths(wsAnnual, [10, 12, 18, 18, 18, 12, 18, 18, 12, 14]);
  XLSX.utils.book_append_sheet(wb, wsAnnual, 'Annual Summary');

  // ── 4. Channel Analysis Sheet ─────────────────────────────────────────
  const channels = (state.config?.channels ?? []).filter(c => c.enabled);
  if (channels.length > 0) {
    const chHeaders = ['Channel', 'Supply Rate %', 'Commission %', 'Net Retention %'];
    const chRows = channels.map(ch => [
      ch.name,
      pctCell(ch.supplyRate * 100),
      pctCell((ch.commissionRate ?? 0) * 100),
      pctCell((ch.supplyRate - (ch.commissionRate ?? 0)) * 100),
    ]);
    const wsChannel = buildSheet(chHeaders, chRows);
    setColWidths(wsChannel, [24, 16, 16, 18]);
    XLSX.utils.book_append_sheet(wb, wsChannel, 'Channel Analysis');
  }

  // ── 5. Product Summary Sheet ──────────────────────────────────────────
  const products = state.products ?? [];
  if (products.length > 0) {
    const prodHeaders = ['Product', 'Launch Year', 'EOL Year', 'Multiplier', 'Base Target Qty'];
    const prodRows = products.map(p => [
      p.name,
      p.launchYear ?? 1,
      p.discontinueYear ?? state.config?.simulationYears ?? 5,
      numCell(p.multiplier ?? 0, '0.00'),
      numCell(p.yearlyTargetQty ?? 0, '#,##0'),
    ]);
    const wsProducts = buildSheet(prodHeaders, prodRows);
    setColWidths(wsProducts, [28, 12, 10, 12, 18]);
    XLSX.utils.book_append_sheet(wb, wsProducts, 'Product Summary');
  }

  // ── Write & Download ───────────────────────────────────────────────────
  XLSX.writeFile(wb, `AIG_Simulation_${projectName.replace(/[^a-zA-Z0-9가-힣]/g, '_')}.xlsx`);
}

