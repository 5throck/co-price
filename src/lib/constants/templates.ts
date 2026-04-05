import { CostItem, ExpenseCategory } from '../types';

export const DEFAULT_SGA_ITEMS: { name: string; category: ExpenseCategory; isVariable: boolean }[] = [
  { name: "급여 및 상여", category: "fixed_sga", isVariable: false },
  { name: "복리후생비", category: "fixed_sga", isVariable: false },
  { name: "여비교통비", category: "fixed_sga", isVariable: false },
  { name: "접대비", category: "fixed_sga", isVariable: false },
  { name: "수선비", category: "fixed_sga", isVariable: false },
  { name: "보험료", category: "fixed_sga", isVariable: false },
  { name: "소모품비", category: "fixed_sga", isVariable: false },
  { name: "지급수수료", category: "variable_sga", isVariable: true },
  { name: "대여료", category: "fixed_sga", isVariable: false },
  { name: "판매장려금", category: "variable_sga", isVariable: true },
  { name: "판매보증비", category: "variable_sga", isVariable: true },
  { name: "대손상각비", category: "fixed_sga", isVariable: false },
  { name: "이자비용", category: "fixed_sga", isVariable: false },
  { name: "경상연구개발비", category: "fixed_sga", isVariable: false },
  { name: "판매촉진비", category: "advertising", isVariable: false },
  { name: "지급임차료", category: "fixed_sga", isVariable: false },
  { name: "사무용품비", category: "fixed_sga", isVariable: false },
  { name: "건물관리비", category: "fixed_sga", isVariable: false },
  { name: "무형고정자산상각", category: "fixed_sga", isVariable: false },
  { name: "잡비", category: "fixed_sga", isVariable: false },
];

export const INITIAL_LABOR_TEMPLATES = [
  { title: "영업 기획", category: "Sales" },
  { title: "마케팅", category: "Sales" },
  { title: "회계/재무", category: "Admin" },
  { title: "인사/총무", category: "Admin" },
  { title: "생산 관리", category: "Mfg" },
  { title: "품질 관리", category: "Mfg" },
];
