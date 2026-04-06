# 엔티티 관계도 (Entity Relationship Diagram - ERD) v2.0

이 문서는 **DB 아키텍트 에이전트**가 사용자의 피드백을 수용하여 **완전 정규화(Fully Normalized)된 관계형 데이터베이스 구조**로 고도화한 시뮬레이션 플랫폼의 아키텍처입니다. 하나의 JSON 덩어리로 관리되던 기존 방식에서 벗어나 채널, 가격, 고정비, 변동비를 세부 계정 단위로 추적, 관리 및 데이터베이스화할 수 있도록 설계되었습니다.

---

## 1. 물리적 테이블 구조 (Physical Schema)

모든 엔티티는 Prisma ORM을 기준으로 설계되었습니다.

### 1.1. Core Entities (코어 엔티티)

#### `User` (사용자)
| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | String | PK, UUID | 사용자 계정 고유 식별자 |
| `email` | String | Unique | 로그인 이메일 |
| `password` | String | | 암호화된 비밀번호 |
| `name` | String | | 이름 또는 닉네임 |

#### `Project` (시뮬레이션 인스턴스)
| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | String | PK, UUID | 프로젝트 식별자 |
| `userId` | String | FK (User.id) | 소유자 연결 |
| `companyName`| String | | 가상 기업 명칭 |
| `industry` | String | | 산업군 분류 |
| `growthMode` | String | Default: "annual_rate" | 예측 계산 기반 방식 설정 |
| `simYears` | Int | Default: 5 | 시뮬레이션 총 연수 (예: 5년) |

---

### 1.2. Sales & Revenue Model (영업 및 매출 구조)

#### `Channel` (유통 채널 계정)
채널별로 다른 공급가와 커미션, 비중을 개별 관리합니다.
| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | String | PK, UUID | 채널 고유 ID |
| `projectId` | String | FK (Project.id) | 귀속 프로젝트 |
| `name` | String | | 채널명 (D2C, 온라인, 백화점 등) |
| `supplyRate` | Float | | 공급가율 (예: 0.70) |
| `commission` | Float | | 수수료율 (예: 0.04) |
| `mixRatio` | Float | | 전체 매출 내 믹스 비중 (예: 0.30) |
| `enabled` | Boolean| Default: true | 활성화 여부 |

#### `Product` (제품 수명 주기 및 재무 정보)
제품의 가격 구조와 투자(자본 지출) 내역을 관리합니다.
| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | String | PK, UUID | 제품 고유 ID |
| `projectId` | String | FK (Project.id) | 귀속 프로젝트 |
| `name` | String | | 제품명 |
| `msrp` | Float | | 소비자가격 (Base Price) |
| `targetQty` | Int | | 초기 1년차 목표 판매 수량 |
| `investment` | Float | | 초기 런칭 투자 비용 (CAPEX) |
| `deprecYears`| Int | | 감가상각 연수 |
| `launchYear` | Int | Default: 1 | 출시 연도 |
| `discontinueYear`| Int | Default: 5 | 단종 연도 |

---

### 1.3. Cost Operations (세부 원가 및 분류 계정)

비용 구조를 고정비, 변동비, 그리고 인건비로 정밀 타격하여 관리할 수 있는 계정 테이블입니다.

#### `FinancialStatement` (재무 시뮬레이션 결과 스냅샷)
연도별 시뮬레이션 결과를 영속적으로 관리합니다.
| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | String | PK, UUID | 레코드 식별자 |
| `projectId` | String | FK (Project.id) | 귀속 프로젝트 |
| `year` | Int | | 해당 시뮬레이션 연도 |
| `type` | String | enum: IS, BS, CFS | 재무제표 종류 |
| `data` | String | JSON | 세부 재무 데이터 (Serialized) |

#### `Expense` (판관비 및 일반 비용 계정)
| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | String | PK, UUID | 비용 계정 ID |
| `projectId` | String | FK (Project.id) | 귀속 프로젝트 |
| `name` | String | | 계정명 (임대료, 광고비 등) |
| `category` | String | enum | 분류: fixed_sga, variable_sga, advertising, channel_commission, mfg_overhead |
| `isVariable` | Boolean| | 변동비 여부 (True 시 매출 비율로 연동) |
| `baseAmount` | Float | Nullable | 연간 고정액 기준 (Y1) |
| `varRatio` | Float | Nullable | 매출액 대비 변동 비율 (%) |
| `channelId` | String | FK (Channel.id) | 채널 수수료 비용일 경우 특정 채널과 연결 |

