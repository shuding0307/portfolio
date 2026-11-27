import type { Role, Text } from "@/lib/i18n";

/**
 * Everything on the page except the project cards.
 * Rich text: **bold**, ==highlight==.
 */

export const profile = {
  name: { en: "Suhyeon Lee", ko: "이수현" } as Text,
  email: "suhyun2116@gmail.com",
  github: "https://github.com/shuding0307",
  linkedin: "https://www.linkedin.com/in/suhyeon-lee-71a74539a/",
  /** Put the PDF in /public and set this to "/resume.pdf" to show the résumé buttons. */
  resume: null as string | null,
};

export const eyebrow: Text[] = [
  { en: "Open to Internship & Junior Opportunities", ko: "인턴·주니어 포지션 지원 중" },
  { en: "South Korea & Europe", ko: "한국 · 유럽" },
  { en: "Available from Feb 2027", ko: "2027년 2월부터 근무 가능" },
];

export type Tile = { big: Text; label: Text; tone?: "navy" | "pink"; wide?: boolean; spark?: number[] };

export type RoleCopy = {
  roleLabel: Text;
  title: Text;
  headline: Text;
  intro: Text;
  tiles: Tile[];
  strengthsSub: Text;
  strengths: { big: Text; title: Text; body: Text; tags: Text[] }[];
  skillsSub: Text;
  skills: { group: Text; items: Text[] }[];
  workSub: Text;
};

