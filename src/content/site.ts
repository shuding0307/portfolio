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
      "React Native",
      "Next.js",
      { en: "TanStack Query", ko: "React Query" },
      "Zustand",
      "Tailwind CSS",
      "SCSS",
      "Storybook",
      "Vercel",
    ],
  },
  {
    group: { en: "Backend", ko: "백엔드" },
    items: ["Node.js", "FastAPI", "REST APIs", "PostgreSQL", "Supabase"],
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
    strengths: [
      {
        visual: "augu",
        title: {
          en: "I test hypotheses against user reactions and improve the product direction",
          ko: "사용자 반응을 바탕으로 가설을 검증하고, 제품 방향을 개선합니다",
        },
        body: {
          en: "On Tripick, I pivoted from context-based recommendations to the problem of missing travel information in shrinking regions. In a survey, 81.3% of 91 people named a lack of information as a difficulty, which supported the hypothesis, but I did not clearly define how we differed from existing services.\n\nOn Augu afterwards, I ran interviews and a survey with real creators to understand their problems and the tools they needed, and compared four existing tools to set a direction for differentiation. After launching a public-account MVP I reached 394 visitors in 4 weeks, and used user feedback to redesign the service around personalised brand guides.",
          ko: "Tripick에서는 맥락 기반 추천에서 소멸지역의 여행 정보 부족 문제로 피보팅했습니다. 91명 중 81.3%가 정보 부족을 어려움으로 꼽아 가설을 뒷받침했지만, 기존 서비스와의 차별점을 명확히 정의하지 못했습니다.\n\n이후 Augu에서는 실제 크리에이터들과 인터뷰·설문조사를 진행해 문제와 필요한 도구를 파악하고, 기존 도구 4종을 비교해 차별화 방향을 설정했습니다. 공개 계정 기반 MVP 출시 후 4주간 방문자 394명을 확보했으며, 사용자 피드백을 반영해 개인화된 브랜드 가이드 중심으로 서비스를 재설계했습니다.",
        },
      },
      {
        visual: "scope",
        title: {
          en: "I design the MVP around what is technically feasible",
          ko: "기술적 실현 가능성을 고려해 MVP를 설계합니다",
        },
        body: {
          en: "On the Douzone Bizon BAEUGO project, I weighed the limited development period and the product's core value, divided the features into must-have, core differentiator and later tiers, and adjusted their priorities.\n\nI simplified the schema to the MVP too: an EDITING status instead of course-version and review-history tables, with keeping the published version live during review pushed to the later tier, which cut the tables from 37+ to 28. As a result we finished both the must-have and the core differentiating features on time.",
          ko: "더존비즈온 BAEUGO 프로젝트에서 제한된 개발 기간과 제품의 핵심 가치를 고려해 기능을 필수·핵심 차별화·고도화 단계로 구분하고 우선순위를 조정했습니다.\n\n스키마도 MVP 기준으로 단순화해, 강좌 버전·검수 이력 테이블 대신 EDITING 상태값을 쓰고 검수 중 공개본 유지 기능은 고도화로 미뤄 테이블을 37개 이상에서 28개로 줄였습니다. 그 결과 정해진 기간 안에 필수 기능과 핵심 차별화 기능을 완성했습니다.",
        },
      },
      {
        visual: "board",
        title: {
          en: "Understanding the technical context and coordinating the team's execution",
          ko: "기술적 맥락을 이해하고, 팀의 실행을 조율합니다",
        },
        body: {
          en: "Across several team projects, I coordinated the direction of execution with schedules and technical constraints in mind.\n\n• PlanU: led the 6-person team's weekly meetings and the third QA round, adjusting priorities and issues, and launched the service in 10 months\n\n• Tripick: responded to the Kakao Maps app registration delay by preparing a WebView alternative; checking a core feature's progress late taught me the value of early checks\n\n• BAEUGO: laid out 3 solutions to the protected-video playback problem with their pros and cons and proposed them to the backend developer",
          ko: "여러 팀 프로젝트에서 일정과 기술적 제약을 고려해 실행 방향을 조율했습니다.\n\n• PlanU: 6인 팀의 주간 회의와 3차 QA를 주도하며 우선순위와 이슈를 조정하고, 10개월 만에 서비스 출시\n\n• Tripick: 카카오맵 앱 등록 지연에 대응해 WebView 대안을 마련. 핵심 기능의 진행 상황을 늦게 확인한 경험을 통해 초기 점검의 중요성 체득\n\n• BAEUGO: 보호 영상 재생 문제에 대한 3가지 해결 방안을 장단점과 함께 정리해 백엔드 담당자에게 제안",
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
      en: "Korean government startup program · Ttokttok-i, passed round 1 in cohorts 1 and 2",
      ko: "정부 창업 지원 프로그램 · 똑똑이, 1·2기 모두 1차 통과",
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
      en: "Masaryk University · Brno, Czech Republic · Oct – Dec 2025",
      ko: "마사리크 대학교 · 체코 브르노 · 2025.10 – 2025.12",
    },
    body: {
      en: "During my exchange semester, I took part as an instructor in a paid Korean course run by Masaryk University. For university students learning Korean for the first time, I explained beginner grammar and Korean culture in English and adjusted my explanations to the learners' level.",
      ko: "교환학생 기간 중 마사리크 대학교에서 운영하는 유급 한국어 강의에 강사로 참여했습니다. 한국어를 처음 배우는 대학생들을 대상으로 초급 문법과 한국 문화를 영어로 설명하고, 학습자의 눈높이에 맞춰 내용을 전달했습니다.",
    },
  },
  {
    title: { en: "Python Coding Instructor", ko: "Python 코딩 강사" },
    where: {
      en: "Yubong Girls' Middle School · Mar – Aug 2025",
      ko: "유봉여자중학교 · 2025.03 – 2025.08",
    },
    body: {
      en: "I was the sole instructor for a beginner Python course for middle-school students. I put together each lesson's learning goals and practice exercises myself, and used simple hands-on coding exercises to make programming concepts easy to grasp.",
      ko: "중학생 대상 Python 기초 수업을 단독으로 담당했습니다. 매 수업의 학습 목표와 실습 내용을 직접 구성하고, 간단한 코딩 실습을 통해 프로그래밍 개념을 이해하기 쉽게 전달했습니다.",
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
      en: "Internship, Douzone Bizon",
      ko: "더존비즈온 · 인턴십",
    },
    sub: {
      en: "Remote · BAEUGO, a short-form learning platform for aspiring and working professionals",
      ko: "원격 · 예비 직장인 / 직장인 대상 숏폼 학습 플랫폼 BAEUGO(배우고)",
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
    awards: { en: "Awards & more", ko: "수상·기타" },
    path: { en: "Path", ko: "경력" },
    contact: { en: "Contact", ko: "연락처" },
  },
  dots: {
    top: { en: "Intro", ko: "소개" },
    strengths: { en: "Strengths", ko: "핵심 역량" },
    skills: { en: "Skills", ko: "기술" },
    work: { en: "Work", ko: "프로젝트" },
    awards: { en: "Awards & more", ko: "수상 및 기타 경험" },
    path: { en: "Path", ko: "경력" },
    contact: { en: "Contact", ko: "연락처" },
  },
  strengths: { en: "STRENGTHS", ko: "핵심 역량" },
  skills: { en: "SKILLS", ko: "기술" },
  work: { en: "SELECTED WORK", ko: "프로젝트" },
  awardsTitle: { en: "AWARDS & OTHER EXPERIENCE", ko: "수상 및 기타 경험" },
  awardsSub: { en: "Recognition & teaching", ko: "수상과 강의 경험" },
  awardsCol: { en: "Awards", ko: "수상" },
  teachingCol: { en: "Teaching", ko: "강의" },
  pathTitle: { en: "PATH", ko: "경력" },
  pathSub: { en: "Experience & education", ko: "경력과 학력" },
  logo: { en: "Douzone\nBizon", ko: "더존\n비즈온" },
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
