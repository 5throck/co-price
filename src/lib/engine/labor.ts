/**
 * AIG Simulation Engine — Labor Scaling & Salary Logic (v3.2)
 * Audited by: Cost & Asset Management agent
 */
import { LaborFunction, SimulationConfig } from "../types";
import { fDiv } from "./precision";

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
  const additional = Math.floor(fDiv(value, rule.triggerThreshold));
  return rule.initialCount + additional;
}

/**
 * Hiring Lag이 적용된 적정 인원수 계산
 * [Ref: biz_logic.Section_3.2 hiring-lag]
 *
 * monthNumber(1-based) 시점의 필요 인원을 rule.hiringLag개월 이전 트리거 지표로 산출한다.
 * - t <= L (warm-up): 지표 이력이 없으므로 initialCount만 유지
 * - triggerType 'fixed': lag 무관 항상 initialCount
 * - 순수 함수: 지표 하락 시 인원도 감소한다 (hysteresis 없음)
 */
export function calculateRequiredCountWithLag(
  type: LaborFunction,
  metricHistory: Array<{ revenue: number; volume: number }>,
  monthNumber: number,
  config: SimulationConfig
): number {
  const rule = config.laborScaling.rules[type];
  if (!rule) return 0;

  if (rule.triggerType === 'fixed') {
    return rule.initialCount;
  }

  const lag = rule.hiringLag ?? 2;
  const idx = monthNumber - 1 - lag; // 0-based index of month (t - L)
  if (idx < 0 || idx >= metricHistory.length) {
    return rule.initialCount; // warm-up (t <= L)
  }

  const lagged = metricHistory[idx];
  const value = rule.triggerType === 'revenue' ? lagged.revenue : lagged.volume;
  if (value <= 0) return rule.initialCount;

  return rule.initialCount + Math.floor(fDiv(value, rule.triggerThreshold));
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