export const roles: Record<Role, RoleCopy> = {
  frontend: {
    roleLabel: { en: "Frontend", ko: "프론트엔드" },
    title: { en: "Suhyeon Lee · Frontend Developer", ko: "이수현 · 프론트엔드 개발자" },
    headline: {
      en: "Frontend developer who measures, improves, and ==proves it with numbers.==",
      ko: "측정하고, 개선하고, ==숫자로 증명==하는 프론트엔드 개발자.",
    },
    intro: {
      en: "I work with Next.js and TypeScript, and I measure before I change things. I raised a live community's mobile Lighthouse score from 82 to 97 and cut LCP by 44%, and launched an AI service solo that reached 394 visitors in under 4 weeks. I'm extending into the backend with FastAPI so I can build the full flow of a product.",
      ko: "Next.js와 TypeScript로 개발하고, 바꾸기 전에 먼저 측정합니다. 라이브 커뮤니티의 모바일 Lighthouse 점수를 82에서 97로 올리고 LCP를 44% 줄였으며, 혼자 출시한 AI 서비스로 4주 만에 방문자 394명을 만들었습니다. FastAPI로 백엔드까지 넓혀 제품의 전체 흐름을 구현하고 있습니다.",
    },
    tiles: [
      {
        big: "82 → 97",
        label: { en: "VSGG mobile Lighthouse score after SSR + hydration", ko: "SSR·hydration 적용 후 VSGG 모바일 Lighthouse 점수" },
        tone: "navy",
        wide: true,
        spark: [62, 70, 78, 100],
      },
      { big: "−44%", label: { en: "LCP, 4.14s → 2.33s", ko: "LCP 4.14초 → 2.33초" }, tone: "pink" },
      { big: "394", label: { en: "Augu visitors in the first 4 weeks", ko: "Augu 출시 4주 만의 방문자 수" } },
    ],
    strengthsSub: { en: "Measure, improve, and ship.", ko: "측정하고, 개선하고, 출시합니다." },
    strengths: [
      {
        big: "82 → 97",
        title: { en: "Performance as user experience", ko: "성능으로 만드는 사용자 경험" },
        body: {
          en: "On VSGG I treated slow loading as a UX problem: SSR with React Query hydration, code splitting and dependency cleanup took the mobile Lighthouse score from 82 to 97 and cut LCP by 44%.",
          ko: "VSGG에서 느린 로딩을 사용자 경험 문제로 보고, React Query hydration을 활용한 SSR, 코드 스플리팅, 의존성 정리로 모바일 Lighthouse 점수를 82에서 97로 올리고 LCP를 44% 줄였습니다.",
        },
        tags: ["Lighthouse", "LCP", { en: "Code splitting", ko: "코드 스플리팅" }],
      },
      {
        big: { en: "Real-time", ko: "실시간" },
        title: { en: "Real-time features and complex state", ko: "실시간 기능과 복잡한 상태" },
        body: {
          en: "I build screens where state changes constantly: group chat over STOMP with live read receipts and unread counts, multi-step schedule forms, and registration flows with up to 100 services per business.",
          ko: "상태가 계속 바뀌는 화면을 주로 만들어 왔습니다. STOMP 기반 그룹 채팅의 읽음 처리와 안 읽은 사람 수 실시간 갱신, 여러 단계의 일정 폼, 업체당 서비스 최대 100개를 다루는 등록 흐름을 구현했습니다.",
        },
        tags: ["WebSocket · STOMP", "Zustand", { en: "Forms", ko: "폼 설계" }],
      },
      {
        big: "394",
        title: { en: "From idea to a shipped product", ko: "아이디어에서 출시까지" },
        body: {
          en: "I take ideas all the way to users. I launched Augu solo and reached 394 visitors in under 4 weeks, then reworked it from user feedback. I'm extending into the backend with FastAPI to build the full flow of a product.",
          ko: "아이디어를 실제 사용자에게 닿을 때까지 만듭니다. Augu를 혼자 출시해 4주 만에 방문자 394명을 만들고 사용자 피드백으로 다시 고쳤습니다. FastAPI로 백엔드까지 넓혀 제품의 전체 흐름을 구현하고 있습니다.",
        },
        tags: [{ en: "Product launch", ko: "서비스 출시" }, { en: "User feedback", ko: "사용자 피드백" }, "FastAPI"],
      },
      {
        big: { en: "Team", ko: "협업" },
        title: { en: "Built with a team", ko: "팀과 함께 만듭니다" },
        body: {
          en: "Over 2 years of reviewed PRs on VSGG, a 6-person FatePet team with a planner and a designer, and team lead on PlanU. When another part breaks, I narrow down the cause before handing it over with fix options.",
          ko: "VSGG에서 2년 넘게 PR 리뷰를 거쳐 개발했고, FatePet은 기획·디자인을 포함한 6인 팀, PlanU는 팀장이었습니다. 다른 파트에서 오류가 나면 원인을 좁히고 수정안과 함께 넘깁니다.",
        },
        tags: [{ en: "Code review", ko: "코드 리뷰" }, { en: "Team lead", ko: "팀장" }, "Git"],
      },
    ],
    skillsSub: { en: "Tools I build with", ko: "주로 다루는 기술" },
    skills: [
      {
        group: { en: "Frontend", ko: "프론트엔드" },
        items: ["TypeScript", "JavaScript", "React", "Next.js", "React Query", "Zustand", "Tailwind CSS", "WebSocket"],
      },
      {
        group: { en: "Performance", ko: "성능 측정" },
        items: ["Lighthouse", "Core Web Vitals", { en: "Code splitting", ko: "코드 스플리팅" }, "SSR · Hydration"],
      },
      { group: { en: "Backend", ko: "백엔드" }, items: ["FastAPI", "REST APIs", "PostgreSQL"] },
      {
        group: { en: "Testing & Tools", ko: "테스트 · 도구" },
        items: ["Vitest", "pytest", "Storybook", "ESLint", "Git", "Docker", "Vercel"],
      },
    ],
    workSub: { en: "Projects I've shipped", ko: "직접 만들고 운영한 프로젝트" },
  },
  pm: {
    roleLabel: { en: "Tech PM", ko: "기술 PM" },
    title: { en: "Suhyeon Lee · Technical PM", ko: "이수현 · 기술 PM" },
    headline: {
      en: "I start from ==curiosity==, try it myself, and prove it with results.",
      ko: "==호기심==에서 출발해, 직접 시도하고 결과로 증명합니다.",
    },
    intro: {
      en: "\"Why is this page slow?\" became a 44% faster load. Wondering why so many creators asked for growth advice became Augu. I follow a question, try it myself with a survey, a measurement or a launch, and let the results decide. Then I work with planners, designers and backend developers until it's done.",
      ko: "\"이 페이지는 왜 느리지?\"라는 궁금증이 LCP 44% 개선이 됐고, 계정 성장 질문이 왜 이렇게 많은지 궁금했던 게 Augu가 됐습니다. 궁금한 게 생기면 설문, 측정, 출시로 직접 시도하고 결과로 판단합니다. 그리고 기획자, 디자이너, 백엔드 개발자와 맞춰 끝까지 매듭짓습니다.",
    },
    tiles: [
      {
        big: "91",
        label: {
          en: "People surveyed to find out why travelers skip shrinking regions (Tripick)",
          ko: "소멸 위기 지역을 찾지 않는 이유를 확인한 설문 응답자 수 (Tripick)",
        },
        tone: "navy",
        wide: true,
      },
      { big: "A+", label: { en: "4-person course project I led without a formal title", ko: "팀장 없이 진행을 이끈 4인 팀 프로젝트" }, tone: "pink" },
      { big: "394", label: { en: "Augu visitors in the first 4 weeks", ko: "Augu 출시 4주 만의 방문자 수" } },
    ],
    strengthsSub: {
      en: "Start from curiosity, scope it realistically, and close it out together.",
      ko: "호기심에서 시작하고, 현실적인 범위를 정하고, 함께 끝까지 매듭짓습니다.",
    },
    strengths: [
      {
        big: "91",
        title: { en: "Start from curiosity, then check", ko: "호기심에서 시작해 확인합니다" },
        body: {
          en: "Augu began with Reels full of growth-advice requests, Tripick with policy papers on shrinking regions. Then I check: 91 people surveyed for Tripick (81.3% named missing local information), and when Augu's first hypothesis proved only half right, I redesigned it.",
          ko: "Augu는 계정 성장 조언을 구하는 릴스에서, Tripick은 지역 소멸 정책 문헌에서 시작했습니다. 그다음엔 확인합니다. Tripick은 91명 설문으로 정보 부족(81.3%)을 확인했고, Augu는 첫 가설이 절반만 맞자 다시 설계했습니다.",
        },
        tags: [
          { en: "User survey", ko: "사용자 설문" },
          { en: "Problem framing", ko: "문제 정의" },
          { en: "User feedback", ko: "사용자 피드백" },
        ],
      },
      {
        big: "MVP",
        title: { en: "Scope with technical judgment", ko: "기술을 이해하고 범위를 정합니다" },
        body: {
          en: "Because I build too, I know what is hard. At Douzone Bizon I split an oversized plan into must-have, core and later tiers, cut the schema to match (37+ tables to 28), and we finished both the must-have and differentiating features by the deadline.",
          ko: "직접 만들기 때문에 무엇이 어려운지 압니다. 더존비즈온에서는 일정에 비해 많은 기획을 필수, 핵심 차별화, 고도화 세 단계로 나누고 스키마도 37개 이상에서 28개 테이블로 줄여, 마감 안에 필수와 차별화 기능까지 완성했습니다.",
        },
        tags: [
          { en: "MVP scoping", ko: "MVP 범위 설정" },
          { en: "DB schema", ko: "DB 스키마" },
          { en: "Tradeoffs", ko: "트레이드오프" },
        ],
      },
      {
        big: "A+",
        title: { en: "Align across roles and close it out", ko: "다른 직군과 맞추고 끝까지 매듭짓습니다" },
        body: {
          en: "7 of my 8 projects were team projects. I led a 4-person team with no named lead to an A+, ran a 6-person team through 3 QA rounds with issues split by frontend and backend owner, and brought the backend three options with tradeoffs for protected video.",
          ko: "프로젝트 8개 중 7개가 팀 프로젝트였습니다. 팀장이 없던 4인 팀을 이끌어 A+를 받았고, 6인 팀을 3차 QA까지 이끌며 이슈를 프론트·백엔드 담당자별로 나눴고, 보호 영상 문제는 해결안 3가지를 장단점과 함께 백엔드에 제안했습니다.",
        },
        tags: [{ en: "Cross-functional", ko: "직군 간 협업" }, { en: "Facilitation", ko: "회의 진행" }, "QA"],
      },
    ],
    skillsSub: { en: "How I work and what I build with", ko: "일하는 방식과 기술" },
    skills: [
      {
        group: { en: "Product", ko: "제품" },
        items: [
          { en: "Problem definition", ko: "문제 정의" },
          { en: "User surveys", ko: "사용자 설문" },
          { en: "Requirements & storyboards", ko: "요구사항·스토리보드" },
          { en: "Wireframes", ko: "와이어프레임" },
          { en: "MVP scoping", ko: "MVP 범위 설정" },
        ],
      },
      {
        group: { en: "Collaboration", ko: "협업" },
        items: [
          { en: "Meeting facilitation", ko: "회의 진행" },
          { en: "Decision docs in Notion", ko: "Notion 결정 기록" },
          { en: "Tradeoff proposals", ko: "트레이드오프 제안" },
          { en: "Teaching non-developers", ko: "비개발자 대상 강의" },
        ],
      },
      {
        group: { en: "Technical", ko: "기술" },
        items: [
          "Next.js",
          "TypeScript",
          "React",
          "FastAPI",
          "PostgreSQL",
          { en: "DB schema design", ko: "DB 스키마 설계" },
          "REST APIs",
        ],
      },
    ],
    workSub: { en: "Problem, decision, result", ko: "문제, 판단, 결과" },
  },
};

