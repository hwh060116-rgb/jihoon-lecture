/* =========================================================
   강의·일기 내용은 이 파일만 고치면 됩니다.
   - cat: "concept"(개념) 또는 "strategy"(시험 공략법)
   - subject: "경제수학" | "수리통계" | "미시경제" | "거시경제" | "기타"
   - short: 썸네일 위에 크게 들어갈 짧은 문구 (없으면 제목 사용)
   - youtube: 유튜브 주소 (있으면 썸네일도 자동으로 유튜브 썸네일 사용)
   - thumb: 직접 만든 썸네일 이미지 경로 (선택, 예: "images/lec01.jpg")
   - files: files 폴더에 넣은 자료
   ※ 아래 내용은 예시입니다.
   ========================================================= */

window.SITE = {
  title: "지훈의 편입 강의실",
  headline: "공부한 걸, 강의로.",
  tagline: "연세대 경제·통계 편입을 준비하며 직접 공부한 개념과 시험 공략법을 정리합니다."
};

window.LECTURES = [
  {
    cat: "concept", subject: "경제수학", date: "2026-11-30",
    short: "라그랑주\n한 번에 끝내기",
    title: "[경제수학] 라그랑주 승수법 — 제약 최적화를 한 번에 정리",
    youtube: "",
    desc: "제약 하 최적화의 기본. 1계 조건 세우는 법과 승수의 경제적 의미(잠재가격)까지.",
    files: [{ name: "라그랑주 요약노트.pdf", path: "files/lagrange.pdf" }]
  },
  {
    cat: "concept", subject: "수리통계", date: "2026-11-28",
    short: "MGF 완전 정복",
    title: "[수리통계] 적률생성함수(MGF) — 정의부터 분포 판별까지",
    youtube: "", desc: "MGF로 평균·분산 구하기, 독립 합의 분포 판별.", files: []
  },
  {
    cat: "concept", subject: "미시경제", date: "2026-11-26",
    short: "슬러츠키 방정식",
    title: "[미시경제] 대체효과와 소득효과, 슬러츠키 방정식으로 쪼개기",
    youtube: "", desc: "", files: []
  },
  {
    cat: "concept", subject: "거시경제", date: "2026-11-24",
    short: "IS-LM 30분 정리",
    title: "[거시경제] IS-LM 모형 30분 정리",
    youtube: "", desc: "", files: []
  },
  {
    cat: "strategy", subject: "수리통계", date: "2026-11-29",
    short: "연세대 수리통계\n기출 해부",
    title: "연세대 수리통계 기출 유형 분석 — 무엇이 반복해서 나오나",
    youtube: "", desc: "자주 나오는 유형: MGF, 변수변환, 최대우도추정. 시간 배분 팁 포함.", files: []
  },
  {
    cat: "strategy", subject: "경제수학", date: "2026-11-27",
    short: "경제수학\n시간 배분법",
    title: "경제수학 시험장에서 버릴 문제 고르는 법",
    youtube: "", desc: "", files: []
  }
];

window.DIARY = [
  {
    date: "2026-11-30",
    title: "강의실 오픈",
    body: "오늘부터 공부한 내용을 강의로 정리해서 올리기로 했다.\n가르치면서 제일 많이 배우는 건 나일 듯.",
    images: []
  }
];
