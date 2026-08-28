# price-waterfall-analysis

> **`SKILL.md` 프론트매터에서 생성됨 (2026-08-28 per-skill README 표준, CONSTITUTION §6.2).** 자유롭게 보강하세요 — 이 파일은 자동 재생성되지 않습니다.

## 목적

co-price 시뮬레이터를 위한 가격 워터폴(정가 → 송장상 할인 → 송장외 할인 → Pocket Price → Pocket Margin)을 구축하고 감사하며, 누수(leakage)를 정량화하고 각 단계를 KBEAUTY_TRADE_TERMS 및 KBEAUTY_COSTS에 연결합니다. 엔진 가드레일 GUA-PW1(원가 하한)과 GUA-PW2(스택 40% 상한) 위반을 표시합니다.

- **스코프(scope)**: `co-price`
- **버전**: 1.0.0

## 사용 시점

- 위 목적에 해당하는 작업을 수행할 때 로드합니다 (`SKILL.md` 설명 참조).

## 사전 조건

a populated simulation state (wholesaleParams + consumerParams + costs)

## 사용 방법

```
<SKILL.md의 지시에 따라 호출 — 또는 플랫폼 스킬 레지스트리를 통해 AI 스킬로 로드>
```

권한 지침과 프론트매터는 [SKILL.md](SKILL.md)를 참조하세요.
