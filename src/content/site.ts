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
  | "augu"
  | "scope"
  | "board";

export type RoleCopy = {
  roleLabel: Text;
  title: Text;
  kicker: Text;
  headline: Text;
  intro: Text;
  strengthsSub?: Text;
  strengths: {
    title: Text;
    body: Text;
    projects?: Text;
    visual?: StrengthVisualKind;
  }[];
  skillsSub: Text;
  skills: { group: Text; items: Text[] }[];
};

/** Same tech stack on the developer and PM versions. */
const sharedSkills: RoleCopy["skills"] = [
  {
    group: { en: "Frontend", ko: "프론트엔드" },
    items: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      { en: "TanStack Query", ko: "React Query" },
      "Zustand",
      "Tailwind CSS",
      "WebSocket",
      "Storybook",
    ],
  },
  {
    group: { en: "Backend", ko: "백엔드" },
    items: ["Node.js", "FastAPI", "REST APIs", "PostgreSQL"],
  },
  {
    group: { en: "Collaboration tools", ko: "협업 도구" },
    items: ["GitHub", "Slack", "Discord", "Figma", "Notion", "Google Sheets"],
  },
];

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
        title: {
          en: "Performance work I measure and improve",
          ko: "측정하고 개선하는 성능 최적화",
        },
        body: {
          en: "I measure the performance problems that affect user experience, then fix them. On VSGG, SSR with TanStack Query hydration, code splitting and dependency cleanup raised the mobile Lighthouse score from 82 to 97 and cut LCP by 44%.",
          ko: "사용자 경험에 영향을 주는 성능 문제를 측정하고 개선합니다. VSGG에서 SSR과 React Query hydration, 코드 스플리팅, 의존성 정리를 적용해 모바일 Lighthouse 점수를 82에서 97로 높이고 LCP를 44% 개선했습니다.",
        },
        projects: { en: "Featured: VSGG", ko: "대표 프로젝트: VSGG" },
      },
      {
        visual: "realtime",
        title: {
          en: "Complex data flows and state",
          ko: "복잡한 데이터 흐름과 상태 관리",
        },
        body: {
          en: "I understand and build service flows with user roles, auth state and real-time data. At Douzone Bizon I implemented role-based access control and route guards, and on PlanU I built STOMP real-time chat with rendering per message type.",
          ko: "사용자 역할, 인증 상태, 실시간 데이터처럼 복잡한 서비스 흐름을 이해하고 구현합니다. 더존비즈온에서 사용자 역할별 접근 제어와 라우트 가드를 구현하고, PlanU에서는 STOMP 기반 실시간 채팅과 메시지 타입별 렌더링을 구현했습니다.",
        },
        projects: {
          en: "Featured: BAEUGO (Douzone Bizon), PlanU",
          ko: "대표 프로젝트: BAEUGO(더존비즈온), PlanU",
        },
      },
      {
        visual: "flow",
        title: {
          en: "Connecting frontend and backend",
          ko: "프론트엔드와 백엔드를 연결하는 시스템 이해",
        },
        body: {
          en: "Beyond building screens, I consider APIs, data structures and how external services connect. At Douzone Bizon I took part in DB schema and API design, and on Tripick I connected React Native and Kakao Maps through a WebView and a postMessage bridge.",
          ko: "화면 구현에 그치지 않고 API와 데이터 구조, 외부 서비스의 연동 방식까지 고려합니다. 더존비즈온에서 DB 스키마와 API 설계에 참여하고, Tripick에서는 React Native와 Kakao Maps를 WebView와 postMessage 브리지로 연결했습니다.",
        },
        projects: {
          en: "Featured: BAEUGO (Douzone Bizon), Tripick",
          ko: "대표 프로젝트: BAEUGO(더존비즈온), Tripick",
        },
      },
    ],
    skillsSub: { en: "Tools I build with", ko: "주로 다루는 기술" },
    skills: sharedSkills,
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
    strengths: [
      {
        visual: "augu",
        title: {
          en: "I test hypotheses against user reactions and improve the product direction",
          ko: "사용자 반응을 바탕으로 가설을 검증하고, 제품 방향을 개선합니다",
        },
        body: {
          en: "On Augu, given Instagram's limits on data access, I launched the first version on public-account analysis and saw early user interest with 394 visitors in 4 weeks. User feedback that it wasn't personal enough showed me the limits of analysis built on public data, so I redesigned the service around brand-guide generation and account-management checks.\n\nOn Tripick, I set the hypothesis that people skip these regions not because they lack appeal but because they lack travel information. In a survey of 91 people, 81.3% named a lack of travel information as a difficulty, and I carried that into the service plan.",
          ko: "Augu에서는 인스타그램 데이터 접근 제약을 고려해 공개 계정 기반 분석으로 초기 서비스를 출시하고, 4주 만에 방문자 394명으로 초기 사용자 관심을 확인했습니다. 이후 개인화가 부족하다는 사용자 피드백을 통해 공개 데이터 기반 분석의 한계를 확인하고, 브랜드 가이드 생성과 계정 관리 점검 중심으로 서비스를 재설계했습니다.\n\nTripick에서는 '지역의 매력이 부족해서가 아니라 여행 정보가 부족해서 방문하지 않는다'는 가설을 세웠습니다. 91명의 설문에서 81.3%가 여행 정보 부족을 어려움으로 꼽는다는 점을 확인하고, 이를 서비스 기획에 반영했습니다.",
        },
      },
      {
        visual: "scope",
        title: {
          en: "I design the MVP around what is technically feasible",
          ko: "기술적 실현 가능성을 고려해 MVP를 설계합니다",
        },
        body: {
          en: "On the Douzone Bizon BAEUGO project, I weighed the limited development period and the product's core value, divided the features into must-have, core differentiator and later tiers, and adjusted their priorities.\n\nI reviewed the database schema the same way, by the data the MVP needs and the management complexity. Instead of managing course versions and review history in separate tables, I simplified it to track edits in progress with a course EDITING status, and postponed keeping the published version live during review to the later tier. As a result I cut the tables from 37 or more to 28 and adjusted the scope so we could focus on building the core features.",
          ko: "더존비즈온 BAEUGO 프로젝트에서 제한된 개발 기간과 제품의 핵심 가치를 고려해 기능을 필수·핵심 차별화·고도화 단계로 구분하고 우선순위를 조정했습니다.\n\n데이터베이스 스키마 역시 MVP에 필요한 데이터와 관리 복잡도를 기준으로 검토했습니다. 강좌 버전과 검수 이력을 별도 테이블로 관리하는 대신, 강좌의 EDITING 상태값으로 수정 상태를 관리하도록 단순화하고, 검수 중 기존 공개본을 유지하는 기능은 고도화 단계로 미뤘습니다. 그 결과 테이블을 37개 이상에서 28개로 줄이고, 핵심 기능 구현에 집중할 수 있도록 개발 범위를 조정했습니다.",
        },
      },
      {
        visual: "board",
        title: {
          en: "Understanding the technical context and coordinating the team's execution",
          ko: "기술적 맥락을 이해하고, 팀의 실행을 조율합니다",
        },
        body: {
          en: "Across several team projects, I solved problems and coordinated execution with schedules and technical constraints in mind.\n\nPlanU: when the 6-person team fell behind, I reset the status of the work and its priorities in weekly meetings, and saw the project through 3 rounds of QA.\n\nTripick: to handle the platform approval risk of the Kakao Maps integration, I registered the app first and prepared a WebView-based alternative.\n\nBAEUGO: I laid out 3 solutions to the protected-video playback problem with their pros and cons and proposed them to the backend developer.",
          ko: "여러 팀 프로젝트에서 일정과 기술적 제약을 고려해 문제를 해결하고 실행을 조율했습니다.\n\nPlanU: 6인 팀의 진행이 지연되자 주간 회의로 작업 현황과 우선순위를 재정비하고, 3차 QA까지 진행해 프로젝트를 마무리했습니다.\n\nTripick: 카카오맵 연동의 플랫폼 승인 리스크에 대응해 앱 등록을 선행하고, WebView 기반의 대안을 마련했습니다.\n\nBAEUGO: 보호 영상 재생 문제에 대한 3가지 해결 방안을 장단점과 함께 정리해 백엔드 담당자에게 제안했습니다.",
        },
      },
    ],
    skillsSub: { en: "Tools I build with", ko: "주로 다루는 기술" },
    skills: sharedSkills,
  },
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
  deck: { en: "Pitch deck", ko: "발표 자료" },
  viewDeck: { en: "Open the full deck (PDF)", ko: "발표 자료 전체 보기 (PDF)" },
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