/** Tag colours from the approved mockup, keyed by the English label. */
export const tagColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#c9a400",
  React: "#1f8fb6",
  "Next.js": "#111",
  "React Query": "#e5484d",
  Zustand: "#5b4636",
  "Tailwind CSS": "#0ea5c6",
  WebSocket: "#6b4fd8",
  FastAPI: "#079e8a",
  "REST APIs": "#d9480f",
  PostgreSQL: "#336791",
  Vitest: "#6e9f18",
  pytest: "#0a7bbb",
  Storybook: "#e1477f",
  ESLint: "#4b32c3",
  Git: "#f05032",
  Docker: "#2496ed",
  Vercel: "#111",
  Lighthouse: "#f25b2a",
  "Core Web Vitals": "#1d2756",
  "Code splitting": "#7048e8",
  "SSR · Hydration": "#0c8599",
  "Problem definition": "#ff4f86",
  "User surveys": "#d6336c",
  "Requirements & storyboards": "#7048e8",
  Wireframes: "#1d2756",
  "MVP scoping": "#e8590c",
  "Meeting facilitation": "#1d2756",
  "Decision docs in Notion": "#111",
  "Tradeoff proposals": "#0c8599",
  "Teaching non-developers": "#5f3dc4",
  "DB schema design": "#2b8a3e",
};

