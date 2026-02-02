# GL 그룹 백문백답 - 신규 사업자 성공 가이드 웹페이지

네트워크 마케팅 신규 양성자 교육을 위한 백문백답 기반 교육 웹페이지입니다.

## 📋 주요 기능

- ✅ **체계적인 Q&A 구성**: 사업의 본질부터 실전 대응까지 단계별 학습
- ✅ **학습 진도 관리**: 체크리스트를 통한 학습 진행 상황 추적
- ✅ **YouTube 영상 연동**: 각 질문별 관련 영상과 타임라인 링크 제공
- ✅ **반응형 디자인**: 모바일, 태블릿, 데스크톱 모든 기기에서 최적화
- ✅ **로컬 스토리지 저장**: 학습 진도 자동 저장

## 🚀 시작하기

### 1. 파일 구조

```
mannatech/
├── index.html      # 메인 HTML 파일
├── styles.css      # 스타일시트
├── script.js       # JavaScript 기능
└── README.md       # 사용 설명서
```

### 2. 실행 방법

1. 모든 파일을 같은 폴더에 저장합니다.
2. `index.html` 파일을 웹 브라우저로 엽니다.
3. 또는 로컬 웹 서버를 실행합니다:
   ```bash
   # Python 3 사용 시
   python -m http.server 8000
   
   # Node.js 사용 시 (http-server 설치 필요)
   npx http-server
   ```

### 3. YouTube 비디오 ID 설정

현재 웹페이지는 플레이스홀더 비디오 ID를 사용하고 있습니다. 실제 YouTube 비디오를 연동하려면:

1. `script.js` 파일을 엽니다.
2. `getActualVideoId()` 함수를 찾습니다.
3. 실제 YouTube 비디오 ID로 매핑합니다:

```javascript
function getActualVideoId(placeholderId) {
    const videoMap = {
        'VIDEO_ID_Q1': '실제비디오ID1',
        'VIDEO_ID_Q3': '실제비디오ID2',
        'VIDEO_ID_Q5': '실제비디오ID3',
        'VIDEO_ID_Q6': '실제비디오ID4'
    };
    return videoMap[placeholderId] || placeholderId;
}
```

**YouTube 비디오 ID 찾는 방법:**
- YouTube 비디오 URL: `https://www.youtube.com/watch?v=VIDEO_ID`
- 예: `https://www.youtube.com/watch?v=dQw4w9WgXcQ` → 비디오 ID는 `dQw4w9WgXcQ`

## 📱 주요 섹션

### 1. 사업의 본질
- Q1: 네트워크 마케팅이란 무엇인가요?
- Q3: 결국 누군가는 파는 것 아닌가요?

### 2. 회사 & 아이템
- Q6/Q12: 회사 선택의 기준 6가지
- Q14: 왜 글리코 영양소인가?

### 3. 성공 전략
- Q5: 진짜 돈이 벌리나요?
- Q8: 이런 사람은 성공하기 어렵다
- Q10: 성공과 실패를 가르는 차이

### 4. 그룹 시스템
- 그룹 철학 소개
- 성공 시스템 (MBA, 돈독, 고피디 세미나)

### 5. FAQ
- 거절이 두려울 때
- 가족이 반대할 때
- 인맥이 없을 때
- 인간관계가 힘들 때
- 좋은 스폰서를 찾고 싶을 때
- 성공까지 얼마나 걸릴까?

## 🎨 커스터마이징

### 색상 변경

`styles.css` 파일의 `:root` 변수를 수정하여 색상을 변경할 수 있습니다:

```css
:root {
    --primary-color: #2563eb;      /* 메인 색상 */
    --secondary-color: #1e40af;    /* 보조 색상 */
    --accent-color: #3b82f6;       /* 강조 색상 */
    /* ... */
}
```

### 콘텐츠 추가

`index.html` 파일에서 Q&A 카드를 복사하여 새로운 질문을 추가할 수 있습니다:

```html
<div class="qa-card" data-qa-id="q99">
    <div class="qa-header">
        <div class="qa-checkbox">
            <input type="checkbox" id="check-q99" class="learn-checkbox">
            <label for="check-q99"></label>
        </div>
        <h3 class="qa-question">Q99. 새로운 질문</h3>
    </div>
    <div class="qa-answer">
        <!-- 답변 내용 -->
    </div>
</div>
```

## 📊 학습 진도 관리

- 각 Q&A 카드의 체크박스를 클릭하면 학습 완료로 표시됩니다.
- 진행률은 자동으로 계산되어 상단에 표시됩니다.
- 학습 진도는 브라우저의 로컬 스토리지에 자동 저장됩니다.

## 🔧 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: 모던 스타일링 및 반응형 디자인
- **JavaScript (ES6+)**: 인터랙티브 기능
- **YouTube IFrame API**: 비디오 임베드

## 📝 라이선스

이 프로젝트는 GL 그룹의 신규 사업자 교육을 위한 내부 사용 목적으로 제작되었습니다.

## 🤝 기여

콘텐츠 추가나 개선 사항이 있으면 언제든지 제안해주세요.

---

**제작일**: 2024년
**버전**: 1.0.0
