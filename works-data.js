/* ───────────── MOYS 작품 목록 ─────────────
   이 파일만 고치면 메인 페이지와 Works 페이지에 함께 반영됩니다.

   새 영상 추가: 아래 { ... } 한 줄을 복사해서 원하는 위치에 붙여 넣고 내용만 바꾸세요.
   - id    : YouTube 주소의 v= 뒤 11자리
             (예: youtube.com/watch?v=jZU1Joc-W4o  →  jZU1Joc-W4o)
   - title : 화면에 보일 제목
   - category : Works 페이지 분류. "Film" 또는 "A.I" 중 하나를 그대로 적어 주세요.
   - tag      : 카드 오른쪽에 작게 붙는 설명 (행사, 인터뷰 등 자유롭게)
   목록의 위쪽에 있을수록 먼저 보입니다. 줄 끝의 쉼표(,)는 지우지 마세요. */

window.MOYS_WORKS = [
  { id: "jZU1Joc-W4o", title: "청주 오스코 TYM DAY", category: "Film", tag: "행사" },
  { id: "GGqaKd-lGi8", title: "새만금 베일러 트랙터 교육", category: "Film", tag: "교육" },
  { id: "ki_D3uJ-cQQ", title: "광주 TYM DAY", category: "Film", tag: "행사" },
  { id: "7blX0tGTlAA", title: "GS건설 본부장 인터뷰", category: "Film", tag: "인터뷰" },
  { id: "Ybt6FJmdg54", title: "농협경제지주 TVC", category: "Film", tag: "TVC" },
  { id: "eemR-mcFDf0", title: "ISEKI 이삭기 및 옥천공장 인터뷰", category: "Film", tag: "인터뷰" },
];

/* ───────────── Works 페이지 쇼릴 ─────────────
   탭(Film, A.I)마다 위쪽 큰 화면에 나올 쇼릴을 정해요. 둘 중 하나만 채우면 돼요.
   - file    : 저장소에 올린 영상 파일 이름 (예: "reel-works.mp4"). 소리 없이 반복 재생되고 '소리 켜기' 버튼이 생겨요.
   - youtube : YouTube 영상 주소의 v= 뒤 11자리
   - desc    : 탭 아래에 보일 한 줄 설명 (비워 둬도 돼요)
   - sub     : 쇼릴에 마우스를 올렸을 때 제목 아래 뜨는 문구 (비워 둬도 돼요)
   둘 다 비어 있거나 파일이 아직 없으면 빈 화면에 마우스를 올렸을 때 제목만 보여요. */

window.MOYS_REELS = {
  "Film":  { file: "reel-works.mp4", youtube: "", desc: "커머셜, 브랜드필름, 뮤직비디오, 행사, 교육 등", sub: "Commercial, Brand Film, Music Video ETC" },
  "A.I":   { file: "reel-ai.mp4",    youtube: "", desc: "", sub: "" },
};

/* ───────────── 메인 화면 쇼릴 ─────────────
   메인 첫 화면 16:9 자리에 소리 없이 계속 반복 재생될 쇼릴이에요. 둘 중 하나만 채우면 돼요.
   - file    : 저장소에 올린 영상 파일 이름. 기본값은 Film 탭 쇼릴과 같은 파일이에요.
   - youtube : YouTube 영상 주소의 v= 뒤 11자리 (채우면 file 대신 이걸 씀) */

window.MOYS_HERO = { file: "reel-works.mp4", youtube: "" };