export const awards: { year: string; title: Text; detail: Text }[] = [
  {
    year: "2026",
    title: { en: "Excellence Award", ko: "우수상" },
    detail: { en: "KNU AI·SW Startup Challenge Camp · Augu", ko: "강원대 AI·SW 창업 챌린지 캠프 · Augu" },
  },
  {
    year: "2026",
    title: { en: "Startup for All, Round 1", ko: "모두의 창업 1차 통과" },
    detail: {
      en: "Korean government startup program · Ttokttok-i, passed round 1 in cohorts 1 and 2 (UI/UX & frontend)",
      ko: "정부 창업 지원 프로그램 · 똑똑이, 1·2기 모두 1차 통과 (UI/UX · 프론트엔드)",
    },
  },
  {
    year: "2025",
    title: { en: "Excellence Award", ko: "우수상" },
    detail: {
      en: "KNU Startup Academy Idea Competition · FatePet, one of 3 winning teams among 130 students",
      ko: "강원대 창업아카데미 아이디어 경진대회 · FatePet, 130명 중 수상 3팀",
    },
  },
  {
    year: "2024",
    title: { en: "Best Team Award", ko: "최우수팀상" },
    detail: { en: "SWYP · Shortudy, top team in the program", ko: "SWYP · Shortudy, 프로그램 최우수팀" },
  },
];

