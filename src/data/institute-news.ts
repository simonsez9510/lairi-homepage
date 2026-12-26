export type NewsLink = { label: string; href: string };
export type NewsBlock = string | { items: (string | NewsLink)[] };
export type InstitutePost = { slug: string; title: string; category: string; date: string; body: NewsBlock[] };

export const instituteNews: InstitutePost[] = [
  {
    slug: "jungnang-webtoon-academy-agreement",
    title: "중랑구와 업무협약, 직원 교육에 「웹툰연수원」 도입",
    category: "보도",
    date: "2026-12-24",
    body: [
      "지방자치혁신연구원이 2026년 12월 23일 서울 중랑구와 공무원 교육 업무협약을 맺었습니다. 중랑구 직원은 2027년 12월 31일까지 「웹툰연수원」의 모든 과정을 무료로 이용할 수 있습니다.",
      "중랑구는 직원이 필요한 과정을 골라 자신의 일정에 맞춰 배우는 '수요자 주도형 교육'을 2027년부터 시작한다고 밝혔습니다. 웹툰연수원은 조직문화, 적극행정, 청렴, 갑질 예방, AI 행정혁신을 웹툰으로 배우는 공무원 교육 사이트입니다.",
      "협약 소식은 12월 24일 14개 매체에 보도됐습니다.",
      {
        items: [
          { label: "서울신문", href: "https://go.seoul.co.kr/news/newsView.php?id=20261224500172" },
          { label: "국제뉴스", href: "https://www.gukjenews.com/news/articleView.html?idxno=3791803" },
          { label: "잡포스트", href: "https://www.job-post.co.kr/news/articleView.html?idxno=247806" },
          { label: "웹이코노미", href: "https://www.webeconomy.co.kr/news/articleView.html?idxno=2429442" },
          { label: "시정일보", href: "https://www.sijung.co.kr/news/articleView.html?idxno=444569" },
          { label: "서울시티", href: "https://www.seoulcity.co.kr/news/articleView.html?idxno=553935" },
          { label: "중랑신문", href: "https://www.jungnangnews.kr/news/articleView.html?idxno=12125" },
          { label: "세계타임즈", href: "https://www.thesegye.com/news/view/1065568886636685" },
          { label: "한경일보", href: "https://www.hkilbo.kr/news/articleView.html?idxno=157735" },
          { label: "경인신문", href: "http://www.asn24.com/news/articleView.html?idxno=606125" },
          { label: "한국미디어뉴스", href: "https://www.kitvnews.co.kr/news/article.html?no=1710089" },
          { label: "한국산업안전뉴스", href: "https://www.kisnews.net/749953" },
          { label: "케이에스피뉴스", href: "https://kspnews.com/2944765" },
          { label: "정필", href: "http://www.jeongpil.com/2814988" },
        ],
      },
      { items: [{ label: "웹툰연수원 바로가기", href: "https://edu.jachinews.kr" }] },
    ],
  },
  {
    slug: "webtoon-academy-launch",
    title: "초실행관 작가와 협약, 공무원 웹툰 교육 「웹툰연수원」 운영 시작",
    category: "보도",
    date: "2026-12-22",
    body: [
      "지방자치혁신연구원이 웹툰 「AX 공무원」을 쓴 초실행관 작가와 협약을 맺고, 공무원 웹툰 교육 사이트 「웹툰연수원」을 운영하고 있습니다. 초실행관은 현직 지방자치단체 국장의 필명입니다.",
      "웹툰을 보면서 장면마다 \"나라면 어떻게 할까?\"를 고르고 해설을 읽는 방식입니다. 강의 끝에 실천 과제와 교육평가를 마치면 수료증을 받습니다.",
      { items: ["초실행관 작가: 웹툰과 교육 콘텐츠 기획·제작", "지방자치혁신연구원: 교육 플랫폼 개발·운영, 홍보"] },
      "「매달 1일, 리셋」, 「AX 공무원: PROJECT X」, 「오싹한 갑질」을 비롯해 조직문화, AI 행정혁신, 갑질 예방, 청렴을 다룬 웹툰 과정 9개가 열려 있습니다. 세 과정의 1강은 로그인 없이 볼 수 있습니다.",
      {
        items: [
          { label: "웹툰연수원 바로가기", href: "https://edu.jachinews.kr" },
          { label: "초실행관 작가 인터뷰(지방자치혁신뉴스)", href: "https://www.jachinews.kr/news/articleView.html?idxno=395" },
        ],
      },
    ],
  },
  {
    slug: "jachiai-joint-venture-speechlog",
    title: "자치아이, 스피치로그·선명에이엑스랩과 공동사업 시작",
    category: "보도",
    date: "2026-10-16",
    body: [
      "지방의회 의정 지원 AI 서비스 「자치아이」를 스피치로그㈜, ㈜선명에이엑스랩과 함께 개발·운영하기로 하고, 2026년 10월 16일 공동사업계약을 맺었습니다.",
      "자치아이는 『지방의정 AI로 혁신하라』에서 다룬 조례 검토, 예산 분석, 행정사무감사 준비를 지방의원과 의회 직원이 직접 쓸 수 있게 만든 서비스입니다. 이번 계약으로 세 기관의 역할을 나눴습니다.",
      { items: ["지방자치혁신연구원: 서비스 기획과 품질, 브랜드", "스피치로그: 개발과 운영", "선명에이엑스랩: 총판과 홍보"] },
      { items: [{ label: "자치아이 바로가기", href: "https://jachiai.kr" }] },
    ],
  },
];

export const findPost = (slug: string) => instituteNews.find((post) => post.slug === slug);
