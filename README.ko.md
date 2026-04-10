# 🚀 AIG 수익 관리 시뮬레이션 v4.0 (글로벌 에디션)

매뉴팩처링 스타트업 및 전략적 재무 계획을 위한 엔터프라이즈급 시뮬레이션 플랫폼입니다. 이제 중동 지역을 위한 **RTL(Right-to-Left)** 지원을 포함하여 **전 세계 20개 이상의 권역**으로 확장되었습니다.

[![AIG Engine v4.0 Audit](https://img.shields.io/badge/AIG_Engine-v4.0_감수완료-blue.svg)](#)
[![다국어 지원](https://img.shields.io/badge/다국어-20개_이상_지원-emerald.svg)](#)
[![라이선스: MIT](https://img.shields.io/badge/라이선스-MIT-yellow.svg)](LICENSE)

## ✨ 주요 글로벌 기능 (AIG v4.0)

- **🌎 유니버셜 L10N 프레임워크**: 지역(Region)과 언어(Language)의 독립적 설정. 한국어, 아랍어, 독어, 불어, 스페인어, 중국어, 일본어 등 13개 이상의 언어를 지원합니다.
- **📈 뉴욕 월요일 오전 9시 동기화**: 외부 API를 통한 실시간 환율 연동. 시뮬레이션의 일관성을 위해 **뉴욕 시간(EST/EDT) 기준 매주 월요일 오전 9시**에 환율을 갱신합니다.
- **↔️ RTL 네이티브 레이아웃**: 아랍어권 시장을 위한 완벽한 우측-좌측 방향성 지원. 차트의 Y축 위치 자동 반전(우측 배치) 로직이 포함되어 있습니다.
- **📉 권역별 경제 지표**: 유럽(VAT/IFRS), 중동(Tax-free), 미국(FASB) 등 각 권역별 특화된 경제 파라미터가 프리셋으로 제공됩니다.
- **💎 프리미엄 BI 시각화**: 글래스모피즘 기반의 대시보드. 폭포수 차트, 가치 동인 트리(VDT), 손익계산서 등 고도화된 시각화 툴을 제공합니다.

## 🛠️ 기술 스택

- **프레임워크**: Next.js 16 (App Router)
- **언어**: TypeScript
- **스타일링**: Vanilla CSS + CSS Modules
- **상태 관리**: React Context (I18N), Local Storage Persistence
- **시뮬레이션**: `simulation.ts` 내 고정밀 수학 연산 엔진
- **I18N**: `Intl` API 기반의 커스텀 다이나믹 포맷터

## 🚀 빠른 시작

### **단계 1: 통합 환경 설정**
```bash
# 한 줄로 모든 설치 및 DB 초기화 완료
npm run setup
```

### **단계 2: 플랫폼 실행**
```bash
# 서버 실행 (외부 인터페이스 접속 허용)
npm run dev
```
*접속 주소: `http://localhost:9981` (로컬) 또는 `http://0.0.0.0:9981` (네트워크)*

---

## 🏗️ 운영 배포 (Production Deployment)

### **독립형 실행 모드 (Standalone)**
본 애플리케이션은 `next.config.ts`에서 `standalone` 출력이 설정되어 있습니다. 이는 Docker 또는 Cloudflare와 같은 컨테이너 환경에 최적화된 빌드를 생성합니다.
```bash
npm run build
```

### **보안 및 프록시 설정 (Cloudflare)**
프록시 서버 뒤에 배치할 경우 다음 사항을 준수해야 합니다:
- **`NEXTAUTH_URL`**: 공개된 HTTPS 도메인 주소와 정확히 일치해야 합니다.
- **프록시 신뢰**: 시스템은 `X-Forwarded-*` 헤더를 신뢰하도록 설계되었습니다.
- **동적 쿠키 정책**: `NEXTAUTH_URL`이 `https`로 시작하는 경우 보안 접두사(`__Secure-`, `__Host-`)가 자동으로 적용됩니다.

---

## 🛠️ 수동 설정 (선택 사항)
```bash
# 1. 의존성 설치
npm install

# 2. Prisma 클라이언트 생성
npx prisma generate

# 3. 데이터베이스 동기화 (SQLite)
npx prisma db push
```

## 📂 프로젝트 거버넌스

모든 아키텍처 결정 사항 및 에이전트 역할은 다음 문서에서 정의됩니다:
- `AGENTS.md`: 다중 에이전트 협업 프로토콜 (AIG v4.0).
- `ARCHITECTURE.md`: 기술적 설계 패턴 및 구조.
- `PRD.md`: 제품 요구사항 및 계산 로직 상세.

---
© 2026 AIG Platform — 전략적 재무 지능 그룹(Strategic Financial Intelligence Group).