export const teaching: { title: Text; where: Text; body: Text }[] = [
  {
    title: { en: "Korean Language & Culture Instructor", ko: "한국어·한국 문화 강사" },
    where: {
      en: "Masaryk University · Brno, Czech Republic · 2025 – 2026",
      ko: "마사리크 대학교 · 체코 브르노 · 2025 – 2026",
    },
    body: {
      en: "Taught beginner Korean and Korean culture to university students during my exchange semester, a paid role run by the university. Explained grammar and culture in English to students with no Korean background.",
      ko: "교환학생 기간에 대학이 운영하는 유급 강의로 대학생들에게 초급 한국어와 한국 문화를 가르쳤습니다. 한국어를 처음 접하는 학생들에게 문법과 문화를 영어로 설명했습니다.",
    },
  },
  {
    title: { en: "Python Coding Instructor", ko: "Python 코딩 강사" },
    where: { en: "Yubong Girls' Middle School · 2025 · 6 months", ko: "유봉여자중학교 · 2025 · 6개월" },
    body: {
      en: "Taught Python basics to middle-school students as the sole instructor, planning each lesson and explaining concepts through small hands-on exercises.",
      ko: "중학생들에게 Python 기초를 단독 강사로 가르치며, 매 수업을 직접 기획하고 작은 실습으로 개념을 설명했습니다.",
    },
  },
];

export const path: { when: Text; title: Text; sub: Text; bullets?: Text[] }[] = [
  {
    when: { en: "Sep – Nov 2026", ko: "2026.09 – 2026.11" },
    title: { en: "Web Engineer Intern, Douzone Bizon", ko: "더존비즈온 · 웹 엔지니어 인턴" },
    sub: {
      en: "Remote · BAEUGO, a short-form learning platform for working professionals (Next.js, TypeScript, Tailwind CSS, Zustand)",
      ko: "원격 · 직장인 대상 숏폼 학습 플랫폼 BAEUGO(배우고) (Next.js, TypeScript, Tailwind CSS, Zustand)",
    },
    bullets: [
      {
        en: "Implemented signed URL integration for protected video playback to address authentication and authorization errors (401/403).",
        ko: "보호된 영상 재생에 signed URL을 연동해 인증·인가 오류(401/403)를 해결했습니다.",
      },
      {
        en: "Built role-based access control and route guards for three user roles.",
        ko: "세 가지 사용자 역할에 대한 역할 기반 접근 제어와 라우트 가드를 구현했습니다.",
      },
      {
        en: "Contributed to system architecture, database schema, user flow diagrams, and API endpoint design through collaborative technical planning.",
        ko: "협업 기반의 기술 기획을 통해 시스템 아키텍처, 데이터베이스 스키마, 사용자 흐름도, API 엔드포인트 설계에 참여했습니다.",
      },
    ],
  },
  {
    when: { en: "Sep 2025 – Feb 2026", ko: "2025.09 – 2026.02" },
    title: { en: "Exchange, Masaryk University", ko: "마사리크 대학교 교환학생" },
    sub: { en: "Faculty of Informatics · Brno, Czech Republic", ko: "정보학부 · 체코 브르노" },
  },
  {
    when: { en: "Mar 2022 – Aug 2027", ko: "2022.03 – 2027.08" },
    title: { en: "B.S. Computer Science, Kangwon National Univ.", ko: "강원대학교 컴퓨터공학과 학사" },
    sub: { en: "Expected graduation", ko: "졸업 예정" },
  },
  {
    when: "2025 – 2026",
    title: { en: "Certifications & languages", ko: "자격증 · 어학" },
    sub: {
      en: "Engineer Information Processing (2026) · Korean native · English, TOEFL iBT 81 (2025)",
      ko: "정보처리기사 (2026) · 한국어 원어민 · 영어 TOEFL iBT 81 (2025)",
    },
  },
];

