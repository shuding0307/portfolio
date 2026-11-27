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

/** Which mock UI sits at the top of a strength card. */
export type StrengthVisualKind =
  | "vitals"
  | "realtime"
  | "flow"
  | "survey"
  | "scope"
  | "board";

export type RoleCopy = {
  roleLabel: Text;
  title: Text;
  kicker: Text;
  headline: Text;
  intro: Text;
  strengthsSub: Text;
  strengths: {
    big: Text;
    title: Text;
    body: Text;
    projects?: Text;
    visual?: StrengthVisualKind;
  }[];
  skillsSub: Text;
  skills: { group: Text; items: Text[] }[];
};

export const roles: Record<Role, RoleCopy> = {
  frontend: {
    roleLabel: { en: "Frontend", ko: "프론트엔드" },
    title: {
      en: "Suhyeon Lee · Frontend Developer",
      ko: "이수현 · 프론트엔드 개발자",
    },
    kicker: { en: "Portfolio · Developer", ko: "Portfolio · 개발자" },
    headline: {
      en: "A developer who thinks about the ==flow== beyond the screen.",
      ko: "화면 너머의 ==흐름==까지 고민하는 주니어 개발자입니다.",
    },
    intro: {
      en: "I work with Next.js and TypeScript, and I measure before I change things. I raised a live community's mobile Lighthouse score from 82 to 97 and cut LCP by 44%, and launched an AI service solo that reached 394 visitors in under 4 weeks. I'm extending into the backend with FastAPI so I can build the full flow of a product.",
      ko: "Next.js와 TypeScript로 개발하고, 바꾸기 전에 먼저 측정합니다. 라이브 커뮤니티의 모바일 Lighthouse 점수를 82에서 97로 올리고 LCP를 44% 줄였으며, 혼자 출시한 AI 서비스로 4주 만에 방문자 394명을 만들었습니다. FastAPI로 백엔드까지 넓혀 제품의 전체 흐름을 구현하고 있습니다.",
    },
    strengthsSub: {
      en: "Measure, improve, and understand the whole flow.",
      ko: "측정하고, 개선하고, 서비스의 전체 흐름을 이해합니다.",
    },
    strengths: [
      {
        visual: "vitals",
        big: "82 → 97",
        title: {
          en: "Performance work I measure and improve",
          ko: "측정하고 개선하는 성능 최적화",
        },
        body: {
          en: "I measure the performance problems that affect user experience, then fix them. On VSGG, SSR with React Query hydration, code splitting and dependency cleanup raised the mobile Lighthouse score from 82 to 97 and cut LCP by 44%.",
          ko: "사용자 경험에 영향을 주는 성능 문제를 측정하고 개선합니다. VSGG에서 SSR과 React Query hydration, 코드 스플리팅, 의존성 정리를 적용해 모바일 Lighthouse 점수를 82에서 97로 높이고 LCP를 44% 개선했습니다.",
        },
        projects: { en: "Featured: VSGG", ko: "대표 프로젝트: VSGG" },
      },
      {
        visual: "realtime",
        big: { en: "Roles · Live", ko: "권한 · 실시간" },
        title: {
          en: "Complex data flows and state",
          ko: "복잡한 데이터 흐름과 상태 관리",
        },
        body: {
          en: "I understand and build service flows with user roles, auth state and real-time data. At Douzone Bizon I implemented role-based access control and route guards, and on PlanU I built STOMP real-time chat with rendering per message type.",
          ko: "사용자 역할, 인증 상태, 실시간 데이터처럼 복잡한 서비스 흐름을 이해하고 구현합니다. 더존비즈온에서 사용자 역할별 접근 제어와 라우트 가드를 구현하고, PlanU에서는 STOMP 기반 실시간 채팅과 메시지 타입별 렌더링을 구현했습니다.",
        },
        projects: {
          en: "Featured: Douzone Bizon, PlanU",
          ko: "대표 프로젝트: 더존비즈온, PlanU",
        },
      },
      {
        visual: "flow",
        big: { en: "Full flow", ko: "전체 흐름" },
        title: {
          en: "Connecting frontend and backend",
          ko: "프론트엔드와 백엔드를 연결하는 시스템 이해",
        },
        body: {
          en: "Beyond building screens, I consider APIs, data structures and how external services connect. At Douzone Bizon I took part in DB schema and API design, and on Tripick I connected React Native and Kakao Maps through a WebView and a postMessage bridge.",
          ko: "화면 구현에 그치지 않고 API와 데이터 구조, 외부 서비스의 연동 방식까지 고려합니다. 더존비즈온에서 DB 스키마와 API 설계에 참여하고, Tripick에서는 React Native와 Kakao Maps를 WebView와 postMessage 브리지로 연결했습니다.",
        },
        projects: {
          en: "Featured: Douzone Bizon, Tripick",
          ko: "대표 프로젝트: 더존비즈온, Tripick",
        },
      },
    ],
    skillsSub: { en: "Tools I build with", ko: "주로 다루는 기술" },
    skills: [
      {
        group: { en: "Frontend", ko: "프론트엔드" },
        items: [
          "TypeScript",
          "JavaScript",
          "React",
          "Next.js",
          "React Query",
          "Zustand",
          "Tailwind CSS",
          "WebSocket",
        ],
      },
      {
        group: { en: "Performance", ko: "성능 측정" },
        items: [
          "Lighthouse",
          "Core Web Vitals",
          { en: "Code splitting", ko: "코드 스플리팅" },
          "SSR · Hydration",
        ],
      },
      {
        group: { en: "Backend", ko: "백엔드" },
        items: ["FastAPI", "REST APIs", "PostgreSQL"],
      },
      {
        group: { en: "Testing & Tools", ko: "테스트 · 도구" },
        items: [
          "Vitest",
          "pytest",
          "Storybook",
          "ESLint",
          "Git",
          "Docker",
          "Vercel",
        ],
      },
    ],
  },
  pm: {
    roleLabel: { en: "Tech PM", ko: "기술 PM" },
    title: { en: "Suhyeon Lee · Technical PM", ko: "이수현 · 기술 PM" },
    kicker: { en: "Portfolio · PM", ko: "Portfolio · PM" },
    headline: {
      en: "Starting from ==curiosity==, I define the problem and find the answer by building.",
      ko: "==호기심==에서 출발해, 문제를 정의하고 실행으로 답을 찾습니다.",
    },
    intro: {
      en: "I spot problems in small inconveniences and curiosity, then validate them with surveys and data. I build the hypothesis into a real service and work with people across roles to create the product's value.",
      ko: "작은 불편함과 궁금증에서 문제를 발견하고, 설문과 데이터로 검증합니다. 가설을 실제 서비스로 구현하고, 다양한 직군과 협업하며 제품의 가치를 만들어갑니다.",
    },
    strengthsSub: {
      en: "Start from curiosity, scope it realistically, and close it out together.",
      ko: "호기심에서 시작하고, 현실적인 범위를 정하고, 함께 끝까지 매듭짓습니다.",
    },
    strengths: [
      {
        visual: "survey",
        big: "91",
        title: {
          en: "Start from curiosity, then check",
          ko: "호기심에서 시작해 확인합니다",
        },
        body: {
          en: "Augu began with Reels full of growth-advice requests, Tripick with policy papers on shrinking regions. Then I check: 91 people surveyed for Tripick (81.3% named missing local information), and when Augu's first hypothesis proved only half right, I redesigned it.",
          ko: "Augu는 계정 성장 조언을 구하는 릴스에서, Tripick은 지역 소멸 정책 문헌에서 시작했습니다. 그다음엔 확인합니다. Tripick은 91명 설문으로 정보 부족(81.3%)을 확인했고, Augu는 첫 가설이 절반만 맞자 다시 설계했습니다.",
        },
      },
      {
        visual: "scope",
        big: "MVP",
        title: {
          en: "Scope with technical judgment",
          ko: "기술을 이해하고 범위를 정합니다",
        },
        body: {
          en: "Because I build too, I know what is hard. At Douzone Bizon I split an oversized plan into must-have, core and later tiers, cut the schema to match (37+ tables to 28), and we finished both the must-have and differentiating features by the deadline.",
          ko: "직접 만들기 때문에 무엇이 어려운지 압니다. 더존비즈온에서는 일정에 비해 많은 기획을 필수, 핵심 차별화, 고도화 세 단계로 나누고 스키마도 37개 이상에서 28개 테이블로 줄여, 마감 안에 필수와 차별화 기능까지 완성했습니다.",
        },
      },
      {
        visual: "board",
        big: "A+",
        title: {
          en: "Align across roles and close it out",
          ko: "다른 직군과 맞추고 끝까지 매듭짓습니다",
        },
        body: {
          en: "7 of my 8 projects were team projects. I led a 4-person team with no named lead to an A+, ran a 6-person team through 3 QA rounds with issues split by frontend and backend owner, and brought the backend three options with tradeoffs for protected video.",
          ko: "프로젝트 8개 중 7개가 팀 프로젝트였습니다. 팀장이 없던 4인 팀을 이끌어 A+를 받았고, 6인 팀을 3차 QA까지 이끌며 이슈를 프론트·백엔드 담당자별로 나눴고, 보호 영상 문제는 해결안 3가지를 장단점과 함께 백엔드에 제안했습니다.",
        },
      },
    ],
    skillsSub: {
      en: "How I work and what I build with",
      ko: "일하는 방식과 기술",
    },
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
    detail: {
      en: "KNU AI·SW Startup Challenge Camp · Augu",
      ko: "강원대 AI·SW 창업 챌린지 캠프 · Augu",
    },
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
    detail: {
      en: "SWYP · Shortudy, top team in the program",
      ko: "SWYP · Shortudy, 프로그램 최우수팀",
    },
  },
];