#### `ExpenseYearOverride` (년도별 비용 예외 테이블)
하이브리드 비용 계산에 필수적인 "년도별 수동 예외"를 관리하는 자식 테이블입니다.
| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | String | PK, UUID | 오버라이드 ID |
| `expenseId`| String | FK (Expense.id) | 원본 비용 계정 연결 |
| `year` | Int | | 타겟 적용 연도 (예: 2, 3, 4) |
| `amount` | Float | | 해당 연도의 덮어쓰기 금액 |

#### `Labor` (인건비 계정)
| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | String | PK, UUID | 인건비 그룹 ID |
| `projectId` | String | FK (Project.id) | 귀속 프로젝트 |
| `title` | String | | 그룹명 (영업직군, 제조직군 등) |
| `category` | String | enum | 분류 (Exec, Sales, Admin, Mfg) |
| `baseCount` | Int | | 최초 1년차 인원수 |
| `baseSalary` | Float | | 최초 1년차 기본급 |

#### `LaborYearOverride` (년도별 인건비 예외 테이블)
| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | String | PK, UUID | 오버라이드 ID |
| `laborId` | String | FK (Labor.id) | 원본 인건비 계정 연결 |
| `year` | Int | | 타겟 적용 연도 |
| `headcount` | Int | Nullable | 해당 연도의 예외 인원수 설정 |
| `salary` | Float | Nullable | 해당 연도의 예외 급여 설정 |

---

## 2. Mermaid ERD

정규화 과정을 마친 스키마의 다이어그램입니다. 기존 JSON 직렬화 방식과 달리 채널 매출, 세부 제품 원가, 매년의 변동 내역이 명확히 분리되었습니다.

```mermaid
erDiagram
    USER ||--o{ PROJECT : "owns"
    
    PROJECT ||--o{ CHANNEL : "configures"
    PROJECT ||--o{ PRODUCT : "manufactures"
    PROJECT ||--o{ EXPENSE : "incurs"
    PROJECT ||--o{ LABOR : "employs"
    
    EXPENSE ||--o{ EXPENSE_YEAR_OVERRIDE : "overrides base (per year)"
    LABOR ||--o{ LABOR_YEAR_OVERRIDE : "overrides base (per year)"
    
    CHANNEL }o--o| EXPENSE : "has varying commission"

    USER {
        string id PK
        string email UK
        string password
    }
    
    PROJECT {
        string id PK
        string companyName
        int simYears
    }

    CHANNEL {
        string id PK
        string name
        float supplyRate
        float commission
    }
    
    PRODUCT {
        string id PK
        string name
        float msrp
        float investment
        int launchYear
        int discontinueYear
    }
    
    FINANCIAL_STATEMENT {
        string id PK
        int year
        string type
        string data
    }

    PROJECT ||--o{ FINANCIAL_STATEMENT : "generates"
    
    EXPENSE {
        string id PK
        string category
        boolean isVariable
        float baseAmount
        float varRatio
    }
    
    EXPENSE_YEAR_OVERRIDE {
        string id PK
        int year
        float amount
    }
    
    LABOR {
        string id PK
        string title
        int baseCount
        float baseSalary
    }

    LABOR_YEAR_OVERRIDE {
        string id PK
        int year
        int headcount
        float salary
    }
```

## 3. 요약 (Architect Summary)
1. 세부 계정 파편화: 매출 채널(`Channel`), 제품(`Product`), 판관/기타 원가(`Expense`), 그리고 인건비(`Labor`) 엔티티를 각각의 물리 테이블로 완전히 분리했습니다.
2. 예외 관리 인프라 추가: `ExpenseYearOverride` 및 `LaborYearOverride` 매핑 테이블을 추가함으로써 **어떤 변동비/고정비 계정이 특정 연도에 어떻게 수동으로 증가/감소하는지** 데이터베이스 레벨에서 추적하고 통계 처리할 수 있습니다. 
3. 이 정규화된 스키마를 통해 BI 시각화, 지표 추출 속도 및 유지보수성이 비약적으로 향상됩니다.
