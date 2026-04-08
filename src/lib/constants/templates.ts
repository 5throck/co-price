import { CostItem, ExpenseCategory } from '../types';

export const DEFAULT_SGA_ITEMS: { name: string; category: ExpenseCategory; isVariable: boolean }[] = [
  { name: "Salaries & Bonus (급여 및 상여)", category: "fixed_sga", isVariable: false },
  { name: "Employee Welfare (복리후생비)", category: "fixed_sga", isVariable: false },
  { name: "Travel Expense (여비교통비)", category: "fixed_sga", isVariable: false },
  { name: "Entertainment (접대비)", category: "fixed_sga", isVariable: false },
  { name: "Maintenance (수선비)", category: "fixed_sga", isVariable: false },
  { name: "Insurance (보험료)", category: "fixed_sga", isVariable: false },
  { name: "Consumables (소모품비)", category: "fixed_sga", isVariable: false },
  { name: "Professional Fees (지급수수료)", category: "variable_sga", isVariable: true },
  { name: "Rent (대여료)", category: "fixed_sga", isVariable: false },
  { name: "Sales Rebates (판매장려금)", category: "variable_sga", isVariable: true },
  { name: "Warranty Expense (판매보증비)", category: "variable_sga", isVariable: true },
  { name: "Bad Debt (대손상각비)", category: "fixed_sga", isVariable: false },
  { name: "Interest Expense (이자비용)", category: "fixed_sga", isVariable: false },
  { name: "R&D Expense (경상연구개발비)", category: "fixed_sga", isVariable: false },
  { name: "Sales Promotion (판매촉진비)", category: "advertising", isVariable: false },
  { name: "HQ Rent (지급임차료)", category: "fixed_sga", isVariable: false },
  { name: "Office Supplies (사무용품비)", category: "fixed_sga", isVariable: false },
  { name: "Building Maint (건물관리비)", category: "fixed_sga", isVariable: false },
  { name: "Amortization (무형고정자산상각)", category: "fixed_sga", isVariable: false },
  { name: "Misc Expense (잡비)", category: "fixed_sga", isVariable: false },
];

export const INITIAL_LABOR_TEMPLATES = [
  // Sales
  { title: "Sales Planning (영업 기획)", category: "Sales" },
  { title: "Marketing (마케팅)", category: "Sales" },
  { title: "Digital Growth (디지털 성장)", category: "Sales" },
  // Mfg
  { title: "Production Mgmt (생산 관리)", category: "Mfg" },
  { title: "Quality Control (품질 관리)", category: "Mfg" },
  { title: "Supply Chain (공급망)", category: "Mfg" },
  // Admin
  { title: "Finance & Accounting (회계/재무)", category: "Admin" },
  { title: "HR & General Affairs (인사/총무)", category: "Admin" },
  { title: "Strategy & IT (전략/IT)", category: "Admin" },
];
