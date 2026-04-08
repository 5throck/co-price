import { CostQuadrant, SgaCalcMethod, ExpenseCategory } from '../types';

export interface CostPreset {
  name: string;
  quadrant: CostQuadrant;
  defaultCategory?: ExpenseCategory;
  defaultCalcMethod?: SgaCalcMethod;
}

export const PRODUCTION_COST_PRESETS: CostPreset[] = [
  // Direct Variable
  { name: 'Raw Materials (원재료비)', quadrant: 'directVariable' },
  { name: 'Sub-materials (부재료비)', quadrant: 'directVariable' },
  { name: 'Outsourcing Cost (외주가공비)', quadrant: 'directVariable' },
  
  // Indirect Variable
  { name: 'Electric Power (전력비)', quadrant: 'indirectVariable' },
  { name: 'Fuel & Water (가스수도비)', quadrant: 'indirectVariable' },
  { name: 'Consumables (소모품비)', quadrant: 'indirectVariable' },
  { name: 'Maintenance (수선유지비)', quadrant: 'indirectVariable' },
  { name: 'Freight (운반비-제조)', quadrant: 'indirectVariable' },

  // Direct Fixed
  { name: 'Product-Specific Molds (전용 금형상각)', quadrant: 'directFixed' },
  { name: 'License/Royalty (전용 기술료)', quadrant: 'directFixed' },
  { name: 'Product QC Tools (전용 검사구)', quadrant: 'directFixed' },

  // Indirect Fixed
  { name: 'Factory Rent (공장 임차료)', quadrant: 'indirectFixed' },
  { name: 'General Depreciation (공통 상각비)', quadrant: 'indirectFixed' },
  { name: 'Facility Insurance (생산시설 보험료)', quadrant: 'indirectFixed' },
  { name: 'Taxes & Duties (공장 세금과공과)', quadrant: 'indirectFixed' },
  { name: 'Security (보안/경비)', quadrant: 'indirectFixed' },
  { name: 'Waste Disposal (폐기물 처리비)', quadrant: 'indirectFixed' },
];

export const SGA_COST_PRESETS: CostPreset[] = [
  // Indirect Variable
  { name: 'Bad Debt (대손상각비)', quadrant: 'indirectVariable', defaultCalcMethod: 'revenue_ratio', defaultCategory: 'variable_sga' },
  { name: 'Delivery Charge (배송비)', quadrant: 'indirectVariable', defaultCalcMethod: 'revenue_ratio', defaultCategory: 'variable_sga' },
  { name: 'Travel Expense (여비교통비)', quadrant: 'indirectVariable', defaultCalcMethod: 'per_person', defaultCategory: 'variable_sga' },
  { name: 'Entertainment (접대비)', quadrant: 'indirectVariable', defaultCalcMethod: 'revenue_ratio', defaultCategory: 'variable_sga' },
  
  // Indirect Fixed
  { name: 'Adv & Marketing (광고선전비)', quadrant: 'indirectFixed', defaultCalcMethod: 'revenue_ratio', defaultCategory: 'advertising' },
  { name: 'Welfare (복리후생비)', quadrant: 'indirectFixed', defaultCalcMethod: 'per_person', defaultCategory: 'fixed_sga' },
  { name: 'HQ Rent (본사 임차료)', quadrant: 'indirectFixed', defaultCalcMethod: 'direct_input', defaultCategory: 'fixed_sga' },
  { name: 'Training (교육훈련비)', quadrant: 'indirectFixed', defaultCalcMethod: 'per_person', defaultCategory: 'fixed_sga' },
  { name: 'Telecom (통신비)', quadrant: 'indirectFixed', defaultCalcMethod: 'direct_input', defaultCategory: 'fixed_sga' },
  { name: 'Vehicle Maint (차량유지비)', quadrant: 'indirectFixed', defaultCalcMethod: 'direct_input', defaultCategory: 'fixed_sga' },
  { name: 'Supplies (사무용품비)', quadrant: 'indirectFixed', defaultCalcMethod: 'direct_input', defaultCategory: 'fixed_sga' },
  { name: 'Professional Fees (지급수수료)', quadrant: 'indirectFixed', defaultCalcMethod: 'revenue_ratio', defaultCategory: 'fixed_sga' },
  { name: 'Taxes & Dues (세금과공과)', quadrant: 'indirectFixed', defaultCalcMethod: 'direct_input', defaultCategory: 'fixed_sga' },
];