export const teaching: { title: Text; where: Text; body: Text }[] = [
  {
    title: {
      en: "Korean Language & Culture Instructor",
      ko: "한국어·한국 문화 강사",
    },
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
    where: {
      en: "Yubong Girls' Middle School · 2025 · 6 months",
      ko: "유봉여자중학교 · 2025 · 6개월",
    },
    body: {
      en: "Taught Python basics to middle-school students as the sole instructor, planning each lesson and explaining concepts through small hands-on exercises.",
      ko: "중학생들에게 Python 기초를 단독 강사로 가르치며, 매 수업을 직접 기획하고 작은 실습으로 개념을 설명했습니다.",
    },
  },
];

export const path: {
  when: Text;
  title: Text;
  sub: Text;
  stack?: string[];
  bullets?: Text[];
}[] = [
  {
    when: { en: "Sep – Nov 2026", ko: "2026.09 – 2026.11" },
    title: {
      en: "Web Engineer Intern, Douzone Bizon",
      ko: "더존비즈온 · 웹 엔지니어 인턴",
    },
    sub: {
      en: "Remote · BAEUGO, a short-form learning platform for working professionals",
      ko: "원격 · 직장인 대상 숏폼 학습 플랫폼 BAEUGO(배우고)",
    },
    stack: ["GitHub", "Next.js", "TypeScript", "Tailwind CSS", "Zustand"],
    bullets: [
      {
        en: "Contributed to system architecture, database schema, user flow diagrams, and API endpoint design through collaborative technical planning.",
        ko: "협업 기반의 기술 기획을 통해 시스템 아키텍처, 데이터베이스 스키마, 사용자 흐름도, API 엔드포인트 설계에 참여했습니다.",
      },
      {
        en: "Built role-based access control and route guards for three user roles.",
        ko: "세 가지 사용자 역할에 대한 역할 기반 접근 제어와 라우트 가드를 구현했습니다.",
      },

      {
        en: "Implemented signed URL integration for protected video playback to address authentication and authorization errors (401/403).",
        ko: "보호된 영상 재생에 signed URL을 연동해 인증·인가 오류(401/403)를 해결했습니다.",
      },
    ],
  },
  {
    when: { en: "Sep 2025 – Feb 2026", ko: "2025.09 – 2026.02" },
    title: {
      en: "Exchange, Masaryk University",
      ko: "마사리크 대학교 교환학생",
    },
    sub: {
      en: "Faculty of Informatics · Brno, Czech Republic",
      ko: "정보학부 · 체코 브르노",
    },
  },
  {
    when: { en: "Mar 2022 – Aug 2027", ko: "2022.03 – 2027.08" },
    title: {
      en: "B.S. Computer Science, Kangwon National Univ.",
      ko: "강원대학교 컴퓨터공학과 학사",
    },
    sub: { en: "Expected graduation", ko: "졸업 예정" },
  },
  {
    when: "2025 – 2026",
    title: { en: "Certifications & languages", ko: "자격증 · 어학" },
    sub: {
      en: "Engineer Information Processing (2026) · Korean native · English, TOEFL iBT 81 (2025)",
      ko: "정보처리기사 (2026) · 영어 TOEFL iBT 81 (2025)",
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
  viewStrengths: { en: "View strengths ↓", ko: "핵심 역량 보기 ↓" },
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
  footer: { en: "Thank you.", ko: "감사합니다" },
  footerSub: {
    en: "If you have any questions,\nfeel free to reach out.",
    ko: "더 궁금한 점이 있다면\n편하게 연락주세요.",
  },
  versionLabel: { en: "Portfolio version", ko: "포트폴리오 버전" },
  langLabel: { en: "Language", ko: "언어" },
  sectionsLabel: { en: "Sections", ko: "섹션" },
  skip: { en: "Skip to content", ko: "본문으로 건너뛰기" },
} satisfies Record<string, Text | Record<string, Text>>;
