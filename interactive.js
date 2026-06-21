/**
 * SAMSUNG LIONS - 통합 인터랙티브 제어 스크립트 (interactive.js)
 * 모든 HTML 페이지의 버튼 상호작용과 모달 동작을 통합 제어합니다.
 */

document.addEventListener("DOMContentLoaded", () => {
    // 1. GNB JOIN CLUB 버튼 이벤트 바인딩
    const joinBtns = document.querySelectorAll(".join-btn");
    joinBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            openJoinModal();
        });
    });

    // 2. 가입 멤버십 모달 동적 생성 및 바디 추가 (만약 존재하지 않을 시)
    initJoinModal();

    // 3. 페이지별 고유 버튼 상호작용 초기화
    initPageSpecificInteractions();
});

/* ==========================================================================
   [1] LIONS MEMBERSHIP 가입 모달 제어
   ========================================================================== */
function initJoinModal() {
    if (document.getElementById("join-membership-modal")) return;

    const modalHtml = `
        <div id="join-membership-modal" class="neon-modal-overlay">
            <div class="neon-modal-card">
                <div class="modal-header">
                    <h3>🦁 LIONS MEMBERSHIP 가입</h3>
                    <button class="modal-close-btn" onclick="closeJoinModal()">&times;</button>
                </div>
                <form id="modal-join-form" onsubmit="submitJoinForm(event)">
                    <p class="modal-intro">푸른 피의 사자단의 일원이 되어 홈경기 우선 예매권 및 특별 어센틱 굿즈 혜택을 누리세요!</p>
                    <div class="modal-input-group">
                        <label for="join-name">성함</label>
                        <input type="text" id="join-name" placeholder="이름을 입력하세요" required>
                    </div>
                    <div class="modal-input-group">
                        <label for="join-email">이메일 주소</label>
                        <input type="email" id="join-email" placeholder="example@samsung.com" required>
                    </div>
                    <div class="modal-input-group">
                        <label for="join-cheer">사자 군단을 향한 응원 한마디</label>
                        <textarea id="join-cheer" rows="2" placeholder="전설이 되어라! 최강 삼성 파이팅!" required></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary modal-submit-btn">가입 신청하기</button>
                </form>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML("beforeend", modalHtml);
}

function openJoinModal() {
    const modal = document.getElementById("join-membership-modal");
    if (modal) {
        modal.classList.add("active");
    }
}

function closeJoinModal() {
    const modal = document.getElementById("join-membership-modal");
    if (modal) {
        modal.classList.remove("active");
    }
}

function submitJoinForm(e) {
    e.preventDefault();
    const nameInput = document.getElementById("join-name");
    const name = nameInput ? nameInput.value.trim() : "팬";
    alert(`🎉 ${name}님, 삼성 라이온즈 멤버십 가입 신청이 성공적으로 접수되었습니다!\n귀하의 이메일로 가입 축하 기프트 쿠폰이 발송될 예정입니다.`);
    closeJoinModal();
    const form = document.getElementById("modal-join-form");
    if (form) form.reset();
}

/* ==========================================================================
   [2] 유튜브 비디오 모달 플레이어 제어 (index.html, youtube.html 공통)
   ========================================================================== */
function initVideoModal() {
    if (document.getElementById("video-player-modal")) return;

    const modalHtml = `
        <div id="video-player-modal" class="neon-modal-overlay">
            <div class="neon-modal-card wide-modal">
                <div class="modal-header">
                    <h3 id="video-modal-title">삼성 라이온즈 하이라이트</h3>
                    <button class="modal-close-btn" onclick="closeVideoModal()">&times;</button>
                </div>
                <div class="video-iframe-container">
                    <iframe id="video-player-iframe" src="" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML("beforeend", modalHtml);
}

function playVideo(videoTitle, youtubeUrl) {
    initVideoModal();
    const modal = document.getElementById("video-player-modal");
    const iframe = document.getElementById("video-player-iframe");
    const titleEl = document.getElementById("video-modal-title");

    if (modal && iframe && titleEl) {
        titleEl.textContent = videoTitle;
        iframe.src = youtubeUrl;
        modal.classList.add("active");
    }
}

function closeVideoModal() {
    const modal = document.getElementById("video-player-modal");
    const iframe = document.getElementById("video-player-iframe");
    if (modal && iframe) {
        modal.classList.remove("active");
        iframe.src = ""; // 비디오 정지
    }
}

/* ==========================================================================
   [3] 구단 소식 뉴스 상세 모달 제어 (news.html)
   ========================================================================== */
