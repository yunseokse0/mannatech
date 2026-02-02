// YouTube API 준비 완료 시 호출
let youtubePlayers = {};
let playerReady = false;

function onYouTubeIframeAPIReady() {
    playerReady = true;
    console.log('YouTube API 준비 완료');
}

// DOM 로드 완료 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeCheckboxes();
    initializeYouTubeButtons();
    initializeScrollAnimations();
    updateProgress();
});

// 네비게이션 토글
function initializeNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // 메뉴 닫기 함수
    function closeMenu() {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }

    // 메뉴 열기/닫기
    if (navToggle) {
        navToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // 네비게이션 링크 클릭 시 메뉴 닫기
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });

    // 메뉴 외부 클릭 시 닫기
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('active')) {
            const isClickInsideMenu = navMenu.contains(e.target);
            const isClickOnToggle = navToggle && navToggle.contains(e.target);
            
            if (!isClickInsideMenu && !isClickOnToggle) {
                closeMenu();
            }
        }
    });

    // ESC 키로 메뉴 닫기
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMenu();
        }
    });

    // 스크롤 시 메뉴 닫기 (모바일에서만)
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (window.innerWidth <= 768 && navMenu.classList.contains('active')) {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                closeMenu();
            }, 100);
        }
    });

    // 부드러운 스크롤
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const headerOffset = 80;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 체크박스 초기화 및 로컬 스토리지 연동
function initializeCheckboxes() {
    const checkboxes = document.querySelectorAll('.learn-checkbox');
    
    // 로컬 스토리지에서 저장된 상태 불러오기
    checkboxes.forEach(checkbox => {
        const qaId = checkbox.closest('.qa-card').dataset.qaId;
        const savedState = localStorage.getItem(`qa-${qaId}`);
        
        if (savedState === 'completed') {
            checkbox.checked = true;
        }

        // 체크박스 변경 이벤트
        checkbox.addEventListener('change', function() {
            const qaId = this.closest('.qa-card').dataset.qaId;
            
            if (this.checked) {
                localStorage.setItem(`qa-${qaId}`, 'completed');
            } else {
                localStorage.removeItem(`qa-${qaId}`);
            }
            
            updateProgress();
        });
    });
}

// 진행률 업데이트
function updateProgress() {
    const checkboxes = document.querySelectorAll('.learn-checkbox');
    const totalCount = checkboxes.length;
    const completedCount = Array.from(checkboxes).filter(cb => cb.checked).length;
    const percentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

    const progressFill = document.getElementById('progressFill');
    const completedCountEl = document.getElementById('completedCount');
    const totalCountEl = document.getElementById('totalCount');

    if (progressFill) {
        progressFill.style.width = `${percentage}%`;
    }

    if (completedCountEl) {
        completedCountEl.textContent = completedCount;
    }

    if (totalCountEl) {
        totalCountEl.textContent = totalCount;
    }
}

// YouTube 버튼 초기화
function initializeYouTubeButtons() {
    const youtubeButtons = document.querySelectorAll('.youtube-btn');
    
    youtubeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const time = parseInt(this.dataset.time); // 초 단위
            const videoId = this.dataset.videoId;
            const qaCard = this.closest('.qa-card');
            const playerContainer = qaCard.querySelector('.youtube-player');
            const playerId = playerContainer.id;

            // YouTube 플레이어가 없으면 생성
            if (!youtubePlayers[playerId]) {
                createYouTubePlayer(playerId, videoId, time);
            } else {
                // 기존 플레이어에 시간 설정
                youtubePlayers[playerId].seekTo(time, true);
                youtubePlayers[playerId].playVideo();
            }

            // 플레이어 표시
            playerContainer.classList.add('active');
            
            // 플레이어로 스크롤
            setTimeout(() => {
                playerContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
        });
    });
}

