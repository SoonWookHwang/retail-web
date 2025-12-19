# Elegant Taupe 색상 시스템 적용 가이드

## 색상 팔레트 (Elegant Taupe)

### Light Mode

- **Primary**: #7a6b5f (토프 브라운)
- **Secondary**: #e9e3d9 (따뜻한 베이지)
- **Accent**: #f2ede6 (크림 화이트)
- **Card**: #f2ede6 (크림 화이트)
- **Muted**: #a09284 (세피아 브라운)
- **Border**: #d9d0c4 (연한 토프)

### Dark Mode

- **Primary**: #c4b39f (밝은 토프)
- **Secondary**: #f2ede6 (크림 화이트)
- **Accent**: #7a6b5f (토프 브라운)
- **Card**: #3a3634 (진한 토프)
- **Muted**: #5f5449 (어두운 토프)
- **Border**: #423d39 (매우 어두운 토프)

## 색상 역할별 적용 가이드

### Primary 색상 (#7a6b5f / #c4b39f)

**사용 요소:**

- 메인 CTA 버튼 배경
- 브랜드 로고/텍스트
- 주요 링크 색상
- 프로그레스 바, 체크박스 등 인터랙션 요소

**상태별:**

- Default: 토프 브라운으로 신뢰감 있는 액션
- Hover: 15% 더 진하게 (다크모드는 15% 더 연하게)
- Active: 25% 더 진하게
- Disabled: 40% 투명도

### Secondary 색상 (#e9e3d9 / #f2ede6)

**사용 요소:**

- 보조 버튼 배경
- 테이블 헤더 배경
- 선택되지 않은 탭 배경
- 보조 정보 박스

**상태별:**

- Default: 따뜻한 베이지로 부드러운 강조
- Hover: 배경 대비 10% 증가
- Active:Primary 색상으로 전환

### Accent 색상 (#f2ede6 / #7a6b5f)

**사용 요소:**

- 호버 상태 배경
- 선택된 상태 표시
- 포커스 링 색상
- 체크된 상태 배경

**상태별:**

- Default: 크림 화이트로 우아한 피드백
- Hover: 토프로 전환하여 강조
- Focus: Primary 색상의 30% 투명도 링

### Card 색상 (#f2ede6 / #3a3634)

**사용 요소:**

- 상품 카드 배경
- 패널/모달 배경
- 사이드바 배경
- 폼 컨테이너

**특징:**

- 메인 배경 대비 부드러운 대비
- 고급스러운 표면감
- 음영 없이 깔끔한 평면 디자인

### Muted 색상 (#a09284 / #5f5449)

**사용 요소:**

- 부가 텍스트 (설명, 라벨)
- 비활성화된 텍스트
- 보조 정보
- 플레이스홀더 텍스트

**특징:**

- primary 대비 60% 투명도로 차분한 정보 전달
- 읽기 쉬우면서도 방해되지 않음

### Border 색상 (#d9d0c4 / #423d39)

**사용 요소:**

- 카드 테두리
- 입력창 테두리
- 구분선
- 테이블 라인

**특징:**

- 1px 두께로 섬세한 구분
- 연한 토프로 자연스러운 분리
- 배경 대비 20% 차이로 미묘한 구분

## 텍스트 색상 가이드

### 제목 텍스트 (font-weight: 600-700)

- **Primary**: foreground 색상 (#3a3634 / #f2ede6)
- 강한 대비로 정보 계층 구조 명확화

### 가격 텍스트 (font-weight: 600)

- **Primary**: foreground 색상으로 강조
- 숫자 정보를 명확히 구분

### 상품명 (font-weight: 500)

- **Card-foreground**: 부드러운 강조
- Primary 대비 80% 정도로适中한 강조

### 보조 설명 텍스트

- **Muted-foreground**: 차분한 정보 전달
- 읽기 쉬우면서도 방해하지 않음

## 버튼 상태별 색상 매핑

### Primary 버튼

- Background: var(--primary)
- Text: var(--primary-foreground)
- Border: none
- Hover: var(--primary) 15% 진하게
- Disabled: var(--primary) 40% 투명도

### Secondary 버튼

- Background: var(--secondary)
- Text: var(--secondary-foreground)
- Border: var(--border)
- Hover: var(--secondary) 대비 10% 증가
- Disabled: var(--secondary) 40% 투명도

### Ghost 버튼 (링크 버튼)

- Background: transparent
- Text: var(--primary)
- Border: none
- Hover: var(--accent) 배경
- Disabled: var(--muted-foreground) 40% 투명도