function initNewsModal() {
    if (document.getElementById("news-detail-modal")) return;

    const modalHtml = `
        <div id="news-detail-modal" class="neon-modal-overlay">
            <div class="neon-modal-card">
                <div class="modal-header">
                    <h3 id="news-modal-title">구단 소식 상세 보기</h3>
                    <button class="modal-close-btn" onclick="closeNewsModal()">&times;</button>
                </div>
                <div class="news-modal-content">
                    <span id="news-modal-date" class="news-modal-date">DATE</span>
                    <p id="news-modal-body" style="white-space: pre-wrap;">본문 내용</p>
                </div>
                <button class="btn btn-primary" onclick="closeNewsModal()" style="width: 100%; margin-top: 25px;">확인</button>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML("beforeend", modalHtml);
}

function openNewsDetail(title, date, content) {
    initNewsModal();
    const modal = document.getElementById("news-detail-modal");
    const titleEl = document.getElementById("news-modal-title");
    const dateEl = document.getElementById("news-modal-date");
    const bodyEl = document.getElementById("news-modal-body");

    if (modal && titleEl && dateEl && bodyEl) {
        titleEl.textContent = title;
        dateEl.textContent = `PUBLISHED: ${date}`;
        bodyEl.textContent = content;
        modal.classList.add("active");
    }
}

function closeNewsModal() {
    const modal = document.getElementById("news-detail-modal");
    if (modal) {
        modal.classList.remove("active");
    }
}

/* ==========================================================================
   [4] 페이지별 특별 인터랙션 바인딩
   ========================================================================== */
function initPageSpecificInteractions() {
    const path = window.location.pathname;
    const page = path.substring(path.lastIndexOf('/') + 1);

    // [A] 홈 페이지 (index.html) & 유튜브 페이지 (youtube.html) 비디오 카드 바인딩
    if (page === "index.html" || page === "" || page === "youtube.html") {
        const videoCards = document.querySelectorAll(".video-card");
        videoCards.forEach(card => {
            card.style.cursor = "pointer";
            card.addEventListener("click", () => {
                const title = card.querySelector("h4") ? card.querySelector("h4").textContent : "삼성 라이온즈 매치 하이라이트";
                // 카드 내부 앵커의 href를 기반으로 임시 데모 유튜브 링크 바인딩 (임베드 주소로 변환)
                const embedUrl = "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"; // 데모 비디오
                playVideo(title, embedUrl);
            });
            
            // 카드 내부 a 링크 기본 동작 막기
            const anchor = card.querySelector("a");
            if (anchor) {
                anchor.addEventListener("click", (e) => {
                    e.preventDefault();
                });
            }
        });
    }

    // [A-2] 홈 페이지 (index.html) 구단 역사 타임라인 리빌 로직 바인딩
    if (page === "index.html" || page === "") {
        initHistoryTimelineReveal();
    }

    // [B] 아이덴티티 페이지 (identity.html) 엠블럼 클릭 다운로드 및 유니폼 팝업
    if (page === "identity.html") {
        // 엠블럼 클릭 시 다운로드 지원
        const emblemBg = document.querySelector(".emblem-bg");
        if (emblemBg) {
            emblemBg.style.cursor = "pointer";
            emblemBg.title = "공식 로고 SVG 다운로드";
            emblemBg.addEventListener("click", () => {
                const link = document.createElement("a");
                link.href = "삼성라이온.svg";
                link.download = "삼성라이온즈_공식엠블럼.svg";
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                alert("🦁 삼성 라이온즈 공식 엠블럼 SVG 파일이 정상적으로 다운로드되었습니다.");
            });
        }

        // 유니폼 상세 확대 팝업
        const homeUniform = document.querySelector(".uniform-item:first-child");
        const awayUniform = document.querySelector(".uniform-item:last-child");

        if (homeUniform) {
            homeUniform.style.cursor = "pointer";
            homeUniform.addEventListener("click", () => {
                showUniformPopup("AUTHENTIC HOME UNIFORM", "삼성 라이온즈의 전통 로열 블루 컬러와 레트로 화이트 스트라이프 배색이 어우러진 정통 2026시즌 어센틱 홈 유니폼 스펙입니다. 가슴 부근에는 은은한 네온 블루 엠블럼이 부착되어 기품을 선사합니다.");
            });
        }
        if (awayUniform) {
            awayUniform.style.cursor = "pointer";
            awayUniform.addEventListener("click", () => {
                showUniformPopup("AUTHENTIC AWAY UNIFORM", "심해의 깊은 다크 블루와 에너제틱 네온 사이언 배지가 대비를 이루는 2026시즌 원정 어센틱 유니폼 스펙입니다. 흡습 속건의 하이 컴프레션 스마트 스포츠 웨어 기술이 전면 집약되었습니다.");
            });
        }
    }

    // [C] 뉴스 페이지 (news.html) 기사 상세 보기 팝업 바인딩
    if (page === "news.html") {
        const newsCards = document.querySelectorAll(".news-card");
        
        // 미리 작성된 뉴스 기사 본문들
        const newsContents = {
            "2026시즌 'WIN OR WOW' 홈 3연전 만원 관중 달성": "삼성 라이온즈가 라팍에서 열린 이번 홈 3연전 전 경기 매진(만원 관중)을 기록하며 뜨거운 푸른 사자들의 함성을 자아냈습니다.\n\n구단은 직관을 와 주신 모든 패밀리 회원분들에게 '네온 블루 타올'과 특별 한정판 어센틱 스티커 팩을 전수 지급하였으며, 경기장 외부 라이팅쇼 연출을 통해 팬들의 응원에 아낌없이 보답하였습니다. 기세를 이어 다가오는 경기에서도 승리와 환희의 순간을 보장하겠습니다.",
            "라이온즈 파크 '스마트 존' 푸드 테크 오더 신설": "대구 삼성 라이온즈 파크가 팬들의 경기 관람 편의성과 대기 시간 감축을 획득하기 위해 스마트 오더 및 인공지능 배달 푸드 존을 공식 오픈하였습니다.\n\n관중석에 배치된 NFC 및 QR 스티커를 태그하여 좌석에서 직접 먹거리를 주문하면 원하는 이닝에 바로 수령이 가능합니다. 이로써 팬들은 홈런의 긴박한 타이밍을 단 1초도 놓치지 않고 쾌적하게 경기를 누리게 되었습니다.",
            "로열 블루 어센틱 유니폼 2차 완판 및 추가 예약 개시": "출시와 동시에 역대급의 호평을 받으며 1차 사전 물량이 완판되었던 '2026 로열 블루 어센틱 유니폼'의 2차 예약 판매가 조기 품절을 기록하였습니다.\n\n이에 감사하며 긴급 라인 증설을 통해 추가 생산 3차 예약을 금일부터 전면 개시합니다. 추가 예약 기간 가입 신청자들에게는 무료 마킹 혜택을 확대 제공하오니 팬분들의 많은 응원 부탁드립니다."
        };

        newsCards.forEach(card => {
            card.style.cursor = "pointer";
            card.addEventListener("click", () => {
                const title = card.querySelector("h4").textContent;
                const date = card.querySelector(".news-date").textContent;
                const content = newsContents[title] || "상세 기사 본문을 준비하고 있습니다. 잠시 후 다시 확인해 주시기 바랍니다.";
                openNewsDetail(title, date, content);
            });
        });
    }
}

/* 유니폼 전용 간단 확대 팝업 제어 */
function showUniformPopup(title, desc) {
    initNewsModal();
    const modal = document.getElementById("news-detail-modal");
    const titleEl = document.getElementById("news-modal-title");
    const dateEl = document.getElementById("news-modal-date");
    const bodyEl = document.getElementById("news-modal-body");

    if (modal && titleEl && dateEl && bodyEl) {
        titleEl.textContent = title;
        dateEl.textContent = "COLLECTION: 2026 AUTHENTIC";
        bodyEl.textContent = desc;
        modal.classList.add("active");
    }
}

/* ==========================================================================
   [5] ABOUT LIONS: 구단 역사 스크롤-애니메이션 엔진
   ========================================================================== */
function initHistoryTimelineReveal() {
    const timelineItems = document.querySelectorAll(".scroll-reveal-item");
    const fillLine = document.querySelector(".timeline-axis-fill");
    const container = document.querySelector(".history-timeline-container");

    if (timelineItems.length === 0 || !fillLine || !container) return;

    // 1. Intersection Observer로 타임라인 카드 페이드인(revealed) 효과 처리
    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    timelineItems.forEach(item => {
        observer.observe(item);
    });

    // 2. 윈도우 스크롤 이벤트를 통해 좌측 세로 게이지 라인 높이 동적 매핑
    window.addEventListener("scroll", () => {
        const containerRect = container.getBoundingClientRect();
        const containerHeight = containerRect.height;
        const containerTop = window.scrollY + containerRect.top;
        const scrollPosition = window.scrollY + (window.innerHeight * 0.65); // 화면 중간보다 아래 기준

        let progress = 0;
        if (scrollPosition > containerTop) {
            progress = ((scrollPosition - containerTop) / containerHeight) * 100;
        }
        
        progress = Math.min(Math.max(progress, 0), 100);
        fillLine.style.height = `${progress}%`;
    });
}