/** Interface labels. */
export const ui = {
  nav: {
    work: { en: "Work", ko: "프로젝트" },
    skills: { en: "Skills", ko: "기술" },
    awards: { en: "Awards", ko: "수상" },
    path: { en: "Path", ko: "경력" },
    contact: { en: "Contact", ko: "연락처" },
  },
  dots: {
    top: { en: "Intro", ko: "소개" },
    strengths: { en: "Strengths", ko: "핵심 역량" },
    skills: { en: "Skills", ko: "기술" },
    work: { en: "Work", ko: "프로젝트" },
    awards: { en: "Awards", ko: "수상 · 강의" },
    path: { en: "Path", ko: "경력" },
    contact: { en: "Contact", ko: "연락처" },
  },
  strengths: { en: "STRENGTHS", ko: "핵심 역량" },
  skills: { en: "SKILLS", ko: "기술" },
  work: { en: "SELECTED WORK", ko: "프로젝트" },
  awardsTitle: { en: "AWARDS & BEYOND CODE", ko: "수상 · 강의" },
  awardsSub: { en: "Recognition & teaching", ko: "수상과 강의 경험" },
  awardsCol: { en: "Awards", ko: "수상" },
  teachingCol: { en: "Teaching", ko: "강의" },
  pathTitle: { en: "PATH", ko: "경력" },
  pathSub: { en: "Experience & education", ko: "경력과 학력" },
  logo: { en: "Douzone\nBizon", ko: "더존\n비즈온" },
  logoSub: { en: "Intern · 2026", ko: "인턴 · 2026" },
  keyResp: { en: "Key responsibilities", ko: "주요 업무 보기" },
  viewWork: { en: "View work ↓", ko: "프로젝트 보기 ↓" },
  resume: { en: "Résumé PDF", ko: "이력서 PDF" },
  details: { en: "View details", ko: "자세히 보기" },
  showFeatured: { en: "Featured", ko: "대표 프로젝트" },
  showAll: { en: "All", ko: "전체" },
  filterLabel: { en: "Which projects to show", ko: "보여줄 프로젝트" },
  backToList: { en: "All projects", ko: "프로젝트 목록" },
  aboutProject: { en: "More about the project", ko: "프로젝트 정보" },
  background: { en: "Background", ko: "배경" },
  business: { en: "Business", ko: "비즈니스 배경" },
  pain: { en: "User pain", ko: "사용자 페인포인트" },
  problemsAndSolutions: { en: "Problems & solutions", ko: "문제와 해결" },
  outcome: { en: "Outcome", ko: "성과" },
  lesson: { en: "What I learned:", ko: "배운 점:" },
  miss: { en: "What went wrong", ko: "아쉬웠던 점" },
  nextTime: { en: "Next time", ko: "다시 한다면" },
  moreProjects: { en: "More projects", ko: "다른 프로젝트" },
  prevProject: { en: "Previous", ko: "이전" },
  nextProject: { en: "Next", ko: "다음" },
  problem: { en: "Problem", ko: "문제" },
  solution: { en: "Solution", ko: "해결" },
  did: { en: "What I did", ko: "한 일" },
  result: { en: "Result", ko: "결과" },
  live: { en: "Visit live site ↗", ko: "사이트 바로가기 ↗" },
  footer: "Let's build ==something.==",
  versionLabel: { en: "Portfolio version", ko: "포트폴리오 버전" },
  langLabel: { en: "Language", ko: "언어" },
  sectionsLabel: { en: "Sections", ko: "섹션" },
  skip: { en: "Skip to content", ko: "본문으로 건너뛰기" },
} satisfies Record<string, Text | Record<string, Text>>;