// YouTube 플레이어 생성
function createYouTubePlayer(containerId, videoId, startTime) {
    // 실제 YouTube 비디오 ID로 교체 필요
    // 예시: 'VIDEO_ID_Q1' -> 실제 비디오 ID
    const actualVideoId = getActualVideoId(videoId);
    
    if (!actualVideoId || actualVideoId.startsWith('VIDEO_ID_')) {
        // 실제 비디오 ID가 없으면 플레이스홀더 표시
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = `
                <div style="display: flex; align-items: center; justify-content: center; height: 100%; background: #f3f4f6; border-radius: 8px; color: #6b7280; padding: 2rem; text-align: center;">
                    <div>
                        <p style="font-size: 1.2rem; margin-bottom: 0.5rem;">📹 YouTube 영상</p>
                        <p>실제 YouTube 비디오 ID를 설정해주세요.</p>
                        <p style="font-size: 0.9rem; margin-top: 0.5rem; color: #9ca3af;">비디오 ID: ${videoId}</p>
                        <p style="font-size: 0.9rem; color: #9ca3af;">시작 시간: ${formatTime(startTime)}</p>
                    </div>
                </div>
            `;
        }
        return;
    }

    // YouTube IFrame API 사용
    if (typeof YT !== 'undefined' && YT.Player) {
        youtubePlayers[containerId] = new YT.Player(containerId, {
            videoId: actualVideoId,
            playerVars: {
                start: startTime,
                autoplay: 1,
                rel: 0,
                modestbranding: 1
            },
            events: {
                onReady: function(event) {
                    console.log('YouTube 플레이어 준비 완료:', containerId);
                }
            }
        });
    } else {
        // API가 로드되지 않았으면 iframe 직접 생성
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = `
                <iframe 
                    width="100%" 
                    height="100%" 
                    src="https://www.youtube.com/embed/${actualVideoId}?start=${startTime}&autoplay=1&rel=0&modestbranding=1" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen
                    style="border-radius: 8px;">
                </iframe>
            `;
        }
    }
}

