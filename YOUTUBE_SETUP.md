# YouTube 비디오 ID 설정 가이드

백문백답 PDF에 있는 실제 YouTube 링크를 웹페이지에 연결하는 방법입니다.

## 📋 설정 방법

### 1. PDF에서 YouTube 링크 찾기

백문백답 PDF 파일을 열고 각 Q&A에 해당하는 YouTube 링크를 찾습니다.

**YouTube 링크 예시:**
- `https://www.youtube.com/watch?v=abc123xyz`
- `https://youtu.be/abc123xyz`

### 2. 비디오 ID 추출하기

YouTube URL에서 비디오 ID만 추출합니다:

**예시:**
- URL: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
- 비디오 ID: `dQw4w9WgXcQ`

### 3. script.js 파일 수정하기

`script.js` 파일을 열고 `getActualVideoId()` 함수를 찾습니다 (약 203번째 줄).

```javascript
function getActualVideoId(placeholderId) {
    const videoMap = {
        // Q1: 네트워크 마케팅이란 무엇인가요?
        'VIDEO_ID_Q1': '여기에_Q1_비디오_ID_입력',  // 예: 'dQw4w9WgXcQ'
        
        // Q2: 왜 이렇게 부정적일까요?
        'VIDEO_ID_Q2': '여기에_Q2_비디오_ID_입력',  // 예: 'dQw4w9WgXcQ'
        
        // Q3: 결국 누군가는 파는 것 아닌가요?
        'VIDEO_ID_Q3': '여기에_Q3_비디오_ID_입력',  // 예: 'dQw4w9WgXcQ'
        
        // Q5: 진짜 돈이 벌리나요?
        'VIDEO_ID_Q5': '여기에_Q5_비디오_ID_입력',  // 예: 'dQw4w9WgXcQ'
        
        // Q6/Q12: 회사 선택의 기준
        'VIDEO_ID_Q6': '여기에_Q6_비디오_ID_입력'   // 예: 'dQw4w9WgXcQ'
    };
    
    const videoId = videoMap[placeholderId] || placeholderId;
    
    // 플레이스홀더인 경우 경고 메시지 표시
    if (videoId.startsWith('VIDEO_ID_')) {
        console.warn(`YouTube 비디오 ID가 설정되지 않았습니다: ${placeholderId}`);
    }
    
    return videoId;
}
```

### 4. 실제 비디오 ID로 교체하기

각 질문에 해당하는 실제 YouTube 비디오 ID로 교체합니다:

```javascript
const videoMap = {
    'VIDEO_ID_Q1': 'abc123xyz',  // Q1의 실제 비디오 ID
    'VIDEO_ID_Q2': 'def456uvw',  // Q2의 실제 비디오 ID
    'VIDEO_ID_Q3': 'ghi789rst',  // Q3의 실제 비디오 ID
    'VIDEO_ID_Q5': 'jkl012mno',  // Q5의 실제 비디오 ID
    'VIDEO_ID_Q6': 'pqr345stu'   // Q6의 실제 비디오 ID
};
```

## 🔍 비디오 ID 찾는 방법

### 방법 1: YouTube URL에서 추출
1. YouTube 비디오 페이지를 엽니다
2. 주소창의 URL을 확인합니다
3. `v=` 뒤의 문자가 비디오 ID입니다

**예시:**
```
https://www.youtube.com/watch?v=dQw4w9WgXcQ
                                    ^^^^^^^^^^
                                    이것이 비디오 ID
```

### 방법 2: 짧은 URL에서 추출
```
https://youtu.be/dQw4w9WgXcQ
                    ^^^^^^^^^^
                    이것이 비디오 ID
```

## ✅ 확인 방법

1. `index.html` 파일을 브라우저에서 엽니다
2. 각 Q&A의 YouTube 버튼을 클릭합니다
3. 비디오가 정상적으로 재생되는지 확인합니다
4. 타임라인 버튼을 클릭하여 해당 시간으로 이동하는지 확인합니다

## 📝 참고사항

- 각 Q&A가 같은 비디오에 속한다면, 모든 `VIDEO_ID_Q*`를 같은 비디오 ID로 설정할 수 있습니다
- 각 Q&A가 다른 비디오라면, 각각 다른 비디오 ID를 설정하세요
- 비디오 ID는 대소문자를 구분합니다
- 공백이나 특수문자가 포함되지 않도록 주의하세요

## 🆘 문제 해결

### 비디오가 재생되지 않을 때
1. 브라우저 콘솔(F12)을 열어 오류 메시지를 확인하세요
2. 비디오 ID가 올바른지 확인하세요
3. YouTube 비디오가 공개되어 있는지 확인하세요 (비공개/제한된 비디오는 재생되지 않을 수 있습니다)

### 타임라인이 작동하지 않을 때
1. `data-time` 속성의 값이 초 단위로 올바르게 설정되어 있는지 확인하세요
2. 예: `[07:45]` → `data-time="465"` (7분 45초 = 465초)

---

**설정 완료 후에는 이 파일을 삭제하거나 보관해도 됩니다.**
