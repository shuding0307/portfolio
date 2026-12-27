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
  | "workflow"
  | "verify"
  | "lock"
  | "scope"
  | "board";

export type RoleCopy = {
  roleLabel: Text;
  title: Text;
  kicker: Text;
  headline: Text;
  strengthsSub?: Text;
  strengths: {
    /** Small numbered label above the title, e.g. "01 · 제품 관점". */
    label?: Text;
    title: Text;
    /** One or two lines shown on the card; the full text opens in a modal. */
    summary?: Text;
    body: Text;
    projects?: Text;
    visual?: StrengthVisualKind;
  }[];
  /** Short numbered steps under the strengths. Omit to hide the section. */
  howIWork?: { title: Text; body: Text }[];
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
      "TanStack Query",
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

const baseRoles: Record<"frontend" | "pm", RoleCopy> = {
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
        summary: {
          en: "VSGG mobile Lighthouse 82 → 97 and LCP cut by 44%",
          ko: "VSGG 모바일 Lighthouse 82 → 97, LCP 44% 단축",
        },
        body: {
          en: "I measure the performance problems that affect user experience, then fix them. On VSGG, SSR with TanStack Query hydration, code splitting and dependency cleanup raised the mobile Lighthouse score from 82 to 97 and cut LCP by 44%.",
          ko: "사용자 경험에 영향을 주는 성능 문제를 측정하고 개선합니다. VSGG에서 SSR과 TanStack Query hydration, 코드 스플리팅, 의존성 정리를 적용해 모바일 Lighthouse 점수를 82에서 97로 높이고 LCP를 44% 개선했습니다.",
        },
        projects: { en: "Featured: VSGG", ko: "대표 프로젝트: VSGG" },
      },
      {
        visual: "realtime",
        title: {
          en: "Complex data flows and state",
          ko: "복잡한 데이터 흐름과 상태 관리",
        },
        summary: {
          en: "Role-based access control and route guards at Douzone Bizon; STOMP real-time chat on PlanU",
          ko: "더존비즈온의 역할별 접근 제어·라우트 가드, PlanU의 STOMP 실시간 채팅",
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
        summary: {
          en: "Part in DB schema and API design at Douzone Bizon; React Native and Kakao Maps via WebView on Tripick",
          ko: "더존비즈온의 DB 스키마·API 설계 참여, Tripick의 React Native·카카오맵 WebView 연동",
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
    kicker: { en: "Portfolio · TPM", ko: "Portfolio · TPM" },
    headline: {
      en: "I take technical constraints and the situation into account\nto find and apply a ==workable solution==.",
      ko: "기술적 제약과 상황을 고려해\n==실행 가능한 해결책==을 찾아 적용합니다.",
    },
    strengths: [
      {
        visual: "augu",
        label: { en: "01 · Product", ko: "01 · 제품 관점" },
        title: {
          en: "I test hypotheses against user reactions and improve the product direction",
          ko: "사용자 반응을 바탕으로 가설을 검증하고, 제품 방향을 개선합니다",
        },
        summary: {
          en: "Tested a hypothesis with a survey on Tripick, and redesigned Augu's direction from user feedback",
          ko: "Tripick 설문으로 가설을 검증하고, Augu는 사용자 피드백으로 방향을 재설계",
        },
        body: {
          en: "On Tripick, I pivoted from context-based recommendations to the problem of missing travel information in shrinking regions. In a survey, 81.3% of 91 people named a lack of travel information as a difficulty, which supported the problem hypothesis, but I did not go as far as concretising a differentiation strategy against existing services.\n\nOn Augu, I ran interviews and a survey with real creators to understand their problems and the tools they needed, and compared four existing tools to shape the direction for differentiation. The public-account analysis was used by 85 people in 2 days; after closing it, the landing page drew 394 visitors over the next 4 weeks, showing early user interest. I then used user feedback to redesign the service around personalised brand guides.",
          ko: "Tripick에서는 맥락 기반 추천에서 소멸지역의 여행 정보 부족 문제로 피보팅했습니다. 91명 중 81.3%가 여행 정보 부족을 어려움으로 꼽아 문제 가설을 뒷받침했지만, 기존 서비스와의 차별화 전략까지 구체화하지는 못했습니다.\n\nAugu에서는 실제 크리에이터들과 인터뷰·설문조사를 진행해 문제와 필요한 도구를 파악하고, 기존 도구 4종을 비교하며 서비스의 차별화 방향을 구체화했습니다. 공개 계정 기반 분석 기능은 2일간 85명이 사용했고, 기능을 닫은 뒤 4주간 랜딩페이지 방문자 394명으로 초기 사용자 관심을 확인했습니다. 이후 사용자 피드백을 반영해 개인화된 브랜드 가이드 중심으로 서비스를 재설계했습니다.",
        },
      },
      {
        visual: "scope",
        label: { en: "02 · Technical judgment", ko: "02 · 기술적 판단" },
        title: {
          en: "I design the MVP around technical feasibility and development priorities",
          ko: "기술적 실현 가능성과 개발 우선순위를 고려해 MVP를 설계합니다",
        },
        summary: {
          en: "Split features into 3 tiers and cut the DB from 37+ to 28 tables to finish the core on time",
          ko: "기능을 3단계로 나누고 DB를 37개 이상에서 28개로 줄여 기간 내 핵심 기능 완성",
        },
        body: {
          en: "On the Douzone Bizon BAEUGO project, to deliver the core value within the limited development period, I divided the features into must-have, core differentiator and later tiers and adjusted their priorities.\n\nI also redesigned the DB schema to fit the MVP scope. I merged the course-version management and instructor certification file tables into existing tables and removed unnecessary history, cutting the tables from 37 or more to 28.\n\nAs a result, we finished both the must-have and the core differentiating features within the set period.",
          ko: "더존비즈온 BAEUGO 프로젝트에서 제한된 개발 기간 내 핵심 가치를 구현하기 위해 기능을 필수·핵심 차별화·고도화 단계로 구분하고 우선순위를 조정했습니다.\n\nDB 스키마 역시 MVP 범위에 맞춰 재설계했습니다. 강좌 버전 관리와 강사 인증 파일 테이블을 기존 테이블에 통합하고 불필요한 이력을 제거해 테이블을 37개 이상에서 28개로 축소했습니다.\n\n그 결과, 정해진 기간 내 필수 기능과 핵심 차별화 기능을 모두 완성했습니다.",
        },
      },
      {
        visual: "board",
        label: { en: "03 · Collaboration & execution", ko: "03 · 협업과 실행" },
        title: {
          en: "I understand the technical context and coordinate execution to fit the team's situation",
          ko: "기술적 맥락을 이해하고, 팀의 상황에 맞춰 실행을 조율합니다",
        },
        summary: {
          en: "Coordinated priorities and QA on PlanU, handled map constraints on Tripick, proposed the auth method on BAEUGO",
          ko: "PlanU 우선순위·QA 조율, Tripick 지도 제약 대응, BAEUGO 인증 방식 제안",
        },
        body: {
          en: "I decide how to execute and solve problems with the team's technical skills, schedule and technical constraints in mind.\n\n• PlanU: managed the 6-person team's development priorities and 13 QA scenarios, and led the service launch through the third QA round.\n\n• Tripick: responded early to the Kakao Maps registration risk and built the map feature with a React web view and postMessage.\n\n• BAEUGO: compared the pros and cons of three solutions to the protected-video error and, working with the backend, resolved it with signed URLs.",
          ko: "팀의 기술 역량과 일정, 기술적 제약을 고려해 실행 방식을 결정하고 문제를 해결합니다.\n\n• PlanU: 6인 팀의 개발 우선순위와 13개 QA 시나리오를 관리하며, 3차 QA를 거쳐 서비스 출시를 주도했습니다.\n\n• Tripick: 카카오맵 등록 리스크에 선제적으로 대응하고, React 웹뷰와 postMessage로 지도 기능을 구현했습니다.\n\n• BAEUGO: 보호 영상 오류에 대해 세 가지 해결 방안의 장단점을 비교하고, 백엔드와 협의해 서명 URL 방식으로 해결했습니다.",
        },
      },
    ],
    skillsSub: { en: "Tools I build with", ko: "주로 다루는 기술" },
    skills: sharedSkills,
  },
};

/** The Problem Solver version reuses the Tech PM content under its own label and title. */
export const roles: Record<Role, RoleCopy> = {
  ...baseRoles,
  problemSolver: {
    ...baseRoles.pm,
    roleLabel: { en: "Problem Solver", ko: "문제 해결사" },
    title: { en: "Suhyeon Lee · Problem Solver", ko: "이수현 · 문제 해결사" },
    kicker: { en: "Portfolio · Problem Solver", ko: "Portfolio · Problem Solver" },
    strengths: baseRoles.pm.strengths.map((s, i) =>
      i === 1
        ? {
            ...s,
            title: {
              en: "I focus on the core problem and design an executable MVP",
              ko: "핵심 문제에 집중해 실행 가능한 MVP를 설계합니다",
            },
          }
        : s,
    ),
    headline: {
      en: "I get to the root of the problem, try many possibilities,\nand find the answer through ==execution and verification==.",
      ko: "문제의 본질을 파악하고, 다양한 가능성을 시도하며\n==실행과 검증==을 통해 답을 찾아갑니다.",
    },
  },
  ai: {
    roleLabel: { en: "AI development", ko: "AI 개발" },
    title: { en: "Suhyeon Lee · AI Development", ko: "이수현 · AI 개발" },
    kicker: { en: "Portfolio · AI development", ko: "Portfolio · AI 개발" },
    headline: {
      en: "I spot everyday inconveniences\nand ==build the tools they call for into real services==.",
      ko: "일상 속 불편을 발견하고\n필요한 도구를 직접\n==서비스로 구현하는 개발자==입니다.",
    },
    strengths: [
      {
        visual: "workflow",
        label: { en: "01 · Understanding the work and automating it", ko: "01 · 현업 이해 및 업무 자동화" },
        title: {
          en: "I find the discomfort in the field first and solve it with a service.",
          ko: "현장의 불편을 먼저 발견하고, 서비스로 해결합니다.",
        },
        summary: {
          en: "Found the inefficiency in the repeated DM and spreadsheet work I did as a creator and built it myself as COLLAPIA, a work automation tool",
          ko: "크리에이터로 일하며 겪은 DM·스프레드시트 반복 업무의 비효율을 파악해, COLLAPIA 업무 자동화 도구로 직접 구현했습니다.",
        },
        body: {
          en: "Working with 4 companies as a UGC creator, I experienced first-hand the inefficiency of moving between several communication channels and scattered files during collaboration. I split the real workflow into steps and first built COLLAPIA to handle posting, applying, reviewing, selecting and chat in one place.\n\n56 creators pre-registered and 51 have now joined, and 2 overseas companies posted jobs before the official launch. I handle everything alone, from planning and development to marketing and operations, and keep improving features based on user feedback.",
          ko: "4개 회사와 UGC 크리에이터로 일하며 협업 과정에서 여러 소통 채널과 흩어진 파일들을 오가야 하는 비효율을 직접 겪었습니다. 실제 업무 흐름을 단계별로 나눈 뒤, 먼저 공고 등록·지원·검토·선정·채팅을 한곳에서 처리하는 COLLAPIA를 만들었습니다.\n\n크리에이터 56명이 사전 신청해 현재 51명이 가입했고, 정식 오픈 전 해외 기업 2곳이 공고를 등록했습니다. 기획부터 개발, 마케팅, 운영까지 혼자 맡아 사용자 의견을 반영하며 기능을 개선하고 있습니다.",
        },
        projects: { en: "Featured: COLLAPIA", ko: "대표 프로젝트: COLLAPIA" },
      },
      {
        visual: "verify",
        label: { en: "02 · AI development", ko: "02 · AI 개발" },
        title: {
          en: "I build AI that finds its evidence, and I check what it returns",
          ko: "근거를 찾아 쓰는 AI를 만들고 결과까지 검증합니다",
        },
        summary: {
          en: "On uni-pass, I developed the search and answer generation of RAG over school regulations. On Augu, I used code to check the evidence the AI generated against the source posts to find errors and omissions, and kept number calculation in code to secure accuracy",
          ko: "uni-pass에서 학칙 기반 RAG의 검색과 답변 생성을 개발했습니다. Augu에서 AI가 생성한 근거를 원본 게시물과 코드로 대조해 오류와 누락을 검증하고, 수치 계산은 코드로 분리해 정확도를 확보했습니다.",
        },
        body: {
          en: "On uni-pass, I took on the search, answer generation and prompts of its RAG over school regulations, using AI coding tools. PostgreSQL full-text search finds the relevant rules, which go into the LLM prompt so its recommendations rest on real regulations.\n\nOn Augu, code calculates quantitative metrics such as posting frequency, and the AI handles only qualitative judgment. Code checks that every post the AI cites actually exists in the input data, removes evidence that does not, and I designed it to hold the judgment back when none is left.\n\nOn COLLAPIA, I used the screens built with Claude Code myself to find parts that were missing or differed from the planning and policy documents. CI verifies types, builds, missing translations and database permissions on every PR.",
          ko: "uni-pass에서는 학칙 기반 RAG의 검색과 답변 생성, 프롬프트를 맡아 AI 코딩 도구로 개발했습니다. PostgreSQL 전문 검색으로 관련 학칙을 찾고 이를 LLM 프롬프트에 넣어 추천 사유가 실제 규정을 근거로 하게 했습니다.\n\nAugu에서는 게시 빈도 같은 정량 지표는 코드가 계산하고, AI는 정성 판단만 맡도록 역할을 나눴습니다. AI가 근거로 든 게시물이 실제 입력 데이터에 있는지 코드로 확인해 없는 근거는 지우고, 근거가 하나도 남지 않으면 ‘판단 보류’로 처리하도록 설계했습니다.\n\nCOLLAPIA에서는 Claude Code로 만든 화면을 직접 써 보며 기획서·정책 문서와 다르거나 누락된 부분을 찾았습니다. 타입, 빌드, 번역 누락, DB 권한은 PR마다 CI가 검증합니다.",
        },
        projects: { en: "Featured: uni-pass, Augu, COLLAPIA", ko: "대표 프로젝트: uni-pass, Augu, COLLAPIA" },
      },
      {
        visual: "lock",
        label: { en: "03 · From screen development to concurrency control", ko: "03 · 화면 개발부터 동시성 제어까지" },
        title: {
          en: "I build the screen, the API and the data rules behind them",
          ko: "화면과 API, 그 뒤의 데이터 규칙까지 구현합니다",
        },
        summary: {
          en: "Controlled COLLAPIA's simultaneous-edit issue with transactions and row locks, and handled BAEUGO's web screens through API integration myself",
          ko: "COLLAPIA의 동시 수정 이슈를 트랜잭션과 행 잠금으로 제어하고, BAEUGO의 웹 화면 개발부터 API 연동까지 직접 수행했습니다.",
        },
        body: {
          en: "On COLLAPIA, several people can change the same application at once, and job-post requests can arrive at the same moment. To keep the data consistent even then, I handled status changes and the job-post limit with database transactions and row locks.\n\nDuring the Douzone Bizon internship, I built BAEUGO's login, learning, quiz and course-management screens and connected them to APIs. I traced why protected videos failed with 401/403 errors, proposed the Signed URL approach to the backend developer, and finished the frontend integration.",
          ko: "COLLAPIA에서는 여러 담당자가 같은 지원 건을 동시에 수정하거나, 공고 게시 요청이 같은 순간에 몰릴 수 있습니다. 이때도 데이터 정합성이 깨지지 않도록 지원 상태 변경과 공고 개수 제한을 DB 트랜잭션과 행 잠금으로 처리했습니다.\n\n더존비즈온 인턴십에서는 BAEUGO의 로그인, 학습, 퀴즈, 강좌 관리 화면을 개발하고 API와 연동했습니다. 보호 영상이 401/403 오류로 재생되지 않는 원인을 찾아 백엔드 담당자에게 Signed URL 방식을 제안하고 프론트엔드 연동을 완료했습니다.",
        },
        projects: { en: "Featured: COLLAPIA, BAEUGO (Douzone Bizon)", ko: "대표 프로젝트: COLLAPIA, BAEUGO(더존비즈온)" },
      },
    ],
    howIWork: [
      {
        title: { en: "Look at the problem first-hand", ko: "불편을 직접 확인합니다" },
        body: {
          en: "COLLAPIA started from what frustrated me while working as a creator, and Augu from interviews and a survey with creators.",
          ko: "COLLAPIA는 크리에이터로 일하며 겪은 불편에서, Augu는 크리에이터 인터뷰와 설문에서 시작했습니다.",
        },
      },
      {
        title: { en: "Settle the policies first", ko: "정책부터 꼼꼼히 정합니다" },
        body: {
          en: "Before development, I set the rules for who can do what. For COLLAPIA, I decided policies such as when an application changes status and how many jobs a brand can post, and had them documented before development started.",
          ko: "개발에 들어가기 전에 누가 무엇을 할 수 있는지 규칙부터 세웁니다. COLLAPIA는 지원 상태가 바뀌는 조건과 공고 등록 제한 같은 정책을 정하고 문서로 정리한 뒤 개발을 시작했습니다.",
        },
      },
      {
        title: { en: "Build fast with AI", ko: "AI로 빠르게 만듭니다" },
        body: {
          en: "I decide which features are essential, then develop with AI coding tools such as Claude Code and Codex. I built the COLLAPIA MVP on my own within 2 weeks, from job posting to applications, selection and chat, and I run it now.",
          ko: "꼭 필요한 기능부터 정한 뒤 Claude Code와 Codex 같은 AI 코딩 도구로 개발합니다. COLLAPIA는 공고 등록부터 지원, 선정, 채팅까지 갖춘 MVP를 2주 안에 혼자 만들어 운영하고 있습니다.",
        },
      },
      {
        title: { en: "Use it, then improve it", ko: "직접 써 보고 개선합니다" },
        body: {
          en: "I use the screens myself to find what is missing or broken. I also act on user feedback, such as adding Korean and English tabs to COLLAPIA job posts.",
          ko: "화면을 직접 써 보며 누락과 오류를 찾습니다. 사용자 의견도 반영해 COLLAPIA 공고 작성에 한국어·영어 탭을 추가했습니다.",
        },
      },
    ],
    skillsSub: { en: "Tools I build with", ko: "주로 다루는 기술" },
    skills: [
      {
        group: { en: "Frontend", ko: "프론트엔드" },
        items: ["TypeScript", "React", "Next.js", "TanStack Query", "Zustand", "Tailwind CSS"],
      },
      {
        group: { en: "Backend & data", ko: "백엔드 · 데이터" },
        items: ["Python", "FastAPI", "PostgreSQL", "Supabase"],
      },
      { group: "AI", items: ["RAG", "OpenAI API", "Gemini API", "Claude Code", "Codex"] },
      {
        group: { en: "Collaboration & tools", ko: "협업 · 도구" },
        items: ["Git", "GitHub", "GitHub Actions", "Figma", "Notion"],
      },
    ],
  },
};

export const awards: { year: string; title: Text; detail: Text }[] = [
  {
    year: "2026",
    title: { en: "Excellence Award", ko: "우수상" },
    detail: {
      en: "KNU AI·SW Startup Challenge Camp · Augu",
      ko: "강원대 AI·SW 창업 도전 캠프 · Augu",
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
    how: { en: "How I work", ko: "일하는 방식" },
    skills: { en: "Skills", ko: "기술" },
    work: { en: "Work", ko: "프로젝트" },
    awards: { en: "Awards & more", ko: "수상 및 기타 경험" },
    path: { en: "Path", ko: "경력" },
    contact: { en: "Contact", ko: "연락처" },
  },
  strengths: { en: "STRENGTHS", ko: "핵심 역량" },
  how: "How I Work",
  howSub: { en: "From problem to improvement", ko: "일하는 방식" },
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
  feedbackInsight: { en: "Key takeaway", ko: "핵심 회고" },
  moreDetails: { en: "Read more", ko: "자세히 보기" },
  closeDialog: { en: "Close", ko: "닫기" },
  viewMore: { en: "Learn more ↓", ko: "자세히 보기 ↓" },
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
  features: { en: "Features", ko: "기능 소개" },
  problemsAndSolutions: { en: "Problems & solutions", ko: "문제와 해결" },
  outcome: { en: "Outcome", ko: "성과" },
  glance: { en: "At a glance", ko: "한눈에 보기" },
  feedback: { en: "Tester feedback", ko: "테스터 피드백" },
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
