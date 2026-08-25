import { Region, Locale } from "../types";

/**
 * AIG Simulation Engine — Tax Logic Descriptions (v4.5)
 * Providing descriptive tips for the UI based on regional tax laws.
 */

export const getTaxTip = (region: Region, locale: Locale): string => {
  const isKo = locale === 'ko';

  const tips: Partial<Record<Region, { en: string; ko: string }>> = {
    KR: {
      en: "South Korea: Progressive rates (9/19/21/24%) + 10% Local Income Tax.",
      ko: "대한민국: 4단계 누진세율(9/19/21/24%) + 법인세액의 10% 지방소득세 별도 가산."
    },
    US: {
      en: "USA (CA): 21% Federal + 8.84% CA State tax. $800 minimum tax applies even in loss.",
      ko: "미국 (캘리포니아): 연방세 21% + 주세 8.84% 적용. 적자 시에도 최소 $800의 프랜차이즈세 부과."
    },
    CA: {
      en: "USA (CA): 21% Federal + 8.84% CA State tax. $800 minimum tax applies.",
      ko: "미국 (캘리포니아): 연방세 21% + 주세 8.84% 적용. 최소 $800 법인세 보장."
    },
    JP: {
      en: "Japan: SME incentive applied (15% on first 8M JPY, ~30.6% effective main rate).",
      ko: "일본: 중소기업 특례 반영 (800만 엔 이하 15% 적용, 초과분 실효세율 약 30.6%)."
    },
    CN: {
      en: "China: Standard 25%. Small & Low-profit enterprises benefit from a 5% effective rate.",
      ko: "중국: 표준세율 25%. 소형박리기업 요건 충족 시 5% 실효세율 적용."
    },
    TW: {
      en: "Taiwan: 120k TWD exempt threshold. 20% flat rate above threshold.",
      ko: "대만: 12만 TWD 이하 면세. 초과분 20% 단일세율 적용."
    },
    UK: {
      en: "UK: Progressive 19% (<£50k) to 25% (>£250k) with marginal relief.",
      ko: "영국: 19%~25% 누진세율 적용 (과표 25만 파운드 초과 시 최고세율)."
    },
    DE: {
      en: "Germany: Combined rate (~30%) including Federal, Trade Tax, and Solidarity Surcharge.",
      ko: "독일: 법인세, 영업세, 연대세를 포함한 통합 실효세율 약 30% 적용."
    },
    FR: {
      en: "France: Combined rate (~25.8%) — standard 25% corporate rate plus social surcharges.",
      ko: "프랑스: 표준 법인세율 25%에 사회적 부담금을 포함한 통합 약 25.8% 적용."
    },
    ES: {
      en: "Spain: Standard 25% corporate tax rate.",
      ko: "스페인: 표준 법인세율 25% 적용."
    },
    IT: {
      en: "Italy: Combined rate (~27.8%) including IRES (24%) and IRAP regional tax.",
      ko: "이탈리아: 국세(IRES) 24% 및 생산활동세(IRAP)를 포함한 통합 약 27.8% 적용."
    },
    CH: {
      en: "Switzerland: Combined Federal and Cantonal avg rate (~14.7%). Highly efficient.",
      ko: "스위스: 연방세 및 칸톤 평균세를 합산한 통합 실효세율 약 14.7% 적용."
    },
    PT: {
      en: "Portugal: Combined rate (~29.5%) including Municipal and State surtaxes.",
      ko: "포르투갈: 표준세율 21%에 시세 및 주세 할증료를 포함한 통합 약 29.5% 적용."
    },
    SG: {
      en: "Singapore: Partial exemption for startups (75% on first 100k, 50% on next 100k).",
      ko: "싱가포르: 스타트업 면세(최초 10만 달러의 75% 면제 등) 및 실효 17% 세율."
    },
    AE: {
      en: "UAE: 0% on profit up to 375k AED, 9% standard rate above threshold.",
      ko: "UAE: 37.5만 AED 이하 면세. 초과 이익에 대해 9% 법인세 적용."
    },
    SA: {
      en: "Saudi Arabia: 20% Income Tax for non-GCC investments.",
      ko: "사우디아라비아: 비GCC 투자 기업에 대해 20% 소득세 적용."
    },
    BR: {
      en: "Brazil: Combined ~34% rate (IRPJ + Surtax + CSLL). High fiscal burden.",
      ko: "브라질: 법인세(IRPJ), 할증료, 사회기여금(CSLL) 합산 실효세율 약 34% 적용."
    }
  };

  const defaultTip = {
    en: "Global Default: 20% flat tax rate applied for this region.",
    ko: "글로벌 기본: 해당 지역은 기본 20% 단일 세율이 적용됩니다."
  };

  const entry = tips[region] || defaultTip;
  return isKo ? entry.ko : entry.en;
};
