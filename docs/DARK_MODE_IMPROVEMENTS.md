# 다크모드 전용 개선 포인트

## 다크모드에서의 조용한 고급스러움 유지 전략

### 1. 텍스트 대비 최적화

**일반 텍스트 (Body Text)**

- Light Mode: foreground (#3a3634) - 대비비 15:1
- Dark Mode: foreground (#f2ede6) - 대비비 15:1
- **개선점**: 다크모드에서 텍스트 대비를 약간 낮춰 (13:1) 조용한 느낌 유지

**보조 텍스트 (Secondary Text)**

- Light Mode: muted-foreground (#a09284) - 대비비 7:1
- Dark Mode: muted-foreground (#f2ede6) - 대비비 13:1
- **개선점**: 다크모드에서 muted-foreground를 더 연한 톤(#d9d3c7)으로 조정하여 9:1 대비 확보

### 2. 카드 표면감 개선

**Card 배경 색상**

- Light Mode: card (#f2ede6) - 배경 대비 3% 차이
- Dark Mode: card (#3a3634) - 배경 대비 15% 차이
- **개선점**: 다크모드 card 색상을 더 밝게(#4a4238) 조정하여 8% 차이로 변경

**카드 호버 효과**

- Light Mode: shadow-sm + border-primary/20
- Dark Mode: 동일 효과 적용
- **개선점**: 다크모드에서 그림자 강도를 더 부드럽게 (shadow-xs) 조정

### 3. 버튼 상호작용 개선

**Primary 버튼**

- Light Mode: primary (#7a6b5f) → hover: 15% 진하게
- Dark Mode: primary (#c4b39f) → hover: 15% 더 연하게
- **개선점**: 다크모드에서 primary 색상을 더 진하게(#b8a589) 조정

**Secondary 버튼**

- Light Mode: secondary (#e9e3d9) 배경
- Dark Mode: secondary (#f2ede6) 배경
- **개선점**: 다크모드에서 secondary 배경에 5% 투명도 추가하여 더 은은한 느낌

### 4. Accent 색상 활용 최적화

**포커스 링**

- Light Mode: ring (#7a6b5f33) - 20% 투명도
- Dark Mode: ring (#c4b39f55) - 33% 투명도
- **개선점**: 다크모드에서 ring 투명도를 25%로 조정하여 더 자연스러운 포커스 표시

**호버 상태**

- Light Mode: hover:bg-accent (크림 화이트)
- Dark Mode: hover:bg-accent (토프 브라운)
- **개선점**: 다크모드에서 accent 색상을 더 연한 토프(#9a8d7a)로 조정

### 5. Border 색상 미묘한 조정

**일반 Border**

- Light Mode: border (#d9d0c4) - 배경 대비 8% 차이
- Dark Mode: border (#423d39) - 배경 대비 25% 차이
- **개선점**: 다크모드 border 색상을 더 연하게(#544b44) 조정하여 12% 차이로 변경

**Card Border (호버 시)**

- Current: hover:border-primary/20
- **개선점**: 다크모드에서 primary/30으로 투명도 조정하여 더 부드러운 강조

## 적용 우선순위

### 즉시 적용 (High Priority)

1. **카드 배경 대비 조정**: 다크모드 card 색상 밝게 조정
2. **보조 텍스트 대비**: muted-foreground 색상 조정
3. **포커스 링 투명도**: 33% → 25% 조정

### 추후 적용 (Medium Priority)

1. **Primary 버튼 색상**: 다크모드에서 더 진하게 조정
2. **Border 대비**: 25% → 12% 차이로 조정
3. **Accent 호버 색상**: 더 연한 토프로 조정

### 선택적 적용 (Low Priority)

1. **그림자 강도**: shadow-sm → shadow-xs
2. **Secondary 버튼 투명도**: 5% 추가
3. **텍스트 대비 미세 조정**: 15:1 → 13:1

## 구현 시 고려사항

- **점진적 적용**: 한 번에 모든 색상을 변경하지 말고 단계적으로 적용
- **일관성 유지**: 모든 다크모드 요소가 동일한 톤과 느낌을 가짐
- **접근성 준수**: WCAG 2.1 AA 기준 대비비 4.5:1 이상 유지
- **사용자 테스트**: 실제 사용자에게 피드백 받아 최적화
