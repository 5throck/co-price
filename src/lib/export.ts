import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { SimulationState, MonthlyData } from './types';

/**
 * Exports simulation results to a professional Excel workbook.
 */
export function exportToExcel(state: SimulationState, results: MonthlyData[]) {
  const wb = XLSX.utils.book_new();

  // 1. Summary Sheet
  const summaryData = [
    ["AIG Pricing Mgmt Simulation Report"],
    ["Project", state.project?.name || "Untitled"],
    ["Industry", state.project?.industry || "N/A"],
    ["Date", new Date().toLocaleDateString()],
    [],
    ["Key Project Metrics (Total Period)"],
    ["Total Revenue", results.reduce((acc, r) => acc + r.revenue, 0)],
    ["Total Operating Profit", results.reduce((acc, r) => acc + r.operatingProfit, 0)],
    ["Avg. Margin %", (results.reduce((acc, r) => acc + r.margin, 0) / results.length) * 100],
  ];
  const wsSummary = XLSX.utils.aoa_to_sheet(summaryData);
  XLSX.utils.book_append_sheet(wb, wsSummary, "Overview");

  // 2. Monthly Data Sheet
  const monthlyHeaders = ["Year", "Month", "Qty", "Revenue", "COGS", "SGA", "OP", "Margin %"];
  const monthlyRows = results.map(r => [
    r.year,
    r.month,
    r.qty,
    r.revenue,
    r.totalCost - r.sgaLabor - r.sgaFixed - r.sgaVariable - r.sgaChannelCommission, // COGS approx
    r.sgaLabor + r.sgaFixed + r.sgaVariable + r.sgaChannelCommission, // SGA approx
    r.operatingProfit,
    r.margin * 100
  ]);
  const wsMonthly = XLSX.utils.aoa_to_sheet([monthlyHeaders, ...monthlyRows]);
  XLSX.utils.book_append_sheet(wb, wsMonthly, "Monthly Projections");

  // Write and download
  XLSX.writeFile(wb, `AIG_Simulation_${state.project?.name || 'Report'}.xlsx`);
}

/**
 * Captures a DOM element and exports it as a high-fidelity PDF.
 */
export async function exportToPDF(elementId: string, filename: string) {
  const element = document.getElementById(elementId);
  if (!element) return;

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#0a0a0b', // Match dark mode background
  });

  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'px',
    format: [canvas.width, canvas.height]
  });

  pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
  pdf.save(`${filename}.pdf`);
}
