export const audiences = [
  { id: "council", label: "지방의원·정책지원관", summary: "조례 검토 메모, 예산 질의서, 5분 발언문을 작성합니다." },
  { id: "public", label: "공무원", summary: "행정 문서를 작성하고 정책 발표 전 주민 반응을 가늠합니다." },
  { id: "business", label: "기업·실무자", summary: "업무 도구 제작, 데이터 분석, 글쓰기와 매체 운영을 실습합니다." },
] as const;

export type Course = {
  slug: string;
  group: (typeof audiences)[number]["id"];
  title: string;
  audience: string;
  outcome: string;
  format: string;
  method: string;
  programs?: { name: string; desc: string }[];
  curriculum: string[];
};

export const courses: Course[] = [
  {
    slug: "council-ai",
    group: "council",
    title: "AI 의정교육",
    audience: "지방의원·정책지원관·전문위원·의회사무국",
    outcome: "위험 점검표, 조례·법령 검토 메모, 행정사무감사 자료요구서, 예산 질의서, 5분 발언문, 보도자료",
    format: "3시간, 1일, 2일, 4주 온라인",
    method: "지역 현안과 의정 자료로 실습합니다. 강의와 시연 후 각자 문서를 작성하고 발표하며 의견을 나눕니다.",
    programs: [
      { name: "3시간 특강", desc: "핵심 개념과 대표 문서 작성 시연·실습" },
      { name: "1일 6시간 표준", desc: "6교시 동안 문서 6종 작성" },
      { name: "2일 심화", desc: "상임위 소관과 지역 현안에 맞춘 실습" },
      { name: "4주 온라인 실습반", desc: "매주 문서를 작성하고 피드백 받기" },
    ],
    curriculum: [
      "AI 답변을 원문과 대조하고 개인정보와 선거법 관련 위험 점검하기",
      "조례·법령·판례에서 위임 근거와 유사 사례 찾기",
      "사업 자료에서 쟁점을 찾아 감사 자료요구서 작성하기",
      "집행률, 증감, 성과지표, 불용액과 이월액을 살펴 예산 질의서 쓰기",
      "문제와 근거, 주민에게 미치는 영향, 대안을 담아 5분 발언과 시정질문 준비하기",
      "주민이 읽기 쉽게 보도자료와 의정활동 보고서 쓰기",
    ],
  },
  {
    slug: "local-gov-staff",
    group: "public",
    title: "공무원 AI 실무교육",
    audience: "중앙·지방 공무원과 공공기관 실무자",
    outcome: "보고서·검토의견서 초안, 법령·조례 검토 메모, 행정사무감사 답변자료, 보도자료와 주민 안내문",
    format: "2시간, 1일, 1박 2일",
    method: "사전 설문으로 시간표를 조정합니다. 인터넷망 PC에서 별도 설치 없이 웹 AI, 한글, 엑셀과 공개·비식별 자료를 사용합니다.",
    programs: [
      { name: "2시간 특강", desc: "AI 사용 원칙과 대표 업무 한 가지 시연·실습" },
      { name: "1일 6시간", desc: "업무 문서 3종 작성과 원문 대조" },
      { name: "1박2일 심화", desc: "약 12시간 실습, 저녁 업무 상담과 개인별 발표" },
    ],
    curriculum: [
      "입력하면 안 되는 자료 알아보기, 기관 계정과 개인 계정 구분하기",
      "보고서와 검토의견서를 쓰고 원자료와 대조하기",
      "법령과 조례의 근거 조항을 공식 원문에서 확인하고 다른 지역 사례 비교하기",
      "엑셀로 통계를 정리하고 반복 서식 작업 줄이기",
      "의회 자료요구와 행정사무감사에 대한 답변 준비하기",
      "보도자료와 주민 안내문을 쓰고 수치·출처·개인정보 점검하기",
    ],
  },
  {
    slug: "fcia-apex",
    group: "public",
    title: "FCIA APEX 정책 수용성 진단",
    audience: "단체장·지자체 정책팀·의회",
    outcome: "이해관계자 집단과 메시지별로 예상 지지와 반발을 정리한 진단 보고서와 메시지 전략",
    format: "가상 시민 모의실험과 실측 교차검증",
    method: "정책 발표 전에 공개 데이터로 구성한 가상 시민 패널의 반응을 살핍니다. 가설을 세우기 위한 진단으로 실제 조사와 대조해야 합니다.",
    curriculum: [
      "정책과 핵심 메시지 정하기",
      "이해관계자 8개 집단과 메시지 4종을 조합해 32개 항목 만들기",
      "가상 시민 패널로 반응 모의실험하기",
      "집단별로 예상 지지와 반발이 갈리는 지점 찾기",
      "진단 보고서를 작성하고 실제 조사로 확인할 사항 정리하기",
    ],
  },
  {
    slug: "ai-literacy",
    group: "business",
    title: "AI 활용교육",
    audience: "실무자·기획자·프로젝트 관리자, 코딩 입문자",
    outcome: "본인 업무에 필요한 도구나 웹사이트를 만들어 배포합니다.",
    format: "도구 설치부터 배포까지 실습",
    method: "직접 해결할 업무를 정하고 AI 코딩 도구에 말로 요청하며 제작합니다.",
    curriculum: [
      "Claude Code와 Codex 설치 및 API 키 설정하기",
      "일상 언어로 기능을 설명하고 결과 수정하기",
      "업무 문제를 구체화해 작은 도구 만들기",
      "웹사이트나 자동화 도구 배포하기",
      "오류를 찾아 고치고 동작 확인하기",
    ],
  },
  {
    slug: "data-agent",
    group: "business",
    title: "AI 데이터 에이전트 과정",
    audience: "AI 도입과 데이터 업무를 맡은 재직자, 코딩 경험이 없는 기획·사업 담당자",
    outcome: "데이터 충돌 탐지 코드, 메타데이터 목록 생성기, 지표 정의서, 에이전트 채점 코드",
    format: "주 1회 3시간, 단계별 수강",
    method: "개인지도, 4인 이내 소그룹 또는 기업 출강으로 진행합니다. Claude Code, Python, DuckDB를 사용합니다.",
    programs: [
      { name: "1단계 실무 프로젝트", desc: "1~9회, 27시간" },
      { name: "2단계 데이터 원천과 정의", desc: "10~14회, 15시간" },
      { name: "3단계 업무 지식과 에이전트 검증", desc: "15~20회, 18시간" },
    ],
    curriculum: [
      "업무 과제를 찾아 시제품을 배포하고 검수하기",
      "공공데이터에서 충돌 유형을 찾고 기준이 되는 데이터 정하기",
      "규칙 위반을 찾아내는 검사 코드 작성하기",
      "지표 계산식과 예외 규칙, 원본 항목을 SQL로 정의하기",
      "에이전트가 도구를 통해 지표와 업무 지식을 읽도록 구성하기",
      "20문항으로 정답률을 확인하고 오답 원인을 분류한 뒤 새 데이터베이스에 적용하기",
    ],
  },
  {
    slug: "ai-writing",
    group: "business",
    title: "AI 글쓰기",
    audience: "보고서·원고·보도자료·단행본 작성자",
    outcome: "본인 문체로 다듬고 사실과 출처를 확인한 발행용 원고",
    format: "본인 원고·문서로 실습",
    method: "실제 원고로 자료 조사부터 퇴고와 검증까지 실습합니다. 필요하면 영어나 일본어로 번역합니다.",
    curriculum: [
      "자료를 모아 1차 출처와 대조하기",
      "초안을 쓰고 본인 문체 살리기",
      "번역투와 기계적인 나열 다듬기",
      "사실과 인용, 출처 검증하기",
      "영어·일본어 번역과 발행 형식 정리하기(선택)",
    ],
  },
  {
    slug: "solo-media",
    group: "business",
    title: "AI 1인매체 운영",
    audience: "1인 미디어·뉴스레터·블로그·유튜브 운영자",
    outcome: "본인 채널에서 소재 수집부터 편집, 정기 발행과 배포까지 자동화하는 절차",
    format: "본인 채널로 실습",
    method: "운영하는 채널에 맞춰 AI 기자단과 정기 뉴스레터 발행을 설정합니다.",
    curriculum: [
      "채널의 성격과 발행 주기, 필자별 이름과 역할 정하기",
      "소재 수집과 선별 자동화하기",
      "초안 작성과 편집 절차 정하기",
      "뉴스레터와 소셜 미디어 정기 발행·배포 자동화하기",
      "혼자서 지속할 수 있는 운영 일정 짜기",
    ],
  },
];

export function findCourse(slug: string) {
  return courses.find((item) => item.slug === slug);
}

export const consulting = [
  { title: "AI 지방의정 에이전트 구축", description: "법령 검색, 예·결산 분석, 질의서 작성을 자동화하는 의정 전용 AI를 설계하고 구축합니다." },
  { title: "지방자치 AX 전환", description: "기관의 AI 활용 원칙과 책임 체계, 개인정보 관리 방안, 단계별 도입 계획을 세웁니다." },
];

export const decks = [
  { title: "AI 데이터 에이전트 과정 소개", path: "data-agent", size: "10장", description: "정의, 생성, 검수, 결정의 네 단계와 20회 수업 구성을 소개합니다." },
  { title: "AI 코딩 개념강의 0~9강", path: "ai-coding", size: "145장", description: "에이전트 운영, 코딩 절차, 웹 서비스의 구성과 AI의 작동 방식을 다룹니다." },
  { title: "기업AX 리더 실무특강", path: "leader-ax", size: "36장", description: "업무 재설계와 지식 관리, 협업, 업무가 지연되는 원인과 AI 도입 판단을 다룹니다." },
];
