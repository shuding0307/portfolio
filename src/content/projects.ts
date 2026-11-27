import type { Role, Text } from "@/lib/i18n";

/**
 * Project data shared by /frontend and /pm.
 * Each project has a view per role: the frontend view tells the build story
 * (problem → solution → result), the PM view tells the decision story
 * (problem → what I did → result). Rich text: **bold**.
 * Unknown facts are marked `tbd` and shown as "To be added". Never invent numbers.
 */

export type Detail = { label: Text; body: Text; tbd?: boolean };

export type Case = { title: Text; problem: Text; solution: Text; result?: Text };

export type ProjectView = {
  when: Text;
  summary: Text;
  highlights: Text[];
  stack?: string;
  /** Extra links shown under the card, e.g. repo or design files. */
  links?: { label: Text; href: string }[];
  /** Problem → solution → result stories. A project can have several. */
  cases?: Case[];
  details: Detail[];
  wide?: boolean;
};

export type Project = {
  id: string;
  name: Text;
  /** pink = team project, navy = solo or company */
  tone: "pink" | "navy";
  live?: string;
  views: Partial<Record<Role, ProjectView>>;
};

const PROBLEM: Text = { en: "Problem", ko: "문제" };
const SOLUTION: Text = { en: "Solution", ko: "해결" };
const DID: Text = { en: "What I did", ko: "한 일" };
const RESULT: Text = { en: "Result", ko: "결과" };

