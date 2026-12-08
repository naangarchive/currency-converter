# 환율 계산기

실시간 환율 데이터를 활용한 React 토이 프로젝트

![환율 계산기 미리보기](./preview.png)

## 🛠 사용 기술

- React 18
- Vite
- ExchangeRate-API (무료 플랜)

## ✨ 기능

- 실시간 환율 데이터 조회
- 금액 입력 시 즉시 환율 변환
- 통화 선택 (USD, KRW, JPY, EUR, GBP, CNY)
- 통화 스왑 버튼

## 📁 프로젝트 구조

```
src/
├── components/
│   └── CurrencyInput.jsx
├── hooks/
│   └── useExchangeRate.js
├── App.jsx
└── App.css
```

## 🚀 시작하기

### 1. 패키지 설치

```bash
npm install
```

### 2. 환경변수 설정

루트에 `.env` 파일 생성 후 API 키 입력

```
VITE_EXCHANGE_API_KEY=발급받은_키
```

> API 키는 [ExchangeRate-API](https://www.exchangerate-api.com) 에서 무료로 발급받을 수 있습니다.

### 3. 개발 서버 실행

```bash
npm run dev
```

## 📚 적용 개념

| 개념 | 적용 위치 |
|------|-----------|
| `useState` | 금액, 통화 선택 상태 관리 |
| `useEffect` | API 호출 (기준 통화 변경 시) |
| `useMemo` | 환율 계산 결과 캐싱 |
| 커스텀 훅 | `useExchangeRate` — API 로직 분리 |
| 환경변수 | API 키를 `.env`에서 관리 |