// 실제 YouTube 비디오 ID 매핑
// PDF에서 추출한 실제 YouTube 비디오 ID로 교체하세요
// YouTube URL 예시: https://www.youtube.com/watch?v=VIDEO_ID
// 여기서 VIDEO_ID 부분만 복사하여 아래에 입력하세요
function getActualVideoId(placeholderId) {
    const videoMap = {
        // Q1: 네트워크 마케팅이란 무엇인가요?
        'VIDEO_ID_Q1': '_Qo1AmEXC5A',
        
        // Q2: 왜 이렇게 부정적일까요?
        'VIDEO_ID_Q2': 'DjkGqjI6xxo',
        
        // Q3: 결국 누군가는 파는 것 아닌가요?
        'VIDEO_ID_Q3': 'jSNT2bbpXQ0',
        
        // Q4: 시작하려는데 무엇이 필요한가요?
        'VIDEO_ID_Q4': 'vm4aRAJ9iT8',
        
        // Q5: 진짜 돈이 벌리나요?
        'VIDEO_ID_Q5': 'DK2hmIX9kAw',
        
        // Q6/Q12: 회사 선택의 기준
        'VIDEO_ID_Q6': 'KIIpSoRmEZA',
        
        // Q7: 네트워크 마케팅에서 그룹은 어떤 그룹인가요?
        'VIDEO_ID_Q7': 'ZkVP6KK6KlE',
        
        // Q8: 이런 사람은 성공하기 어렵다
        'VIDEO_ID_Q8': 'AOzVxrgRFVY',
        
        // Q9: 여자와 남자중에 누가 더 잘하나요?
        'VIDEO_ID_Q9': 'X4ZMMti2uhc',
        
        // Q10: 같이 시작했는데 왜 누구는 성공하고 누구는 실패하나요?
        'VIDEO_ID_Q10': '9FvkFzCRvnQ',
        
        // Q11: GL그룹의 꾸준한 성장 비결은 뭔가요?
        'VIDEO_ID_Q11': 'VGy8hst_p7A',
        
        // Q12: 네트워크마케팅사업 올바른 검토기준은 뭔가요?
        'VIDEO_ID_Q12': 'KIIpSoRmEZA',
        
        // Q13: 네트워크마케팅, 좋은 회사의 기준은 뭔가요?
        'VIDEO_ID_Q13': 'C3vwoD9aH48',
        
        // Q14: 네트워크마케팅, 좋은 보상플랜의 기준이 있을까요?
        'VIDEO_ID_Q14': 'xH8eBlZ01-E',
        
        // Q15-Q30: PDF에서 추출한 YouTube 비디오 ID
        'VIDEO_ID_Q15': 'SdIFDA4ICPs',
        'VIDEO_ID_Q16': 'p7U_zaNr0Zo',
        'VIDEO_ID_Q17': 'FgOIru269LU',
        'VIDEO_ID_Q18': 'Jmod273Q8Lk',
        'VIDEO_ID_Q19': 'aus5lf5uHPM',
        'VIDEO_ID_Q20': 'fLaBwQQDQ4Q',
        'VIDEO_ID_Q21': '2SW5NB2pKZ8',
        'VIDEO_ID_Q22': 'RGpkQ0wC0Co',
        'VIDEO_ID_Q23': 'gX0L2IQTPVo',
        'VIDEO_ID_Q24': 'yhi0VfOiO6E',
        'VIDEO_ID_Q25': 'B4w8RuxGr8Y',
        'VIDEO_ID_Q26': 'DuSUB_IY_ng',
        'VIDEO_ID_Q27': 'rZt2HTigLzc',
        'VIDEO_ID_Q28': 'KezHBWhY9iE',
        'VIDEO_ID_Q29': 'D8YwyohL_x4',
        'VIDEO_ID_Q30': 'U6CRzTYkkKY',
        
        // Q31-Q50
        'VIDEO_ID_Q31': 'woXJIT9Xp4Y',
        'VIDEO_ID_Q32': 'KdKuehMCKXo',
        'VIDEO_ID_Q33': 'Q69Pd_Yd8vs',
        'VIDEO_ID_Q34': 'MB6kFWpnxrU',
        'VIDEO_ID_Q35': 'Z45jwNGfPzQ',
        'VIDEO_ID_Q36': 'hb2EfrA1sQA',
        'VIDEO_ID_Q37': 'wpV1b4NH_b8',
        'VIDEO_ID_Q38': 'Kuy6YROMfGw',
        'VIDEO_ID_Q39': 'tuDZboI3N1o',
        'VIDEO_ID_Q40': 'sq5IIthOQ4E',
        'VIDEO_ID_Q41': 'e8X4-LF64mA',
        'VIDEO_ID_Q42': '1yX1_EMV6VU',
        'VIDEO_ID_Q43': 'Orakm3sZfso',
        'VIDEO_ID_Q44': 'PPy_oRDSaLU',
        'VIDEO_ID_Q45': 'DuOOb07UD_w',
        'VIDEO_ID_Q46': 'zF0bmpfQMOo',
        'VIDEO_ID_Q47': 'M08ogQSBTPE',
        'VIDEO_ID_Q48': 'FkSgH1XjwTM',
        'VIDEO_ID_Q49': 'IZqd3lxSojY',
        'VIDEO_ID_Q50': 'tpP4ZXVD8SE',
        
        // Q51-Q70
        'VIDEO_ID_Q51': 'MmVH26Gwx1Q',
        'VIDEO_ID_Q52': 'OwaTHVwpzgY',
        'VIDEO_ID_Q53': 'tqPG7fjTGe8',
        'VIDEO_ID_Q54': 'Eo2NmcqDmZ4',
        'VIDEO_ID_Q55': 'tO0Os1XrDbE',
        'VIDEO_ID_Q56': 'l3VBGEGXF2s',
        'VIDEO_ID_Q57': 'V_A87mNTir0',
        'VIDEO_ID_Q58': 'AKSPGkLtWCo',
        'VIDEO_ID_Q59': 'LGeONL65Qhc',
        'VIDEO_ID_Q60': 'EQ-AV_tC75Q',
        'VIDEO_ID_Q61': 'I2hxftG2IzU',
        'VIDEO_ID_Q62': 'gGbSbQH_xDw',
        'VIDEO_ID_Q63': 'SpEACm81A9Q',
        'VIDEO_ID_Q64': 'w6DVwOpRWM0',
        'VIDEO_ID_Q65': 'SONMFkguR2I',
        'VIDEO_ID_Q66': 'k0bQzCv5ABE',
        'VIDEO_ID_Q67': 'KDquOGeEGbw',
        'VIDEO_ID_Q68': 'Ck1dqiWNL_4',
        'VIDEO_ID_Q69': 'whnNlFUM6k8',
        'VIDEO_ID_Q70': 'wLGMM1VjxNs',
        
        // Q71-Q90
        'VIDEO_ID_Q71': 'tc62Pqfr-E4',
        'VIDEO_ID_Q72': 'a5ZobqLsiWY',
        'VIDEO_ID_Q73': 'qJ9REzHGSrk',
        'VIDEO_ID_Q74': 'l94qmImFgIo',
        'VIDEO_ID_Q75': 'PPsiux4geJ4',
        'VIDEO_ID_Q76': 'Rfr34oTG7CU',
        'VIDEO_ID_Q77': 'uF81Lj447JU',
        'VIDEO_ID_Q78': 'jk9gJNZ66Nc',
        'VIDEO_ID_Q79': 'u_vw7bz51XM',
        'VIDEO_ID_Q80': 'bmFczs7eP7o',
        'VIDEO_ID_Q81': 'fEuj-tuseJs',
        'VIDEO_ID_Q82': 'Zg5ISAjtQsw',
        'VIDEO_ID_Q83': 'aoBOyIjAorw',
        'VIDEO_ID_Q84': 'CG7qoec2VxY',
        'VIDEO_ID_Q85': 'Quco4fYLH7U',
        'VIDEO_ID_Q86': 'FLIRvfkDEs8',
        'VIDEO_ID_Q87': '-ZYqWOGiDRY',
        'VIDEO_ID_Q88': 'LYZ_4vqq0L4',
        'VIDEO_ID_Q89': 'a3JXQ8VbPGs',
        'VIDEO_ID_Q90': 'cEsx-q-uFY0',
        
        // Q91-Q100
        'VIDEO_ID_Q91': 'cEsx-q-uFY0',
        'VIDEO_ID_Q92': 'cEsx-q-uFY0',
        'VIDEO_ID_Q93': 'cEsx-q-uFY0',
        'VIDEO_ID_Q94': 'cEsx-q-uFY0',
        'VIDEO_ID_Q95': 'cEsx-q-uFY0',
        'VIDEO_ID_Q96': 'cEsx-q-uFY0',
        'VIDEO_ID_Q97': 'cEsx-q-uFY0',
        'VIDEO_ID_Q98': 'cEsx-q-uFY0',
        'VIDEO_ID_Q99': 'cEsx-q-uFY0',
        'VIDEO_ID_Q100': 'cEsx-q-uFY0'
    };
    
    const videoId = videoMap[placeholderId] || placeholderId;
    
    // 플레이스홀더인 경우 경고 메시지 표시
    if (videoId.startsWith('VIDEO_ID_')) {
        console.warn(`YouTube 비디오 ID가 설정되지 않았습니다: ${placeholderId}`);
    }
    
    return videoId;
}

// 시간 포맷팅 (초 -> MM:SS)
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// 스크롤 애니메이션 초기화
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Q&A 카드에 애니메이션 적용
    const qaCards = document.querySelectorAll('.qa-card');
    qaCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// 페이지 로드 시 YouTube API 확인
if (typeof YT === 'undefined') {
    // YouTube API가 로드되지 않았으면 직접 로드
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    const firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    
    // 전역 함수로 설정
    window.onYouTubeIframeAPIReady = onYouTubeIframeAPIReady;
} else {
    onYouTubeIframeAPIReady();
}
