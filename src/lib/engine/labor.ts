/**
 * AIG Simulation Engine — Labor Scaling & Salary Logic (v3.2)
 * Audited by: Cost & Asset Management agent
 */
import { LaborFunction, SimulationConfig } from "../types";

/**
 * 매출 또는 수량 기반 트리거에 따른 적정 인원수 계산
 */
export function calculateRequiredCount(
  type: LaborFunction,
  metric: { revenue: number; volume: number },
  config: SimulationConfig
): number {
  const rule = config.laborScaling.rules[type];
  if (!rule) return 0;

  if (rule.triggerType === 'fixed') {
    return rule.initialCount;
  }

  const value = rule.triggerType === 'revenue' ? metric.revenue : metric.volume;
  if (value <= 0) return rule.initialCount;

  // Additional members = Value / Threshold
  const additional = Math.floor(value / rule.triggerThreshold);
  return rule.initialCount + additional;
}

/**
 * 인원 직급별 세부 구성 계산 (Span of Control)
 */
export function calculateHeadcountBreakdown(
  type: LaborFunction,
  totalHC: number,
  config: SimulationConfig
) {
  const rule = config.laborScaling.rules[type];
  const leaderSpan = rule.leaderSpan || 10;
  
  // CEO는 Admin에만 1명 고정 (v2.5 logic)
  const ceo = type === 'Admin' ? 1 : 0;
  
  // Members calculation
  // Total = Leaders + Members + CEO
  // Leaders = Members / Span
  // Total - CEO = Members + (Members / Span) = Members * (1 + 1/Span)
  // Members = (Total - CEO) / (1 + 1/Span)
  const remaining = Math.max(0, totalHC - ceo);
  const members = Math.round(remaining / (1 + 1 / leaderSpan));
  const leaders = Math.max(0, remaining - members);

  return {
    CEO: ceo,
    Leader: leaders,
    Member: members,
    total: totalHC
  };
}