export const projects: Project[] = [
  {
    id: "vsgg",
    name: "VSGG",
    tone: "pink",
    live: "https://vsgg.co.kr/",
    views: {
      frontend: {
        when: { en: "Jun 2024 – Oct 2026 · Frontend Engineer", ko: "2024.06 – 2026.10 · 프론트엔드" },
        summary: {
          en: "LoL game-play clip voting community. Improved mobile performance through SSR with React Query hydration, code splitting and dependency cleanup, and maintained the live product for 2+ years through reviewed PRs.",
          ko: "롤(LoL) 플레이 영상 판정 투표 커뮤니티. React Query hydration을 활용한 SSR, 코드 스플리팅, 의존성 정리로 모바일 성능을 개선했고, 리뷰를 거친 PR로 2년 넘게 라이브 서비스를 운영했습니다.",
        },
        highlights: [
          "Lighthouse **82 → 97**",
          "LCP **−44%**",
          "First Load JS **−44%**",
          { en: "**2+ yrs** live", ko: "**2년+** 운영" },
        ],
        stack: "Next.js · TypeScript · React Query · Zustand · Tailwind CSS",
        details: [
          {
            label: PROBLEM,
            body: {
              en: "The mobile home page loaded slowly: LCP 4.14s and 206 kB of First Load JS.",
              ko: "모바일 홈 화면 로딩이 느렸습니다. LCP 4.14초, First Load JS 206 kB였습니다.",
            },
          },
          {
            label: SOLUTION,
            body: {
              en: "Prefetched data on the server with React Query hydration, split mobile and desktop code, and removed unused libraries.",
              ko: "React Query hydration으로 서버에서 데이터를 미리 불러오고, 모바일·데스크톱 코드를 나누고, 쓰지 않는 라이브러리를 정리했습니다.",
            },
          },
          {
            label: RESULT,
            body: {
              en: "Lighthouse 82 → 97, LCP 4.14s → 2.33s, First Load JS 206 kB → 116 kB.",
              ko: "Lighthouse 82 → 97, LCP 4.14초 → 2.33초, First Load JS 206 kB → 116 kB.",
            },
          },
        ],
      },
      pm: {
        wide: true,
        when: { en: "Jun 2024 – Oct 2026 · Frontend", ko: "2024.06 – 2026.10 · 프론트엔드" },
        summary: {
          en: "I noticed pages felt slow before anyone asked, measured it, and turned it into a concrete problem. When other parts broke, I narrowed down the cause with the network tab and console before handing it over with fix options.",
          ko: "누가 시키기 전에 페이지가 느리다는 걸 느끼고 측정해서 구체적인 문제로 바꿨습니다. 다른 파트에서 오류가 나면 네트워크 탭과 콘솔로 원인을 좁힌 뒤 수정 방안과 함께 넘기는 걸 원칙으로 했습니다.",
        },
        highlights: ["Lighthouse **82 → 97**", "LCP **−44%**", { en: "**2+ yrs** live", ko: "**2년+** 운영" }],
        details: [
          {
            label: PROBLEM,
            body: {
              en: "Mobile pages loaded slowly: Lighthouse 82, LCP 4.14s, 206 kB of first-load JS.",
              ko: "모바일 페이지가 느렸습니다. Lighthouse 82점, LCP 4.14초, 첫 로드 JS 206 kB였습니다.",
            },
          },
          {
            label: DID,
            body: {
              en: "Applied SSR with React Query hydration, code splitting and dependency cleanup, and shipped through reviewed PRs.",
              ko: "React Query hydration을 활용한 SSR, 코드 스플리팅, 의존성 정리를 적용하고 PR 리뷰를 거쳐 반영했습니다.",
            },
          },
          {
            label: RESULT,
            body: {
              en: "Lighthouse 82 → 97, LCP 4.14s → 2.33s, first-load JS 206 kB → 116 kB.",
              ko: "Lighthouse 82 → 97, LCP 4.14초 → 2.33초, 첫 로드 JS 206 kB → 116 kB.",
            },
          },
        ],
      },
    },
  },
  {
    id: "augu",
    name: "Augu",
    tone: "navy",
    live: "https://www.augu.site/",
    views: {
      frontend: {
        when: {
          en: "Sep 2026 – Present · Founder & Product Developer",
          ko: "2026.09 – 현재 · 창업 · 프로덕트 개발",
        },
        summary: {
          en: "AI service for Instagram branding. Launched it solo, iterated the prompts through 9 versions to improve output quality and reduce API costs, and reworked the analysis when users said it wasn't personal enough.",
          ko: "인스타그램 브랜딩을 위한 AI 분석 서비스. 혼자 출시해 프롬프트를 9차례 개선하며 결과 품질을 높이고 API 비용을 줄였고, 개인화가 부족하다는 사용자 피드백을 받아 분석 방식을 고쳤습니다.",
        },
        highlights: [
          { en: "**394** visitors in < 4 wks", ko: "4주 내 방문자 **394**명" },
          { en: "**9** prompt versions", ko: "프롬프트 **9**차 개선" },
          { en: "Excellence Award", ko: "우수상" },
        ],
        stack: "Next.js · TypeScript · OpenAI & Gemini APIs · Apify · Vercel",
        details: [
          {
            label: PROBLEM,
            body: {
              en: "Early analysis results were inconsistent and API calls were costly.",
              ko: "초기 분석 결과의 품질이 들쭉날쭉했고 API 비용이 컸습니다.",
            },
          },
          {
            label: SOLUTION,
            body: {
              en: "Iterated the prompts through 9 versions, then changed them to reflect each user's captions and speaking style after feedback said results weren't personal enough.",
              ko: "프롬프트를 9차례 개선했고, \"개인화가 부족하다\"는 피드백을 받은 뒤 사용자의 캡션과 영상 말투를 반영하도록 바꿨습니다.",
            },
          },
          {
            label: RESULT,
            body: {
              en: "394 visitors in under 4 weeks and an Excellence Award at the KNU AI·SW Startup Challenge Camp.",
              ko: "4주 만에 방문자 394명, 강원대 AI·SW 창업 챌린지 캠프 우수상.",
            },
          },
        ],
      },
      pm: {
        when: { en: "Sep 2026 – Present · Solo: research, planning, build", ko: "2026.09 – 현재 · 1인 조사·기획·개발" },
        summary: {
          en: "Beginner creators struggle to find what sets them apart and to turn a post's results into their next move. I found the demand in the stream of growth-tips Reels and consulting requests, sized the market, mapped where existing tools stop, and launched solo. When the AI answers felt thin, I went back and redesigned the target, problem and features.",
          ko: "초보 크리에이터는 자신의 강점과 차별점을 찾기 어렵고, 콘텐츠 성과를 다음 전략으로 잇기 어렵습니다. 계정 성장 팁 릴스와 컨설팅 요청이 꾸준히 이어지는 데서 수요를 발견하고, 시장 규모와 기존 도구의 한계를 조사한 뒤 혼자 출시했습니다. AI 응답이 허술하다고 느낀 뒤에는 타겟, 문제 정의, 기능을 다시 설계했습니다.",
        },
        highlights: [
          { en: "**394** visitors / 4 wks", ko: "4주 방문자 **394**명" },
          { en: "Market & competitor research", ko: "시장·경쟁 조사" },
          { en: "Excellence Award", ko: "우수상" },
        ],
        details: [
          {
            label: PROBLEM,
            body: {
              en: "Beginner creators can't find their strengths and point of difference, and can't connect how a post performed to what to do next.",
              ko: "초보 크리에이터가 자신의 강점과 차별점을 찾지 못하고, 콘텐츠 성과를 다음 전략으로 연결하기 어렵습니다.",
            },
          },
          {
            label: { en: "Market", ko: "시장" },
            body: {
              en: "Creator economy about $250B in 2023, projected $480B by 2027 (Goldman Sachs, 2023). Social media management software $31.2B in 2025, growing 22% a year (Straits Research).",
              ko: "크리에이터 경제 약 2,500억 달러(2023), 2027년 4,800억 달러 전망(Goldman Sachs, 2023). 소셜미디어 관리 SW 시장 312억 달러(2025), 연 22% 성장(Straits Research).",
            },
          },
          {
            label: { en: "Gap", ko: "기존 도구" },
            body: {
              en: "Instagram Insights shows numbers but no interpretation or next step. Management SaaS is built for agencies and priced for them. General AI chatbots give generic ideas not grounded in your own data. Courses and consulting are expensive and don't track results after you post. None of them closes a personal strategy loop.",
              ko: "인스타그램 인사이트는 지표만 있고 해석과 다음 행동 제안이 없습니다. SNS 관리 SaaS는 기업·에이전시용이라 기능과 가격이 개인에게 과합니다. 범용 AI 챗봇은 내 계정 데이터에 근거하지 않은 일반론이 많고, 강의·컨설팅은 비싸고 게시 후 결과를 계속 추적해 주지 않습니다. 개인화된 전략 루프를 닫아 주는 도구가 없었습니다.",
            },
          },
          {
            label: { en: "User flow", ko: "사용자 흐름" },
            body: {
              en: "Account diagnosis → brand discovery → content planning → posting → performance analysis → strategy update, then around again.",
              ko: "계정 진단 → 브랜드 발견 → 콘텐츠 기획 → 게시 → 성과 분석 → 전략 개선, 그리고 다시 반복.",
            },
          },
          {
            label: DID,
            body: {
              en: "Idea discovery, market and competitor research, service planning, UX/UI design, technical review and development. After launch, changed the prompts to reflect each user's captions and speaking style when feedback said results weren't personal enough, and later redesigned the target, problem definition and features.",
              ko: "아이디어 발굴, 시장·경쟁사 조사, 서비스 기획, UX/UI 설계, 기술 검토와 개발을 맡았습니다. 출시 후 \"개인화가 부족하다\"는 피드백에 맞춰 사용자의 캡션과 영상 말투를 반영하도록 프롬프트를 고쳤고, 이후 타겟, 문제 정의, 기능을 다시 설계했습니다.",
            },
          },
          {
            label: RESULT,
            body: {
              en: "394 visitors in under 4 weeks and an Excellence Award for the business plan at the KNU AI·SW Startup Challenge Camp 2026. The redesigned MVP is built and recruiting testers, which taught me that finding first users and marketing matter as much as building.",
              ko: "4주 안에 방문자 394명, 2026 강원대 AI·SW 창업도전캠프 사업계획서 발표 수상. 다시 설계한 MVP는 완성해 테스터를 모집하고 있고, 이 과정에서 제품을 만드는 것만큼 초기 사용자 확보와 마케팅이 중요하다는 걸 배웠습니다.",
            },
          },
        ],
      },
    },
  },
  {
    id: "planu",
    name: "PlanU",
    tone: "pink",
    views: {
      frontend: {
        when: {
          en: "Nov 2024 – Jun 2025 · Side project · Team Lead & Frontend",
          ko: "2024.11 – 2025.06 · 사이드 프로젝트 · 팀장 · 프론트엔드",
        },
        summary: {
          en: "A group scheduling app that takes friends and teams from creating a group to meeting up: a monthly shared calendar, group chat and live location on the day. I led planning and built the frontend with React, TypeScript, React Query and Zustand, including real-time chat over STOMP and multi-step schedule forms.",
          ko: "모임 생성부터 약속 당일 만남까지 이어지는 그룹 일정 조율 앱. 월 단위 공유 캘린더, 모임 채팅, 약속 당일 위치 공유를 갖췄습니다. 기획을 리드하고 React, TypeScript, React Query, Zustand로 프론트엔드를 개발했으며, STOMP 실시간 채팅과 여러 단계의 일정 폼을 구현했습니다.",
        },
        highlights: [
          { en: "Monthly shared calendar", ko: "월 단위 공유 캘린더" },
          { en: "Read receipts", ko: "읽음 처리" },
          { en: "Unread counts", ko: "안 읽은 사람 수" },
          { en: "Image sharing", ko: "이미지 전송" },
        ],
        stack: "React · TypeScript · React Query · Zustand · STOMP · SCSS Modules",
        links: [{ label: "GitHub", href: "https://github.com/Plan-You/PlanU-FE" }],
        details: [
          {
            label: PROBLEM,
            body: {
              en: "Sharing availability one by one in a group chat gets harder to compare as messages pile up, so it is hard to see everyone's schedule at a glance.",
              ko: "단체 채팅방에서 각자 일정을 공유하면 메시지가 쌓일수록 비교하기 어렵고, 여러 사람의 일정을 한눈에 보기 어려웠습니다.",
            },
          },
          {
            label: SOLUTION,
            body: {
              en: "Built group chat over STOMP and SockJS with date-grouped messages, read receipts, live unread counts and image sending, plus multi-step schedule forms with Zustand. Server data goes through React Query, and components are styled with SCSS Modules.",
              ko: "STOMP·SockJS로 날짜별 메시지 묶음, 읽음 처리, 실시간 안 읽은 사람 수, 이미지 전송을 갖춘 그룹 채팅을 만들고, Zustand로 여러 단계의 일정 폼을 구현했습니다. 서버 데이터는 React Query로 관리하고, 컴포넌트는 SCSS Module로 스타일링했습니다.",
            },
          },
          {
            label: RESULT,
            body: {
              en: "Built and deployed with a separate React frontend and Java backend, shipping real-time group chat while leading planning as team lead.",
              ko: "React 프론트엔드와 Java 백엔드를 분리한 구조로 개발해 배포까지 했고, 팀장으로 기획을 이끌면서 실시간 그룹 채팅을 완성했습니다.",
            },
          },
        ],
      },
      pm: {
        when: {
          en: "Nov 2024 – Jun 2025 · Side project · Lead of 6 · Planning, frontend",
          ko: "2024.11 – 2025.06 · 사이드 프로젝트 · 6인 팀 리드 · 기획 · 프론트엔드",
        },
        summary: {
          en: "Sharing availability one by one in a group chat gets harder to compare as messages pile up, for one-off plans and for recurring team meetings alike. Starting from weekly scheduling tools, I widened the view to a whole month and planned one flow from creating a group to meeting up on the day.",
          ko: "단체 채팅방에서 각자 일정을 공유하면 메시지가 쌓일수록 비교하기 어렵고, 약속뿐 아니라 팀 프로젝트나 정기 모임처럼 반복되는 조율에서도 같은 문제가 생겼습니다. 기존 주간 단위 일정 조율 서비스에서 출발해 범위를 월 단위로 넓히고, 모임 생성부터 약속 당일 만남까지 한 흐름으로 기획했습니다.",
        },
        highlights: [
          { en: "Problem definition", ko: "문제 정의" },
          { en: "User flow & wireframes", ko: "사용자 흐름·와이어프레임" },
          { en: "Tradeoff proposals", ko: "트레이드오프 제안" },
          { en: "**3** QA rounds · **13** scenarios", ko: "QA **3**차 · 시나리오 **13**개" },
        ],
        links: [
          { label: "GitHub", href: "https://github.com/Plan-You/PlanU-FE" },
          {
            label: { en: "Wireframes (Figma)", ko: "와이어프레임 (Figma)" },
            href: "https://www.figma.com/design/RNHlybG5upkaANfDG5nlfb/planU-%EC%99%80%EC%9D%B4%EC%96%B4%ED%94%84%EB%A0%88%EC%9E%84?node-id=0-1",
          },
          {
            label: { en: "Flowchart (Figma)", ko: "플로우차트 (Figma)" },
            href: "https://www.figma.com/board/R6UVJ9RXqBV2Ak84GVTpBS/planU-Flowchart?node-id=0-1",
          },
        ],
        cases: [
          {
            title: { en: "A side project losing momentum", ko: "늘어지던 사이드 프로젝트" },
            problem: {
              en: "I planned the project and formed a team of 6 in September 2024, but with no outside deadline the work kept slipping.",
              ko: "2024년 9월 직접 기획하고 6명 팀을 꾸려 시작했지만, 강제력 없는 사이드 프로젝트라 작업이 점점 늘어졌습니다.",
            },
            solution: {
              en: "Ran weekly meetings to check progress and next steps. Before launch, ran 3 rounds of QA over 13 user scenarios (sign-up, group schedules, live location, chat), split issues by frontend and backend owner, and checked them off at the next meeting. Passed server issues to the backend and deliberately deferred fixes the current structure couldn't support, to protect scope.",
              ko: "매주 회의로 진행 상황과 다음 할 일을 점검했습니다. 출시 전에는 회원가입부터 그룹 일정, 실시간 위치 공유, 채팅까지 13개 사용자 시나리오로 QA를 3차례 진행하고, 이슈를 프론트·백엔드 담당자별로 나눠 다음 회의에서 완료 여부를 확인했습니다. 담당 밖 이슈는 백엔드로 넘기고, 지금 구조에서 고치기 어려운 건 보류로 결정해 범위를 지켰습니다.",
            },
            result: {
              en: "Finished the last core feature, real-time chat, after 10 months and deployed, with most small UI bugs fixed.",
              ko: "10개월 만에 마지막 핵심 기능인 실시간 채팅까지 완성해 배포했고, 사소한 UI 오류도 대부분 고쳤습니다.",
            },
          },
          {
            title: { en: "Decisions that split the team", ko: "갈리는 기술 결정" },
            problem: {
              en: "Security and performance pulled in different directions on login state, chat connections and layout width.",
              ko: "로그인 상태, 채팅 연결, 화면 폭에서 보안과 성능, 편의가 부딪혔습니다.",
            },
            solution: {
              en: "Took each decision to the team as current state, proposal and reason: a localStorage token now with a planned move to HttpOnly cookies, opening the chat socket only when entering a chat room, and widening the layout from a fixed 390px to 390–430px.",
              ko: "각 결정을 현재 상태, 제안, 이유로 묶어 팀에 올렸습니다. 로그인 상태는 우선 로컬스토리지 토큰으로 가고 이후 HttpOnly 쿠키로 옮기는 단계적 계획을 세웠고, 채팅 소켓은 채팅방에 들어갈 때만 연결하고, 화면 폭은 390px 고정에서 390~430px로 넓혔습니다.",
            },
            result: {
              en: "Agreed quickly and kept building, instead of reopening the same debates.",
              ko: "같은 논쟁을 반복하지 않고 빠르게 합의해 개발을 이어갔습니다.",
            },
          },
        ],
        details: [
          {
            label: { en: "Features", ko: "주요 기능" },
            body: {
              en: "Shared calendar to see everyone's availability by month · Groups for plans or team projects, with invites · Group chat to discuss details · Live location sharing on the day.",
              ko: "월 단위로 구성원의 가능한 시간을 보는 공유 캘린더 · 약속이나 팀 프로젝트용 모임 생성과 초대 · 세부 사항을 나누는 모임 채팅 · 약속 당일 실시간 위치 공유.",
            },
          },
          {
            label: { en: "User flow", ko: "사용자 흐름" },
            body: {
              en: "Create a group → invite members → share personal schedules → compare on the shared calendar → settle details in chat → share location on the day. One platform, no switching between apps.",
              ko: "모임 생성 → 구성원 초대 → 개인 일정 공유 → 공유 캘린더에서 확인·조율 → 채팅으로 세부 사항 논의 → 약속 당일 위치 공유. 여러 서비스를 오가지 않고 한 곳에서 끝나도록 설계했습니다.",
            },
          },
          {
            label: DID,
            body: {
              en: "Defined the features from the user\'s side, designed the user flow, wireframes and flowchart, wrote the requirements, and split the work across the team.",
              ko: "사용자 관점에서 기능을 정의하고, 사용자 흐름·와이어프레임·플로우차트와 요구사항을 만들고, 팀에 업무를 나눴습니다.",
            },
          },
          {
            label: RESULT,
            body: {
              en: "Built and deployed with a separate React frontend and Java backend. I learned that agreeing on API specs and data structures across frontend and backend matters as much as the features, and that building a product and launching it to a market are different problems.",
              ko: "React 프론트엔드와 Java 백엔드를 분리한 구조로 개발해 배포까지 했습니다. 기능이 서로 맞물리는 서비스에서는 프론트와 백엔드가 API 명세와 데이터 구조를 맞추는 협업이 기능만큼 중요하다는 것, 그리고 제품을 만드는 것과 시장에 내놓는 것은 다른 문제라는 것을 배웠습니다.",
            },
          },
        ],
      },
    },
  },
  {
    id: "fatepet",
    name: "FatePet",
    tone: "pink",
    views: {
      frontend: {
        when: {
          en: "Apr 2025 – Jun 2025 · Frontend · 4 engineers, 1 planner, 1 designer",
          ko: "2025.04 – 2025.06 · 프론트엔드 · 개발 4 · 기획 1 · 디자인 1",
        },
        summary: {
          en: "A marketplace for finding pet funeral services by location, where businesses register their own services and prices. Owned the whole business registration and edit flow, sent only changed fields via PATCH with multipart image upload, and pulled shared logic such as duplicate-name checks into custom hooks.",
          ko: "반려동물 장례 업체를 위치 기반으로 찾고, 업체가 직접 서비스와 가격을 등록하는 플랫폼. 업체 등록·수정 흐름 전체를 맡아 수정 시 바뀐 항목만 PATCH로 보내고 이미지는 multipart로 업로드했으며, 업체명 중복 확인 같은 공통 로직을 커스텀 훅으로 분리했습니다.",
        },
        highlights: [
          { en: "Up to **100** services", ko: "서비스 최대 **100**개" },
          { en: "Up to **10** photos", ko: "사진 최대 **10**장" },
          { en: "PATCH only changed fields", ko: "변경 항목만 PATCH" },
          { en: "Excellence Award 2025", ko: "2025 우수상" },
        ],
        stack: "Next.js · TypeScript · React Query · Zustand · Tailwind CSS",
        details: [
          {
            label: PROBLEM,
            body: {
              en: "Businesses had to enter a lot at once: details, up to 100 services and up to 10 photos, and then edit them later.",
              ko: "업체가 정보, 서비스 최대 100개, 사진 최대 10장을 한 번에 입력하고 나중에 수정할 수 있어야 했습니다.",
            },
          },
          {
            label: SOLUTION,
            body: {
              en: "Sent only the changed fields as a PATCH object, switched the fetcher to FormData for image upload, and moved the duplicate-name check into a useCheckDuplicateName hook that blocks submission until it passes.",
              ko: "바뀐 항목만 PATCH 객체로 보내고, 이미지 업로드를 위해 fetcher를 FormData 전송으로 바꾸고, 업체명 중복 확인을 useCheckDuplicateName 훅으로 분리해 확인 전에는 제출을 막았습니다.",
            },
          },
          {
            label: RESULT,
            body: {
              en: "A complete registration and edit flow, and an Excellence Award at the KNU Startup Academy Idea Competition 2025.",
              ko: "등록·수정 흐름을 완성했고, 2025 강원대 창업아카데미 아이디어 경진대회 우수상을 받았습니다.",
            },
          },
        ],
      },
    },
  },
  {
    id: "baeugo",
    name: { en: "Douzone Bizon", ko: "더존비즈온" },
    tone: "navy",
    views: {
      pm: {
        when: { en: "Sep – Nov 2026 · Web Engineer Intern", ko: "2026.09 – 2026.11 · 웹 엔지니어 인턴" },
        summary: {
          en: "BAEUGO, a short-form learning platform for working professionals. The plan had far more features than the timeline allowed, so I split them into three tiers and cut the database to match. With a clear split of roles and AI-assisted development, we finished both the must-have and the differentiating features by the deadline.",
          ko: "(예비) 직장인 대상 숏폼 학습 플랫폼 BAEUGO(배우고). 개발 기간에 비해 기획된 기능이 너무 많아서 세 단계로 나누고 DB도 그 범위에 맞춰 줄였습니다. 역할을 잘 나누고 AI를 활용해 마감 안에 필수 기능과 차별화 기능까지 완성했습니다.",
        },
        highlights: [
          { en: "Tables **37+ → 28**", ko: "테이블 **37개+ → 28개**" },
          { en: "Must-have + differentiator **on time**", ko: "마감 안 **필수·차별화 완성**" },
          { en: "Signed-URL proposal", ko: "signed URL 제안" },
          { en: "RBAC for 3 roles", ko: "3가지 역할 권한" },
        ],
        cases: [
          {
            title: { en: "Too many features for the timeline", ko: "일정보다 많은 기능" },
            problem: {
              en: "The planned feature set was too large for the development period.",
              ko: "개발 기간에 비해 기획된 기능이 너무 많았습니다.",
            },
            solution: {
              en: "Split features into must-have (what the mentor required), core differentiator (video → quiz → grading → saved mistakes → re-quiz, with instructors entering quizzes by hand instead of AI generation) and later (kept in the plan only). Reviewed the schema against that scope: merged course_versions into courses with an EDITING status, folded the instructor certification table into the profile, and dropped created_at from two link tables. Then split the work clearly and used AI-assisted development to move fast.",
              ko: "기능을 필수(멘토 요구), 핵심 차별화(영상 → 퀴즈 → 채점·해설 → 오답 저장 → 재출제, 퀴즈는 AI 생성 대신 강사가 직접 입력), 고도화(기획서에만)로 나눴습니다. 스키마도 이 범위에 맞춰 course_versions를 courses로 합치고 수정 중에는 status를 EDITING으로 두게 했으며, 강사 인증 파일 테이블은 프로필로 합치고 연결 테이블 두 곳의 created_at을 뺐습니다. 이후 역할을 분명히 나누고 AI를 활용해 빠르게 개발했습니다.",
            },
            result: {
              en: "Database cut from at least 37 tables to 28, and both the must-have and differentiating features finished by the deadline.",
              ko: "DB 테이블 최소 37개 → 28개, 마감 안에 필수와 차별화 기능까지 완성.",
            },
          },
          {
            title: { en: "Protected videos wouldn't play", ko: "재생되지 않는 보호 영상" },
            problem: {
              en: "Protected lecture videos failed with 401/403 errors.",
              ko: "보호된 강의 영상이 401/403 오류로 재생되지 않았습니다.",
            },
            solution: {
              en: "Found that video requests can't carry an auth header, then took three options to the backend developer with their tradeoffs: cookies (natural, but login logic and CORS must change), a token in the URL (simple, but it ends up in logs) and signed URLs (one more API, but valid for only a few minutes). Recommended signed URLs.",
              ko: "영상 요청에는 인증 헤더를 붙일 수 없다는 원인을 찾고, 백엔드 담당자에게 세 가지 방법을 장단점과 함께 제안했습니다. 쿠키는 자연스럽지만 로그인 로직과 CORS를 고쳐야 하고, 주소에 토큰을 붙이면 간단하지만 로그에 남고, signed URL은 API가 하나 더 필요하지만 몇 분만 유효해 가장 안전합니다. signed URL을 추천했습니다.",
            },
            result: {
              en: "Protected videos play through signed URLs, with the frontend integration done by me.",
              ko: "signed URL 방식으로 프론트 연동까지 마무리해 보호 영상이 재생됩니다.",
            },
          },
        ],
        details: [],
      },
    },
  },
  {
    id: "graduation",
    name: { en: "Graduation Checker", ko: "졸업요건 확인 서비스" },
    tone: "pink",
    views: {
      pm: {
        when: {
          en: "Mar – Jun 2026 · Team of 4 · Software Engineering course",
          ko: "2026.03 – 2026.06 · 4인 팀 · 소프트웨어공학 수업",
        },
        summary: {
          en: "A service that checks graduation requirements automatically, which get complicated once minors and double majors mix. Nobody was named team lead and no one stepped up, so I split the roles, ran our Discord meetings and kept the project moving to the end.",
          ko: "부전공·복수전공이 섞이면 복잡해지는 졸업요건을 자동으로 확인해 주는 서비스. 팀장이 정해지지 않았고 아무도 나서지 않아서, 제가 역할을 나누고 디스코드 회의를 진행하며 끝까지 이끌었습니다.",
        },
        highlights: ["**A+**", { en: "Team of 4", ko: "4인 팀" }, { en: "Led without a title", ko: "직책 없이 진행 리드" }],
        details: [
          {
            label: PROBLEM,
            body: {
              en: "Students had to work out complex graduation requirements by hand when minors and double majors mixed.",
              ko: "부전공·복수전공이 섞이면 학생이 직접 졸업요건을 확인하기가 너무 복잡했습니다.",
            },
          },
          {
            label: DID,
            body: {
              en: "Crawled school policies and documents automatically and answered questions with a RAG chatbot, while the requirement check itself ran on calculation logic so the part that must not be wrong did not depend on AI. Split roles, ran meetings, kept decisions and remaining tasks in Notion, built features, and made and gave the final presentation.",
              ko: "학교 정책과 문서를 크롤링으로 자동 수집하고 RAG 챗봇으로 질문에 답하되, 졸업요건 판정은 계산 로직으로 처리해 틀리면 안 되는 부분을 AI에 맡기지 않았습니다. 역할을 나누고, 회의를 진행하고, 결정 사항과 남은 할 일을 Notion에 정리하고, 개발과 발표 자료 제작·발표까지 맡았습니다.",
            },
          },
          {
            label: RESULT,
            body: {
              en: "A+, and teammates sent coffee and gift cards to say thanks.",
              ko: "A+를 받았고, 팀원들이 고맙다며 커피와 기프티콘을 보내줬습니다.",
            },
          },
        ],
      },
    },
  },
  {
    id: "tripick",
    name: "Tripick",
    tone: "navy",
    views: {
      pm: {
        when: { en: "Apr – Jun 2026 · Capstone · Team lead, planning, full-stack", ko: "2026.04 – 2026.06 · 캡스톤 · 팀장 · 기획 · 풀스택" },
        summary: {
          en: "A travel app that leads people to regions facing population decline. Tourism can bring visitors and spending to these regions, but little-known places lack travel information and transport guidance. A survey of 91 travelers in their 20s and 30s confirmed it: 81.3% named a lack of local information as a main pain point.",
          ko: "소멸위기지역으로 여행을 유도하는 여행 앱. 관광은 지역에 방문객과 소비를 불러올 수 있지만, 잘 알려지지 않은 지역은 관광 정보와 교통 안내가 부족합니다. 20~30대 여행 경험자 91명 설문에서 81.3%가 지역 관광 정보 부족을 주요 불편으로 꼽아 이를 확인했습니다.",
        },
        highlights: [
          { en: "**91** surveyed", ko: "설문 **91**명" },
          { en: "**81.3%** lack local info", ko: "**81.3%** 정보 부족" },
          { en: "**71** of 91 (78%) positive", ko: "91명 중 **71**명(78%) 긍정" },
          { en: "Team lead", ko: "팀장" },
        ],
        links: [
          { label: "GitHub", href: "https://github.com/CapstoneDesignAI/TRIPICK-Paper" },
          {
            label: { en: "Design (Figma)", ko: "디자인 (Figma)" },
            href: "https://www.figma.com/design/FRVpFVAMc5iQvbfZaz7A8Q/Tripick?node-id=0-1",
          },
          {
            label: { en: "Flowchart (Figma)", ko: "플로우차트 (Figma)" },
            href: "https://www.figma.com/board/g4dQUBKusRyr4yQmhT31wF/Tripick-%ED%94%8C%EB%A1%9C%EC%9A%B0%EC%B0%A8%ED%8A%B8?node-id=0-1",
          },
          { label: { en: "Slides", ko: "발표 자료" }, href: "https://www.figma.com/deck/lZzMTm0qcuY3izUE2sTlrO" },
        ],
        cases: [
          {
            title: { en: "Why don't people visit?", ko: "왜 가지 않을까" },
            problem: {
              en: "Policy on shrinking regions focuses on residents, but visitors who stay and spend (the \"living population\") matter too. We needed to know why travelers skip these regions.",
              ko: "지역 소멸 정책은 정주인구에 집중되지만, 와서 머물고 소비하는 생활인구도 중요합니다. 여행자가 이 지역을 찾지 않는 이유부터 확인해야 했습니다.",
            },
            solution: {
              en: "Surveyed 91 travelers in their 20s and 30s instead of guessing, and turned the demand they named (food, hidden spots, transport, taste-based picks) into one flow: taste-based recommendations → AI route → public transport → missions and stamps.",
              ko: "추측 대신 20~30대 여행자 91명에게 설문하고, 응답에서 나온 수요(맛집, 숨은 명소, 교통, 취향 추천)를 취향 기반 추천 → AI 동선 생성 → 대중교통 안내 → 미션·스탬프로 이어지는 하나의 흐름으로 설계했습니다.",
            },
            result: {
              en: "81.3% named a lack of local information as a main pain point, confirming the hypothesis, and 71 of 91 (78%) reacted positively to the service concept.",
              ko: "81.3%가 지역 정보 부족을 주요 불편으로 꼽아 가설을 확인했고, 91명 중 71명(78%)이 서비스 콘셉트에 긍정적으로 반응했습니다.",
            },
          },
          {
            title: { en: "A schedule risk in the map", ko: "지도에 숨은 일정 리스크" },
            problem: {
              en: "Kakao Maps needs app registration and approval, and it doesn't render directly in React Native. Left late, either could have blocked the schedule.",
              ko: "카카오맵은 앱 등록과 승인을 받아야 하고, React Native에서 바로 렌더링되지도 않습니다. 늦게 알았다면 일정을 막을 수 있는 문제였습니다.",
            },
            solution: {
              en: "Registered the app early, which surfaced the risk at the start of the project, and worked around the rendering limit by building the map as a React web view connected to the app through postMessage.",
              ko: "앱 등록을 일찍 진행하면서 이 리스크를 초기에 발견했고, 지도를 React 웹뷰로 만들어 postMessage로 앱과 연결하는 방식으로 우회했습니다.",
            },
            result: {
              en: "The map, routes and place search work inside the app without waiting on a native SDK.",
              ko: "네이티브 SDK를 기다리지 않고 앱 안에서 지도, 동선, 장소 검색이 동작합니다.",
            },
          },
        ],
        details: [
          {
            label: { en: "Why", ko: "근거" },
            body: {
              en: "Policy research argues that regions should grow their \"living population\" (visitors who stay and spend) rather than only residents, and the Korea Tourism Organization's 2026 trends point to local, taste-driven travel. More visits lead to more local spending and a more sustainable region.",
              ko: "정책 연구는 주민등록 인구만이 아니라 지역에 와서 머물고 소비하는 생활인구를 늘려야 한다고 보고, 한국관광공사 2026 관광트렌드도 취향 중심의 로컬 여행 확대를 보여줍니다. 생활인구 증가 → 소비 증가 → 지역 경제 활성화로 이어지는 구조입니다.",
            },
          },
          {
            label: { en: "Features", ko: "핵심 기능" },
            body: {
              en: "Taste-based place recommendations (TourAPI) · AI route generation with an LLM · Public transport guidance (ODsay API) · Map exploration with Kakao Maps · Missions and stamps that pull visitors to more local places.",
              ko: "취향 기반 장소 추천(TourAPI) · LLM 기반 여행 동선 생성 · 대중교통 안내(ODsay API) · 카카오맵 지도 탐색 · 지역 장소 방문을 이끄는 미션·스탬프.",
            },
          },
          {
            label: DID,
            body: {
              en: "As team lead I ran the schedule, coordinated the team and drove key decisions. Co-planned the problem and core features, defined the user flow and main screens, built features (React Native front end, FastAPI back end; Kakao Maps as a React web view over postMessage), and integrated everyone's work through to the finished service.",
              ko: "팀장으로 일정을 관리하고 팀원 간 업무를 조율하며 주요 결정을 이끌었습니다. 문제 정의와 핵심 기능을 함께 기획하고, 사용자 흐름과 주요 화면을 설계하고, 기능을 개발했습니다(프론트 React Native, 백엔드 FastAPI, 카카오맵은 React 웹뷰와 postMessage로 연결). 팀원들의 작업을 통합해 서비스 완성까지 이끌었습니다.",
            },
          },
        ],
      },
    },
  },
  {
    id: "ttokttok",
    name: { en: "Ttokttok-i", ko: "똑똑이" },
    tone: "pink",
    views: {
      pm: {
        when: { en: "Team project · Planning & UI/UX", ko: "팀 프로젝트 · 기획 · UI/UX" },
        summary: {
          en: "A voice-command app that guides older adults through their smartphone. We planned it as a team; my part was turning the plan into a user flow and UI/UX that people unfamiliar with phones can follow.",
          ko: "디지털이 낯선 시니어가 음성 명령으로 스마트폰 사용을 안내받는 앱. 기획은 팀원들과 함께 했고, 저는 이를 시니어도 따라갈 수 있는 사용 흐름과 UI/UX로 구체화했습니다.",
        },
        highlights: [
          { en: "Contrast **≥ 4.5:1**", ko: "대비 **4.5:1 이상**" },
          { en: "**60dp** main buttons", ko: "주요 버튼 **60dp**" },
          { en: "Startup for All, Round 1", ko: "모두의 창업 1차 통과" },
        ],
        details: [
          {
            label: PROBLEM,
            body: {
              en: "Apps for seniors were still text-heavy and visually busy.",
              ko: "시니어용 앱인데도 글자가 많고 화면이 정신없었습니다.",
            },
          },
          {
            label: { en: "Criteria", ko: "기준" },
            body: {
              en: "Broke \"busy\" down into user traits (presbyopia, lower contrast sensitivity, color vision differences, hand tremor) and set a rule for each: contrast of at least 4.5:1, body text of at least 16sp, 60dp main buttons. Compared three colour candidates by contrast (blue 6.4:1, deep teal 5.1:1) and unified the screens on one signature blue.",
              ko: "\"정신없다\"를 노안, 대비 감도 저하, 색각이상, 손 떨림 같은 사용자 특성으로 쪼개고 각각 기준을 정했습니다. 대비 4.5:1 이상, 본문 16sp 이상, 주요 버튼 60dp. 색 후보 세 가지를 대비 수치로 비교해(블루 6.4:1, 딥 틸 5.1:1) 시그니처 블루 하나로 정리했습니다.",
            },
          },
          {
            label: DID,
            body: {
              en: "Designed the user flow and wireframes: large buttons and simple menus, voice command and execution right on the main screen, a floating button to reach the service from inside other apps, an overlay spotlight that leaves only the next button to press and dims the rest by 70%, easy access to help and account settings, and flows for when the AI answer or screen recognition fails.",
              ko: "사용자 흐름과 와이어프레임을 설계했습니다. 큰 버튼과 직관적인 메뉴, 메인 화면에서 바로 쓰는 음성 명령과 실행, 다른 앱을 쓰는 중에도 들어올 수 있는 플로팅 버튼, 다음에 눌러야 할 버튼만 남기고 나머지를 70% 어둡게 덮는 오버레이 강조, 사용 방법·계정 설정 같은 부가 기능의 쉬운 접근, AI 응답 실패나 화면 인식 실패 같은 예외 상황 흐름까지 설계했습니다.",
            },
          },
          {
            label: RESULT,
            body: {
              en: "Passed round 1 of Startup for All, a Korean government startup program, in both cohort 1 and cohort 2.",
              ko: "정부 창업 지원 프로그램 '모두의 창업'에서 1기와 2기 모두 1차를 통과했습니다.",
            },
          },
          {
            label: { en: "Period", ko: "기간" },
            tbd: true,
            body: { en: "To be added.", ko: "추가 예정." },
          },
        ],
      },
    },
  },
];

/** Which projects each version shows, in order. */
export const projectOrder: Record<Role, string[]> = {
  frontend: ["vsgg", "augu", "planu", "fatepet"],
  pm: ["baeugo", "graduation", "planu", "tripick", "augu", "ttokttok", "vsgg"],
};

export function findProject(role: Role, id: string): { project: Project; view: ProjectView } | null {
  if (!projectOrder[role].includes(id)) return null;
  const project = projects.find((p) => p.id === id);
  const view = project?.views[role];
  return project && view ? { project, view } : null;
}

export function projectsFor(role: Role): { project: Project; view: ProjectView }[] {
  return projectOrder[role].map((id) => {
    const project = projects.find((p) => p.id === id);
    const view = project?.views[role];
    if (!project || !view) throw new Error(`Project "${id}" has no ${role} view`);
    return { project, view };
  });
}
