import type { Role, Text } from "@/lib/i18n";

/**
 * Project data shared by /frontend and /pm.
 * Each project has a view per role: the frontend view tells the build story
 * (problem → solution → result), the PM view tells the decision story
 * (problem → what I did → result). Rich text: **bold**.
 * Unknown facts are marked `tbd` and shown as "To be added". Never invent numbers.
 */

export type Detail = { label: Text; body: Text; tbd?: boolean };

export type Background = { business: Text; pain: Text };

export type Outcome = {
  /** What worked, with numbers where they exist. */
  wins: Text[];
  /** What didn't go well, and what I'd do differently. */
  miss?: { what: Text; next?: Text };
  /** A lesson that isn't a miss. */
  lesson?: Text;
};

export type Case = {
  title: Text;
  problem: Text;
  solution: Text;
  result?: Text;
};

export type ProjectView = {
  when: Text;
  summary: Text;
  highlights: Text[];
  stack?: string;
  /** Extra links shown under the card, e.g. repo or design files. */
  links?: { label: Text; href: string }[];
  /** Slides from a presentation, with an optional link to the full deck. */
  deck?: { title: Text; slides: { src: string; alt: Text }[]; pdf?: string };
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
  /** Public GitHub repo, shown as a GitHub button on the project page when the view has no GitHub link. */
  repo?: string;
  /** Company logo in /public, shown next to the project name. */
  logo?: { src: string; alt: string; width: number; height: number };
  /** When the project started, "YYYY-MM". Used to sort the full list newest first. Omit if unknown. */
  start?: string;
  /** Business context and the user's pain point. Shared by both versions. */
  background?: Background;
  /** Overall result: wins, and any miss with a retrospective. Shared by both versions. */
  outcome?: Outcome;
  views: Partial<Record<Role, ProjectView>>;
};

const ROLE: Text = { en: "My role", ko: "내 역할" };

export const projects: Project[] = [
  {
    id: "vsgg",
    repo: "https://github.com/shuding0307/VSGG-FE",
    logo: { src: "/logos/vsgg.png", alt: "VSGG", width: 200, height: 200 },
    start: "2024-06",
    name: "VSGG",
    tone: "pink",
    live: "https://vsgg.co.kr/",
    background: {
      business: {
        en: "A community where League of Legends players upload game-play clips and other players vote on who was at fault. A live service I worked on for 2 years and 4 months.",
        ko: "롤 플레이어가 플레이 영상을 올리고, 누구 잘못인지 다른 플레이어들의 투표로 판정받는 커뮤니티. 2년 4개월 동안 함께 운영한 라이브 서비스입니다.",
      },
      pain: {
        en: "On mobile the home page took 4.14 seconds to show its main content, so visitors waited before they could watch or vote.",
        ko: "모바일에서 홈 화면의 주요 콘텐츠가 보이기까지 4.14초가 걸려, 들어오자마자 영상을 보거나 투표하기 전에 기다려야 했습니다.",
      },
    },
    outcome: {
      wins: [
        { en: "Mobile Lighthouse 82 → 97", ko: "모바일 Lighthouse 82 → 97" },
        {
          en: "LCP 4.14s → 2.33s (−44%), first-load JS 206 kB → 116 kB (−44%)",
          ko: "LCP 4.14초 → 2.33초(−44%), 첫 로드 JS 206 kB → 116 kB(−44%)",
        },
        {
          en: "Voting, result graphs, disputes and new vote types shipped through reviewed PRs over 2+ years",
          ko: "2년 넘게 PR 리뷰를 거쳐 투표, 결과 그래프, 이의제기, 새 투표 유형 출시",
        },
      ],
      lesson: {
        en: "User experience improves not from one feature but from finding, measuring and fixing friction again and again over a long time.",
        ko: "사용자 경험은 기능 한 번 추가로 좋아지는 게 아니라, 불편을 발견하고 측정하고 개선하는 일을 오래 반복할 때 좋아진다는 걸 배웠습니다.",
      },
    },
    views: {
      frontend: {
        when: {
          en: "Jun 2024 – Oct 2026 · Frontend Engineer",
          ko: "2024.06 – 2026.10 · 프론트엔드",
        },
        summary: {
          en: "LoL game-play clip voting community. Improved mobile performance through SSR with TanStack Query hydration, code splitting and dependency cleanup, and maintained the live product for 2+ years through reviewed PRs.",
          ko: "롤(LoL) 플레이 영상 판정 투표 커뮤니티. React Query hydration을 활용한 SSR, 코드 스플리팅, 의존성 정리로 모바일 성능을 개선했고, 리뷰를 거친 PR로 2년 넘게 라이브 서비스를 운영했습니다.",
        },
        highlights: [
          "Lighthouse **82 → 97**",
          "LCP **−44%**",
          "First Load JS **−44%**",
          { en: "**2+ yrs** live", ko: "**2년+** 운영" },
        ],
        stack: "Next.js · TypeScript · React Query · Zustand · Tailwind CSS",
        cases: [
          {
            title: { en: "Slow mobile first load", ko: "느린 모바일 첫 화면" },
            problem: {
              en: "The mobile home page loaded slowly: LCP 4.14s and 206 kB of First Load JS.",
              ko: "모바일 홈 화면 로딩이 느렸습니다. LCP 4.14초, First Load JS 206 kB였습니다.",
            },
            solution: {
              en: "Prefetched data on the server with TanStack Query hydration, split mobile and desktop code, and removed unused libraries.",
              ko: "React Query hydration으로 서버에서 데이터를 미리 불러오고, 모바일·데스크톱 코드를 나누고, 쓰지 않는 라이브러리를 정리했습니다.",
            },
            result: {
              en: "Lighthouse 82 → 97, LCP 4.14s → 2.33s, First Load JS 206 kB → 116 kB.",
              ko: "Lighthouse 82 → 97, LCP 4.14초 → 2.33초, First Load JS 206 kB → 116 kB.",
            },
          },
        ],
        details: [],
      },
      pm: {
        stack: "Next.js · TypeScript · React Query · Zustand · Tailwind CSS",
        wide: true,
        when: {
          en: "Jun 2024 – Oct 2026 · Frontend",
          ko: "2024.06 – 2026.10 · 프론트엔드",
        },
        summary: {
          en: "I noticed pages felt slow before anyone asked, measured it, and turned it into a concrete problem. When other parts broke, I narrowed down the cause with the network tab and console before handing it over with fix options.",
          ko: "누가 시키기 전에 페이지가 느리다는 걸 느끼고 측정해서 구체적인 문제로 바꿨습니다. 다른 파트에서 오류가 나면 네트워크 탭과 콘솔로 원인을 좁힌 뒤 수정 방안과 함께 넘기는 걸 원칙으로 했습니다.",
        },
        highlights: [
          "Lighthouse **82 → 97**",
          { en: "Mobile LCP **−44%**", ko: "모바일 LCP **44%** 개선" },
          { en: "**2+ yrs** live", ko: "**2년+** 운영" },
        ],
        cases: [
          {
            title: {
              en: "A slowness nobody had flagged",
              ko: "아무도 짚지 않은 느림",
            },
            problem: {
              en: "Mobile pages loaded slowly: Lighthouse 82, LCP 4.14s, 206 kB of first-load JS.",
              ko: "모바일 페이지가 느렸습니다. Lighthouse 82점, LCP 4.14초, 첫 로드 JS 206 kB였습니다.",
            },
            solution: {
              en: "Applied SSR with TanStack Query hydration, code splitting and dependency cleanup, and shipped through reviewed PRs.",
              ko: "React Query hydration을 활용한 SSR, 코드 스플리팅, 의존성 정리를 적용하고 PR 리뷰를 거쳐 반영했습니다.",
            },
            result: {
              en: "Lighthouse 82 → 97, LCP 4.14s → 2.33s, first-load JS 206 kB → 116 kB.",
              ko: "Lighthouse 82 → 97, LCP 4.14초 → 2.33초, 첫 로드 JS 206 kB → 116 kB.",
            },
          },
        ],
        details: [
          {
            label: { en: "Tech notes", ko: "기술 메모" },
            body: {
              en: "SSR with React Query hydration, mobile/desktop code splitting and dependency cleanup took first-load JS from 206 kB to 116 kB. Built voting components, result graphs and new vote types through reviewed PRs.",
              ko: "React Query hydration을 활용한 SSR, 모바일·데스크톱 코드 스플리팅, 의존성 정리로 첫 로드 JS를 206 kB에서 116 kB로 줄였습니다. 투표 컴포넌트, 결과 그래프, 새 투표 유형을 PR 리뷰를 거쳐 만들었습니다.",
            },
          },
        ],
      },
    },
  },
  {
    id: "augu",
    repo: "https://github.com/shuding0307/Augu-public",
    logo: { src: "/logos/augu.svg", alt: "Augu", width: 84, height: 88 },
    start: "2026-09",
    name: "Augu",
    tone: "navy",
    live: "https://www.augu.site/",
    background: {
      business: {
        en: "The creator economy was about $250B in 2023 and is projected to reach $480B by 2027 (Goldman Sachs). Yet Instagram Insights gives numbers without interpretation, management SaaS is priced for agencies, general AI chatbots aren't grounded in your own data, and consulting is expensive and stops after you post.",
        ko: "크리에이터 경제는 2023년 약 2,500억 달러에서 2027년 4,800억 달러로 커질 전망입니다(Goldman Sachs). 그런데 인스타그램 인사이트는 해석 없이 지표만 보여주고, SNS 관리 SaaS는 에이전시용 가격이고, 범용 AI 챗봇은 내 계정 데이터에 근거하지 않고, 컨설팅은 비싸고 게시 후까지 따라와 주지 않습니다.",
      },
      pain: {
        en: "Beginner creators can't find their strengths and point of difference, and can't turn how a post performed into what to do next. Reels full of growth tips and consulting requests showed how common this struggle is.",
        ko: "초보 크리에이터는 자신의 강점과 차별점을 찾기 어렵고, 콘텐츠 성과를 다음 전략으로 잇지 못합니다. 계정 성장 팁 릴스와 컨설팅 요청이 끊이지 않는 데서 이런 고민이 흔하다는 걸 봤습니다.",
      },
    },
    outcome: {
      wins: [
        {
          en: "394 visitors in under 4 weeks after a solo launch",
          ko: "혼자 출시해 4주 안에 방문자 394명",
        },
        {
          en: "Excellence Award for the business plan, KNU AI·SW Startup Challenge Camp 2026",
          ko: "2026 강원대 AI·SW 창업도전캠프 사업계획서 발표 우수상",
        },
        {
          en: "Pivoted to public-post analysis to get around data access limits, and saw early user interest",
          ko: "데이터 접근 제약을 공개 게시물 분석으로 우회해 초기 사용자 관심 확인",
        },
      ],
      miss: {
        what: {
          en: "Lowering the barrier brought users in, but weakened personalization, the core value. The redesigned version, built around brand guides, has few users so far and is on hold.",
          ko: "진입 장벽을 낮추자 사용자는 늘었지만 핵심 가치였던 개인화가 약해졌습니다. 브랜드 가이드 중심으로 다시 설계한 버전은 아직 사용자가 적어 현재 보류 중입니다.",
        },
        next: {
          en: "I'd split it from the start into a light try-it-out stage and a connect-your-account stage for deeper use, so checking interest and delivering personalization move together.",
          ko: "처음부터 '가볍게 써 보는 단계'와 '계정을 연결해 깊게 쓰는 단계'를 나눠, 사용자 관심 확인과 개인화를 같이 가져가겠습니다.",
        },
      },
    },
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
        cases: [
          {
            title: {
              en: "Inconsistent, costly AI analysis",
              ko: "들쭉날쭉하고 비싼 AI 분석",
            },
            problem: {
              en: "Early analysis results were inconsistent and API calls were costly.",
              ko: "초기 분석 결과의 품질이 들쭉날쭉했고 API 비용이 컸습니다.",
            },
            solution: {
              en: "Iterated the prompts through 9 versions, then changed them to reflect each user's captions and speaking style after feedback said results weren't personal enough.",
              ko: '프롬프트를 9차례 개선했고, "개인화가 부족하다"는 피드백을 받은 뒤 사용자의 캡션과 영상 말투를 반영하도록 바꿨습니다.',
            },
            result: {
              en: "394 visitors in under 4 weeks and an Excellence Award at the KNU AI·SW Startup Challenge Camp.",
              ko: "4주 만에 방문자 394명, 강원대 AI·SW 창업 챌린지 캠프 우수상.",
            },
          },
        ],
        details: [],
      },
      pm: {
        stack: "Next.js · TypeScript · OpenAI & Gemini APIs · Apify · Vercel",
        deck: {
          title: {
            en: "Business plan pitch · KNU AI·SW Startup Challenge Camp 2026",
            ko: "사업계획서 발표 · 2026 강원대 AI·SW 창업도전캠프",
          },
          pdf: "/projects/augu/augu-pitch-deck.pdf",
          slides: [
            {
              src: "/projects/augu/persona.jpg",
              alt: {
                en: "Persona and problem: a food creator with 2,500 followers asking what makes her content stand out",
                ko: "페르소나와 문제상황: 팔로워 2500명 맛집 크리에이터의 세 가지 고민",
              },
            },
            {
              src: "/projects/augu/features.jpg",
              alt: {
                en: "Augu's five features: account diagnosis, brand guide, Reels analysis, AI content planning, weekly analysis",
                ko: "AUGU의 5가지 주요 기능: 계정 진단, 브랜드 가이드, 릴스 분석, AI 콘텐츠 기획, 주간 분석",
              },
            },
            {
              src: "/projects/augu/difference.jpg",
              alt: {
                en: "How Augu differs from existing tools: a growth strategy fitted to your account",
                ko: "AUGU의 차별점: 기존 서비스와 달리 내 계정에 맞는 성장 전략",
              },
            },
          ],
        },
        when: {
          en: "Sep 2026 – Present (on hold) · Solo: research, planning, build",
          ko: "2026.09 – 현재 (보류 중) · 1인 기획·개발",
        },
        summary: {
          en: "An AI personal-branding service for beginner creators. Without a business registration, Instagram data was only open to registered testers, so I pivoted to analysing public posts from a handle and saw early user interest with 394 visitors in 4 weeks. Users then said it wasn't personal enough, so I went back to the original plan of brand guides and checking an account against them. The redesigned version is on hold for now.",
          ko: "초보 크리에이터를 위한 AI 퍼스널 브랜딩 서비스. 사업자 등록 없이는 인스타 데이터를 테스터로 등록된 계정만 쓸 수 있어, 아이디만 넣으면 공개 게시물로 분석하도록 방향을 바꿔 4주 만에 방문자 394명으로 초기 사용자 관심을 확인했습니다. 이후 개인화가 부족하다는 피드백을 받고, 초기 기획이던 브랜드 가이드와 가이드 기반 계정 점검으로 다시 설계했습니다. 재설계 버전은 현재 보류 중입니다.",
        },
        highlights: [
          {
            en: "**394** active users in 4 wks",
            ko: "4주 활성 사용자 **394**명",
          },
          {
            en: "Product direction improved from user feedback",
            ko: "사용자 피드백 기반 방향 개선",
          },
          { en: "Startup camp Excellence Award", ko: "창업캠프 우수상" },
        ],
        cases: [
          {
            title: {
              en: "No Instagram data without a business registration",
              ko: "사업자 등록 없이는 쓸 수 없는 인스타 데이터",
            },
            problem: {
              en: "Without a business registration, Instagram data was only available to accounts registered as testers, and that was too high a barrier for new users.",
              ko: "사업자 등록이 없어 인스타그램 데이터는 테스터로 등록한 계정만 가져올 수 있었고, 이 방식은 새 사용자에게 진입 장벽이 너무 높았습니다.",
            },
            solution: {
              en: "Changed the plan so that entering a public account handle is enough: the service pulls public posts and analyses them without Instagram Insights.",
              ko: "공개 계정 아이디만 넣으면 공개 게시물을 가져와 인스타 인사이트 없이 분석하도록 기획을 바꿨습니다.",
            },
            result: {
              en: "394 visitors in 4 weeks: early user interest confirmed.",
              ko: "4주 만에 방문자 394명으로 초기 사용자 관심을 확인했습니다.",
            },
          },
          {
            title: { en: '"Not personal enough"', ko: '"개인화가 부족하다"' },
            problem: {
              en: "The users who came in said the analysis wasn't personal enough.",
              ko: "들어온 사용자들에게서 개인화가 부족하다는 피드백을 받았습니다.",
            },
            solution: {
              en: "Recognised the tradeoff: without Insights, deep personalization is hard. Redesigned around the original plan: generate a brand guide, then check whether the account is run according to it.",
              ko: "인사이트 없이는 깊은 개인화가 어렵다는 트레이드오프를 확인하고, 초기 기획이던 브랜드 가이드 생성과 가이드에 맞게 계정이 관리되고 있는지 점검하는 서비스로 다시 설계했습니다.",
            },
            result: {
              en: "The redesigned version has few users so far and is on hold.",
              ko: "재설계 버전은 아직 사용자가 적어 현재 보류 중입니다.",
            },
          },
        ],
        details: [
          {
            label: { en: "Tech notes", ko: "기술 메모" },
            body: {
              en: "Built with Next.js and TypeScript on the OpenAI and Gemini APIs, collecting public posts with Apify. Iterated the prompts through 9 versions to improve output quality and cut API cost.",
              ko: "Next.js와 TypeScript로 만들고 OpenAI·Gemini API를 썼으며, 공개 게시물은 Apify로 수집했습니다. 프롬프트를 9차례 개선해 결과 품질을 높이고 API 비용을 줄였습니다.",
            },
          },
          {
            label: { en: "User flow", ko: "사용자 흐름" },
            body: {
              en: "Account diagnosis → brand discovery → content planning → posting → performance analysis → strategy update, then around again.",
              ko: "계정 진단 → 브랜드 발견 → 콘텐츠 기획 → 게시 → 성과 분석 → 전략 개선, 그리고 다시 반복.",
            },
          },
        ],
      },
    },
  },
  {
    id: "planu",
    repo: "https://github.com/Plan-You/PlanU-FE",
    logo: { src: "/logos/planu.png", alt: "PlanU", width: 192, height: 240 },
    start: "2024-11",
    name: "PlanU",
    tone: "pink",
    background: {
      business: {
        en: "Friends, study groups and project teams coordinate plans again and again. Existing scheduling tools only let you pick days of the week and times.",
        ko: "친구 약속, 스터디, 팀 프로젝트처럼 일정을 반복해서 맞춰야 하는 모임이 많습니다. 기존 일정 조율 서비스는 요일과 시간만 고를 수 있었습니다.",
      },
      pain: {
        en: "In a group chat, schedules shared one by one get buried as messages pile up, and nobody can see which days this month work for everyone.",
        ko: "단체 채팅방에서는 각자 공유한 일정이 메시지에 묻히고, 이번 달 중 다 같이 되는 날을 한눈에 보기 어렵습니다.",
      },
    },
    outcome: {
      wins: [
        {
          en: "Deployed with a separate React frontend and Java backend",
          ko: "React 프론트엔드와 Java 백엔드를 분리한 구조로 배포",
        },
        {
          en: "Real-time chat with read receipts, unread counts and image sharing",
          ko: "읽음 처리, 안 읽은 사람 수, 이미지 전송을 갖춘 실시간 채팅",
        },
        {
          en: "Led a team of 6 to launch in 10 months, with 3 QA rounds over 13 scenarios",
          ko: "6인 팀을 이끌어 10개월 만에 출시, 13개 시나리오 3차 QA",
        },
      ],
      lesson: {
        en: "I moved from just building features to finding what users struggle with and designing the service structure and experience around it. Agreeing on API specs and data structures with the backend matters as much as the features, and building a product is a different problem from launching it to a market.",
        ko: "기능을 구현하는 데서 나아가 사용자의 불편함을 발견하고, 이를 해결하기 위한 서비스 구조와 사용자 경험을 설계하는 과정을 경험했습니다. 기능이 맞물리는 서비스에서는 백엔드와 API 명세·데이터 구조를 맞추는 협업이 기능만큼 중요하고, 아이디어를 제품으로 만드는 것과 시장에 내놓는 것은 다른 문제라는 걸 배웠습니다.",
      },
    },
    views: {
      frontend: {
        when: {
          en: "Nov 2024 – Jun 2025 · Side project · Team Lead & Frontend",
          ko: "2024.11 – 2025.06 · 사이드 프로젝트 · 팀장 · 프론트엔드",
        },
        summary: {
          en: "A group scheduling app that takes friends and teams from creating a group to meeting up: a monthly shared calendar, group chat and live location on the day. I led planning and built the frontend with React, TypeScript, TanStack Query and Zustand, including real-time chat over STOMP and multi-step schedule forms.",
          ko: "모임 생성부터 약속 당일 만남까지 이어지는 그룹 일정 조율 앱. 월 단위 공유 캘린더, 모임 채팅, 약속 당일 위치 공유를 갖췄습니다. 기획을 리드하고 React, TypeScript, React Query, Zustand로 프론트엔드를 개발했으며, STOMP 실시간 채팅과 여러 단계의 일정 폼을 구현했습니다.",
        },
        highlights: [
          { en: "Monthly shared calendar", ko: "월 단위 공유 캘린더" },
          { en: "Read receipts", ko: "읽음 처리" },
          { en: "Unread counts", ko: "안 읽은 사람 수" },
          { en: "Image sharing", ko: "이미지 전송" },
        ],
        stack:
          "React · TypeScript · React Query · Zustand · STOMP · SCSS Modules",
        links: [
          { label: "GitHub", href: "https://github.com/Plan-You/PlanU-FE" },
        ],
        cases: [
          {
            title: {
              en: "Real-time chat for group plans",
              ko: "그룹 약속을 위한 실시간 채팅",
            },
            problem: {
              en: "Sharing availability one by one in a group chat gets harder to compare as messages pile up, so it is hard to see everyone's schedule at a glance.",
              ko: "단체 채팅방에서 각자 일정을 공유하면 메시지가 쌓일수록 비교하기 어렵고, 여러 사람의 일정을 한눈에 보기 어려웠습니다.",
            },
            solution: {
              en: "Built group chat over STOMP and SockJS with date-grouped messages, read receipts, live unread counts and image sending, plus multi-step schedule forms with Zustand. Server data goes through TanStack Query, and components are styled with SCSS Modules.",
              ko: "STOMP·SockJS로 날짜별 메시지 묶음, 읽음 처리, 실시간 안 읽은 사람 수, 이미지 전송을 갖춘 그룹 채팅을 만들고, Zustand로 여러 단계의 일정 폼을 구현했습니다. 서버 데이터는 React Query로 관리하고, 컴포넌트는 SCSS Module로 스타일링했습니다.",
            },
            result: {
              en: "Built and deployed with a separate React frontend and Java backend, shipping real-time group chat while leading planning as team lead.",
              ko: "React 프론트엔드와 Java 백엔드를 분리한 구조로 개발해 배포까지 했고, 팀장으로 기획을 이끌면서 실시간 그룹 채팅을 완성했습니다.",
            },
          },
          {
            title: {
              en: "Tokens, requests and routes",
              ko: "토큰 재발급과 API 요청 정리",
            },
            problem: {
              en: "Expired access tokens interrupted requests, and a route-parameter error caused wrong API calls.",
              ko: "만료된 액세스 토큰 때문에 요청이 끊기고, 라우트 파라미터 오류로 잘못된 API 호출이 발생했습니다.",
            },
            solution: {
              en: "Implemented access-token reissue that retries the failed request, fixed the route-parameter error behind the wrong calls, and moved request data from query params to the request body.",
              ko: "액세스 토큰을 재발급하고 실패한 요청을 다시 보내는 로직을 구현하고, 잘못된 호출의 원인이던 라우트 파라미터 오류를 고치고, 요청 데이터를 params에서 body로 옮겼습니다.",
            },
          },
          {
            title: {
              en: "Rendering bugs in chat and schedules",
              ko: "채팅·일정 화면의 렌더링 버그",
            },
            problem: {
              en: "The creator's name was added again and again in the member box, and entering a chat room showed empty speech bubbles.",
              ko: "일정의 참석자 박스에 생성자 이름이 중복으로 쌓이고, 채팅방에 들어가면 빈 말풍선이 보였습니다.",
            },
            solution: {
              en: "The member box's effect re-ran on every member-list change, so I made it run once on mount and hid the attendee box for personal schedules. For chat, I rendered by message type: text and images as bubbles, join and leave events as a short notice, and nothing for the other types.",
              ko: '참석자 박스의 effect가 멤버 목록이 바뀔 때마다 다시 실행되던 게 원인이라 처음 한 번만 실행되게 바꾸고, 개인 일정에서는 참석자 박스를 숨겼습니다. 채팅은 메시지 타입별로 렌더링을 나눠 텍스트·이미지는 말풍선, 입장·퇴장은 "OO님이 입장/퇴장했습니다" 안내 문구로 보여주고, 나머지 타입은 그리지 않게 했습니다.',
            },
            result: {
              en: "No more duplicated names or empty bubbles.",
              ko: "이름 중복과 빈 말풍선이 사라졌습니다.",
            },
          },
        ],
        details: [
          {
            label: ROLE,
            body: {
              en: "Built the frontend with React and TypeScript: server data and API integration with React Query, global state with Zustand, components styled with SCSS Modules, and collaboration through GitHub. As team lead I also defined the features from the user's side and designed the user flow and wireframes.",
              ko: "React와 TypeScript로 프론트엔드를 개발했습니다. React Query로 서버 데이터와 API 연동을, Zustand로 전역 상태를 관리하고, SCSS Module로 컴포넌트를 스타일링했으며, GitHub로 협업했습니다. 팀장으로서 사용자 관점의 기능 정의와 사용자 흐름·와이어프레임 설계도 맡았습니다.",
            },
          },
          {
            label: { en: "Architecture", ko: "구조" },
            body: {
              en: "Separate frontend (React, TypeScript, React Query, Zustand) and Java backend, built and deployed. Agreeing on API specs and data structures with the backend was as much of the work as the features.",
              ko: "프론트엔드(React, TypeScript, React Query, Zustand)와 Java 백엔드를 분리한 구조로 개발해 배포했습니다. 기능이 맞물리는 만큼 백엔드와 API 명세·데이터 구조를 맞추는 일이 기능 구현만큼 중요했습니다.",
            },
          },
        ],
      },
      pm: {
        stack:
          "React · TypeScript · React Query · Zustand · STOMP · SCSS Modules",
        when: {
          en: "Nov 2024 – Jun 2025 · Side project · Lead of 6 · Planning, frontend",
          ko: "2024.11 – 2025.06 · 사이드 프로젝트 · 6인 팀 리드 · 기획 · 프론트엔드",
        },
        summary: {
          en: "Sharing availability one by one in a group chat gets harder to compare as messages pile up, for one-off plans and for recurring team meetings alike. Starting from weekly scheduling tools, I widened the view to a whole month and planned one flow from creating a group to meeting up on the day.",
          ko: "단체 채팅방에서 각자 일정을 공유하면 메시지가 쌓일수록 비교하기 어렵고, 약속뿐 아니라 팀 프로젝트나 정기 모임처럼 반복되는 조율에서도 같은 문제가 생겼습니다. 기존 주간 단위 일정 조율 서비스에서 출발해 범위를 월 단위로 넓히고, 모임 생성부터 약속 당일 만남까지 한 흐름으로 기획했습니다.",
        },
        highlights: [
          { en: "Led a team of **6**", ko: "**6**인 팀 리딩" },
          { en: "Real-time chat built", ko: "실시간 채팅 기능 구현" },
          { en: "**3** QA rounds", ko: "**3**차 QA 진행" },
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
            title: {
              en: "A side project losing momentum",
              ko: "늘어지던 사이드 프로젝트",
            },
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
            title: {
              en: "Decisions that split the team",
              ko: "갈리는 기술 결정",
            },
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
            label: { en: "Tech notes", ko: "기술 메모" },
            body: {
              en: "Real-time group chat over STOMP and SockJS with date-grouped messages, read receipts, live unread counts and image sending, plus multi-step schedule forms with Zustand.",
              ko: "STOMP·SockJS로 날짜별 메시지 묶음, 읽음 처리, 실시간 안 읽은 사람 수, 이미지 전송을 갖춘 그룹 채팅을 만들고, Zustand로 여러 단계의 일정 폼을 구현했습니다.",
            },
          },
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
            label: ROLE,
            body: {
              en: "Defined the features from the user\'s side, designed the user flow, wireframes and flowchart, wrote the requirements, and split the work across the team. Built the frontend with React and TypeScript: server data and API integration with React Query, global state with Zustand, components styled with SCSS Modules, and collaboration through GitHub.",
              ko: "사용자 관점에서 기능을 정의하고, 사용자 흐름·와이어프레임·플로우차트와 요구사항을 만들고, 팀에 업무를 나눴습니다. 개발에서는 React와 TypeScript로 프론트엔드를 만들고, React Query로 서버 데이터와 API 연동을, Zustand로 전역 상태를 관리했으며, SCSS Module로 컴포넌트를 스타일링하고 GitHub로 협업했습니다.",
            },
          },
        ],
      },
    },
  },
  {
    id: "fatepet",
    repo: "https://github.com/shuding0307/fatepet-fe",
    logo: { src: "/logos/fatepet.svg", alt: "FatePet", width: 162, height: 61 },
    start: "2025-04",
    name: "FatePet",
    tone: "pink",
    background: {
      business: {
        en: "A marketplace where pet funeral businesses register their own services and prices, and pet owners find them by location. Built for the KNU Startup Academy Idea Competition.",
        ko: "반려동물 장례 업체가 서비스와 가격을 직접 등록하고, 보호자가 위치 기반으로 찾는 플랫폼. 강원대 창업아카데미 아이디어 경진대회 프로젝트입니다.",
      },
      pain: {
        en: "Owners need to find and compare funeral services nearby, and businesses need to enter and keep up to date a lot of information: details, up to 100 services and up to 10 photos.",
        ko: "보호자는 가까운 장례 서비스를 찾아 비교해야 하고, 업체는 정보와 서비스 최대 100개, 사진 최대 10장을 입력하고 계속 고쳐야 합니다.",
      },
    },
    outcome: {
      wins: [
        {
          en: "Complete business registration and edit flow",
          ko: "업체 등록·수정 흐름 완성",
        },
        {
          en: "Excellence Award 2025, one of 3 winning teams among 130 students",
          ko: "2025 우수상, 130명 중 수상 3팀",
        },
      ],
    },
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
        cases: [
          {
            title: {
              en: "A heavy registration form",
              ko: "입력할 게 많은 등록 화면",
            },
            problem: {
              en: "Businesses had to enter a lot at once: details, up to 100 services and up to 10 photos, and then edit them later.",
              ko: "업체가 정보, 서비스 최대 100개, 사진 최대 10장을 한 번에 입력하고 나중에 수정할 수 있어야 했습니다.",
            },
            solution: {
              en: "Sent only the changed fields as a PATCH object, switched the fetcher to FormData for image upload, and moved the duplicate-name check into a useCheckDuplicateName hook that blocks submission until it passes.",
              ko: "바뀐 항목만 PATCH 객체로 보내고, 이미지 업로드를 위해 fetcher를 FormData 전송으로 바꾸고, 업체명 중복 확인을 useCheckDuplicateName 훅으로 분리해 확인 전에는 제출을 막았습니다.",
            },
            result: {
              en: "A complete registration and edit flow, and an Excellence Award at the KNU Startup Academy Idea Competition 2025.",
              ko: "등록·수정 흐름을 완성했고, 2025 강원대 창업아카데미 아이디어 경진대회 우수상을 받았습니다.",
            },
          },
        ],
        details: [],
      },
    },
  },
  {
    id: "baeugo",
    logo: {
      src: "/logos/douzone.png",
      alt: "Douzone Bizon",
      width: 143,
      height: 21,
    },
    start: "2026-09",
    name: "BAEUGO",
    tone: "navy",
    background: {
      business: {
        en: "A Douzone Bizon internship project: BAEUGO, a short-form learning platform for working professionals and those about to start work. The mentor set required features, and the development period was short.",
        ko: "더존비즈온 인턴십 프로젝트로, (예비) 직장인 대상 숏폼 학습 플랫폼 BAEUGO(배우고)를 만들었습니다. 멘토가 정한 필수 기능이 있었고, 개발 기간은 짧았습니다.",
      },
      pain: {
        en: "Short videos are easy to watch and easy to forget, so the plan made video → quiz → saved mistakes → re-quiz the core of the service.",
        ko: "짧은 영상은 보기 쉬운 만큼 남는 게 적기 쉬워서, 영상 → 퀴즈 → 오답 저장 → 재출제를 서비스의 핵심으로 기획했습니다.",
      },
    },
    outcome: {
      wins: [
        {
          en: "Database cut from at least 37 tables to 28",
          ko: "DB 테이블 최소 37개 → 28개",
        },
        {
          en: "Must-have and differentiating features finished by the deadline",
          ko: "마감 안에 필수와 차별화 기능까지 완성",
        },
        {
          en: "Protected video playback with signed URLs; access control for 3 roles",
          ko: "signed URL로 보호 영상 재생, 3가지 역할 권한 구분",
        },
      ],
    },
    views: {
      frontend: {
        when: {
          en: "Sep – Nov 2026 · Internship",
          ko: "2026.09 – 2026.11 · 인턴십",
        },
        summary: {
          en: "BAEUGO, a short-form learning platform for working professionals. On the frontend I implemented role-based access control and route guards for 3 roles and integrated signed-URL video playback, and I took part in the DB schema and API design.",
          ko: "(예비) 직장인 대상 숏폼 학습 플랫폼 BAEUGO(배우고). 프론트엔드에서 3가지 역할별 접근 제어와 라우트 가드를 구현하고 signed URL 영상 재생을 연동했으며, DB 스키마와 API 설계에 참여했습니다.",
        },
        highlights: [
          {
            en: "Access control for **3 roles**",
            ko: "**3가지 역할** 접근 제어",
          },
          { en: "Route guards", ko: "라우트 가드" },
          {
            en: "**Signed URL** video playback",
            ko: "**signed URL** 영상 재생",
          },
          { en: "Tables **37+ → 28**", ko: "테이블 **37개+ → 28개**" },
        ],
        cases: [
          {
            title: {
              en: "Different access for each role",
              ko: "역할마다 다른 접근 범위",
            },
            problem: {
              en: "Users in 3 roles needed to see different screens and features.",
              ko: "3가지 역할의 사용자가 볼 수 있는 화면과 기능이 달라야 했습니다.",
            },
            solution: {
              en: "Implemented role-based access control and route guards so each role only reaches its own screens.",
              ko: "역할별 접근 제어와 라우트 가드를 구현해 각 역할이 자기 화면에만 들어갈 수 있게 했습니다.",
            },
            result: {
              en: "Access is split across the 3 roles.",
              ko: "3가지 역할별로 접근이 구분됩니다.",
            },
          },
          {
            title: {
              en: "Protected videos wouldn't play",
              ko: "재생되지 않는 보호 영상",
            },
            problem: {
              en: "Protected lecture videos failed with 401/403 errors.",
              ko: "보호된 강의 영상이 401/403 오류로 재생되지 않았습니다.",
            },
            solution: {
              en: "Found that video requests can't carry an auth header, then compared cookies, a token in the URL and signed URLs with the backend developer. Signed URLs are valid for only a few minutes and were the safest, and I did the frontend integration.",
              ko: "영상 요청에는 인증 헤더를 붙일 수 없다는 원인을 찾고, 백엔드 담당자와 쿠키, 주소에 토큰 붙이기, signed URL을 비교했습니다. signed URL은 몇 분만 유효해 가장 안전했고, 프론트 연동은 제가 맡았습니다.",
            },
            result: {
              en: "Protected videos play through signed URLs.",
              ko: "signed URL 방식으로 보호 영상이 재생됩니다.",
            },
          },
          {
            title: {
              en: "A data model bigger than the scope",
              ko: "범위보다 커진 데이터 구조",
            },
            problem: {
              en: "The plan had more features than the timeline allowed, and the schema had grown with it.",
              ko: "개발 기간에 비해 기획된 기능이 많았고, DB 스키마도 그만큼 커져 있었습니다.",
            },
            solution: {
              en: "Took part in reviewing the schema against the trimmed scope: merged course_versions into courses with an EDITING status, folded the instructor certification table into the profile, and dropped created_at from two link tables.",
              ko: "줄인 기능 범위에 맞춰 스키마 검토에 참여했습니다. course_versions를 courses로 합치고 수정 중에는 status를 EDITING으로 두게 했으며, 강사 인증 파일 테이블은 프로필로 합치고 연결 테이블 두 곳의 created_at을 뺐습니다.",
            },
            result: {
              en: "Database cut from at least 37 tables to 28.",
              ko: "DB 테이블 최소 37개 → 28개.",
            },
          },
        ],
        details: [],
      },
      pm: {
        stack: "Next.js · TypeScript · Tailwind CSS · Zustand",
        when: {
          en: "Sep – Nov 2026 · Internship",
          ko: "2026.09 – 2026.11 · 인턴십",
        },
        summary: {
          en: "BAEUGO, a short-form learning platform for working professionals. The plan had far more features than the timeline allowed, so I split them into three tiers and cut the database to match. With a clear split of roles and AI-assisted development, we finished both the must-have and the differentiating features by the deadline.",
          ko: "(예비) 직장인 대상 숏폼 학습 플랫폼 BAEUGO(배우고). 개발 기간에 비해 기획된 기능이 너무 많아서 세 단계로 나누고 DB도 그 범위에 맞춰 줄였습니다. 역할을 잘 나누고 AI를 활용해 마감 안에 필수 기능과 차별화 기능까지 완성했습니다.",
        },
        highlights: [
          { en: "DB tables **37+ → 28**", ko: "DB 테이블 **37개+ → 28개**" },
          { en: "MVP priorities adjusted", ko: "MVP 우선순위 조정" },
          { en: "Proposed fixes for the lecture-video playback problem", ko: "강의 영상 재생 문제 해결안 제시" },
        ],
        cases: [
          {
            title: {
              en: "Too many features for the timeline",
              ko: "일정보다 많은 기능",
            },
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
            title: {
              en: "Protected videos wouldn't play",
              ko: "재생되지 않는 보호 영상",
            },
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
        details: [
          {
            label: { en: "Tech notes", ko: "기술 메모" },
            body: {
              en: "Built role-based access control and route guards for 3 user roles, and the signed-URL integration for protected video playback.",
              ko: "세 가지 사용자 역할의 접근 제어와 라우트 가드를 구현하고, 보호된 영상 재생에 signed URL을 연동했습니다.",
            },
          },
        ],
      },
    },
  },
  {
    id: "uni-pass",
    repo: "https://github.com/shuding0307/uni-pass",
    start: "2026-03",
    name: "uni-pass",
    tone: "pink",
    background: {
      business: {
        en: "A Software Engineering course project in spring 2026, built by a team of 4.",
        ko: "2026년 1학기 소프트웨어공학 수업의 4인 팀 프로젝트입니다.",
      },
      pain: {
        en: "Once minors and double majors mix, graduation requirements get complicated, and students have to work them out by hand.",
        ko: "부전공·복수전공이 섞이면 졸업요건이 복잡해져서, 학생이 직접 따져 보기 어렵습니다.",
      },
    },
    outcome: {
      wins: [
        { en: "A+", ko: "A+" },
        {
          en: "Requirement checks run on calculation logic, so the part that must not be wrong doesn't depend on AI",
          ko: "틀리면 안 되는 졸업요건 판정은 AI가 아닌 계산 로직으로 처리",
        },
        {
          en: "Teammates sent coffee and gift cards to say thanks",
          ko: "팀원들이 고맙다며 커피와 기프티콘을 보내줌",
        },
      ],
    },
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
        highlights: [
          "**A+**",
          { en: "Team of 4", ko: "4인 팀" },
          { en: "Led without a title", ko: "직책 없이 진행 리드" },
        ],
        cases: [
          {
            title: { en: "A team with no lead", ko: "팀장이 없는 팀" },
            problem: {
              en: "Students had to work out complex graduation requirements by hand when minors and double majors mixed.",
              ko: "부전공·복수전공이 섞이면 학생이 직접 졸업요건을 확인하기가 너무 복잡했습니다.",
            },
            solution: {
              en: "Crawled school policies and documents automatically and answered questions with a RAG chatbot, while the requirement check itself ran on calculation logic so the part that must not be wrong did not depend on AI. Split roles, ran meetings, kept decisions and remaining tasks in Notion, built features, and made and gave the final presentation.",
              ko: "학교 정책과 문서를 크롤링으로 자동 수집하고 RAG 챗봇으로 질문에 답하되, 졸업요건 판정은 계산 로직으로 처리해 틀리면 안 되는 부분을 AI에 맡기지 않았습니다. 역할을 나누고, 회의를 진행하고, 결정 사항과 남은 할 일을 Notion에 정리하고, 개발과 발표 자료 제작·발표까지 맡았습니다.",
            },
            result: {
              en: "A+, and teammates sent coffee and gift cards to say thanks.",
              ko: "A+를 받았고, 팀원들이 고맙다며 커피와 기프티콘을 보내줬습니다.",
            },
          },
        ],
        details: [],
      },
    },
  },
  {
    id: "tripick",
    repo: "https://github.com/CapstoneDesignAI/TRIPICK-Paper",
    start: "2026-04",
    name: "Tripick",
    tone: "navy",
    background: {
      business: {
        en: 'Policy on shrinking regions focuses on bringing in residents, but research argues for growing the "living population": visitors who come, stay and spend. The Korea Tourism Organization\'s 2026 trends also point to local, taste-driven travel.',
        ko: "지역 소멸 대응 정책은 정주인구 늘리기에 집중되어 있지만, 연구들은 지역에 와서 머물고 소비하는 생활인구를 늘려야 한다고 말합니다. 한국관광공사 2026 관광트렌드도 취향 중심의 로컬 여행 확대를 보여줍니다.",
      },
      pain: {
        en: "Little-known regions lack travel information and transport guidance, and travel apps focus on famous spots. In our survey, 81.3% of 91 travelers named a lack of local information as a main pain point.",
        ko: "잘 알려지지 않은 지역은 관광 정보와 교통 안내가 부족하고, 여행 앱은 유명 관광지 중심입니다. 설문에서 91명 중 81.3%가 지역 관광 정보 부족을 주요 불편으로 꼽았습니다.",
      },
    },
    outcome: {
      wins: [
        {
          en: "Recommendations, routes, transport and missions built as one connected service",
          ko: "추천, 동선, 교통, 미션을 하나로 연결한 핵심 기능 구현",
        },
        {
          en: "71 of 91 survey respondents (78%) reacted positively to the service",
          ko: "설문 응답자 91명 중 71명(78%)이 서비스에 긍정적",
        },
        {
          en: "Kakao Maps risk found early and worked around with a web view",
          ko: "카카오맵 일정 리스크를 초기에 발견해 웹뷰로 우회",
        },
      ],
      miss: {
        what: {
          en: "A teammate owned the backend integration with the Korea Tourism Organization's public API. Busy with my own part, I didn't check it early, and the recommendations ended up purely rule-based with no AI, in a project meant to be an AI service. I think it cost us at the final presentation.",
          ko: "팀원 한 명이 백엔드에서 한국관광공사 공공 API 연동을 맡았는데, 제 작업을 하느라 일찍 확인하지 못했습니다. 그 결과 AI 서비스를 만드는 프로젝트였는데도 추천 로직이 AI 없이 룰베이스로만 만들어졌고, 발표에서 더 좋은 점수를 받지 못한 원인이 됐다고 생각합니다.",
        },
        next: {
          en: "Next time I lead, I'll lay out in the design what each member will build, and keep checking that the work still follows the planned direction.",
          ko: "다음에 팀장을 맡는다면 팀원별로 어떤 작업을 할지 설계 단계에서 제대로 따져 정하고, 작업이 기획 방향대로 흘러가는지 중간중간 확인하겠습니다.",
        },
      },
    },
    views: {
      frontend: {
        when: {
          en: "Apr – Jun 2026 · Capstone · Team lead, full-stack",
          ko: "2026.04 – 2026.06 · 캡스톤 · 팀장 · 풀스택",
        },
        summary: {
          en: "A travel app that leads people to regions facing population decline. Kakao Maps doesn't render directly in React Native, so I built the map as a React + Vite web app inside a WebView and connected it to the app with a postMessage bridge.",
          ko: "소멸위기지역으로 여행을 유도하는 여행 앱. 카카오맵은 React Native에서 바로 렌더링되지 않아, 지도를 React + Vite 웹으로 만들어 WebView에 띄우고 postMessage 브리지로 앱과 연결했습니다.",
        },
        highlights: [
          {
            en: "React Native + **WebView**",
            ko: "React Native + **WebView**",
          },
          { en: "**postMessage** bridge", ko: "**postMessage** 브리지" },
          { en: "Map in React + Vite", ko: "React + Vite 지도 웹" },
          { en: "Team lead", ko: "팀장" },
        ],
        stack: "React Native · React · Vite · Kakao Maps · FastAPI",
        links: [
          {
            label: "GitHub",
            href: "https://github.com/CapstoneDesignAI/TRIPICK-Paper",
          },
        ],
        cases: [
          {
            title: {
              en: "Kakao Maps inside React Native",
              ko: "React Native 안의 카카오맵",
            },
            problem: {
              en: "Kakao Maps needs app registration and approval, and it doesn't render directly in React Native. Left late, either could have blocked the schedule.",
              ko: "카카오맵은 앱 등록과 승인을 받아야 하고, React Native에서 바로 렌더링되지도 않습니다. 늦게 알았다면 일정을 막을 수 있는 문제였습니다.",
            },
            solution: {
              en: "Registered the app early, then built the map as a React + Vite web app shown in a WebView and connected it to the app through a postMessage bridge.",
              ko: "앱 등록을 일찍 진행하고, 지도를 React + Vite 웹으로 만들어 WebView에 띄운 뒤 postMessage 브리지로 앱과 연결했습니다.",
            },
            result: {
              en: "The map, routes and place search work inside the app without waiting on a native SDK.",
              ko: "네이티브 SDK를 기다리지 않고 앱 안에서 지도, 동선, 장소 검색이 동작합니다.",
            },
          },
        ],
        details: [
          {
            label: ROLE,
            body: {
              en: "Built features across the React Native front end and the FastAPI back end, and connected the Kakao Maps web view to the app over postMessage. As team lead I also ran the schedule and integrated everyone's work into the finished service.",
              ko: "프론트 React Native와 백엔드 FastAPI에 걸쳐 기능을 개발하고, 카카오맵 웹뷰를 postMessage로 앱과 연결했습니다. 팀장으로 일정을 관리하고 팀원들의 작업을 통합해 서비스를 완성했습니다.",
            },
          },
        ],
      },
      pm: {
        stack: "React Native · React · Vite · Kakao Maps · FastAPI",
        when: {
          en: "Apr – Jun 2026 · Capstone · Team lead, planning, full-stack",
          ko: "2026.04 – 2026.06 · 캡스톤 · 팀장 · 기획 · 풀스택",
        },
        summary: {
          en: "A travel app that leads people to regions facing population decline. Tourism can bring visitors and spending to these regions, but little-known places lack travel information and transport guidance. A survey of 91 travelers in their 20s and 30s confirmed it: 81.3% named a lack of local information as a main pain point.",
          ko: "소멸위기지역으로 여행을 유도하는 여행 앱. 관광은 지역에 방문객과 소비를 불러올 수 있지만, 잘 알려지지 않은 지역은 관광 정보와 교통 안내가 부족합니다. 20~30대 여행 경험자 91명 설문에서 81.3%가 지역 관광 정보 부족을 주요 불편으로 꼽아 이를 확인했습니다.",
        },
        highlights: [
          { en: "User survey of **91** people", ko: "사용자 설문 **91**명" },
          { en: "Survey-based feature planning", ko: "설문 기반 기능 기획" },
          { en: "WebView-based map integration", ko: "WebView 기반 지도 연동" },
        ],
        links: [
          {
            label: "GitHub",
            href: "https://github.com/CapstoneDesignAI/TRIPICK-Paper",
          },
          {
            label: { en: "Design (Figma)", ko: "디자인 (Figma)" },
            href: "https://www.figma.com/design/FRVpFVAMc5iQvbfZaz7A8Q/Tripick?node-id=0-1",
          },
          {
            label: { en: "Flowchart (Figma)", ko: "플로우차트 (Figma)" },
            href: "https://www.figma.com/board/g4dQUBKusRyr4yQmhT31wF/Tripick-%ED%94%8C%EB%A1%9C%EC%9A%B0%EC%B0%A8%ED%8A%B8?node-id=0-1",
          },
          {
            label: { en: "Slides", ko: "발표 자료" },
            href: "https://www.figma.com/deck/lZzMTm0qcuY3izUE2sTlrO",
          },
        ],
        cases: [
          {
            title: { en: "Why don't people visit?", ko: "왜 가지 않을까" },
            problem: {
              en: 'Policy on shrinking regions focuses on residents, but visitors who stay and spend (the "living population") matter too. We needed to know why travelers skip these regions.',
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
            title: {
              en: "A schedule risk in the map",
              ko: "지도에 숨은 일정 리스크",
            },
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
            label: { en: "Tech notes", ko: "기술 메모" },
            body: {
              en: "Built Kakao Maps as a React + Vite web view with lazy SDK loading, bridged to React Native through postMessage, and wrote FastAPI APIs for Kakao OAuth, places and bookmarks, tested with pytest.",
              ko: "카카오맵을 React + Vite 웹뷰로 만들어 SDK를 지연 로딩하고 postMessage로 React Native와 연결했으며, 카카오 OAuth·장소·북마크 FastAPI API를 만들고 pytest로 검증했습니다.",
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
            label: ROLE,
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
    start: "2026-03",
    name: { en: "Ttokttok-i", ko: "똑똑이" },
    tone: "pink",
    background: {
      business: {
        en: "A team project for Startup for All, a Korean government startup program: a voice-command app that guides older adults through their smartphone.",
        ko: "정부 창업 지원 프로그램 '모두의 창업'에 낸 팀 프로젝트로, 시니어가 음성 명령으로 스마트폰 사용을 안내받는 앱입니다.",
      },
      pain: {
        en: "For older adults new to digital devices, apps are text-heavy and busy, and it's hard to tell what to press next.",
        ko: "디지털이 낯선 고령층에게 앱은 글자가 많고 복잡해서, 다음에 무엇을 눌러야 할지 알기 어렵습니다.",
      },
    },
    outcome: {
      wins: [
        {
          en: "Passed round 1 of Startup for All in both cohort 1 and cohort 2",
          ko: "모두의 창업 1기·2기 모두 1차 통과",
        },
        {
          en: "Accessibility rules set from user traits: contrast ≥ 4.5:1, body ≥ 16sp, 60dp main buttons",
          ko: "사용자 특성에서 정한 접근성 기준: 대비 4.5:1 이상, 본문 16sp 이상, 주요 버튼 60dp",
        },
      ],
    },
    views: {
      pm: {
        when: {
          en: "Mar 2026 – Present · Team project · Planning & UI/UX",
          ko: "2026.03 – 현재 · 팀 프로젝트 · 기획 · UI/UX",
        },
        summary: {
          en: "A voice-command app that guides older adults through their smartphone. We planned it as a team; my part was turning the plan into a user flow and UI/UX that people unfamiliar with phones can follow.",
          ko: "디지털이 낯선 시니어가 음성 명령으로 스마트폰 사용을 안내받는 앱. 기획은 팀원들과 함께 했고, 저는 이를 시니어도 따라갈 수 있는 사용 흐름과 UI/UX로 구체화했습니다.",
        },
        highlights: [
          {
            en: "Text contrast **≥ 4.5:1**",
            ko: "텍스트 대비율 **4.5:1 이상**",
          },
          {
            en: "**60dp** main buttons secured",
            ko: "주요 버튼 **60dp** 확보",
          },
          { en: "Startup for All, Round 1", ko: "모두의 창업 1차 통과" },
        ],
        cases: [
          {
            title: {
              en: "A busy screen for seniors",
              ko: "시니어에게 복잡한 화면",
            },
            problem: {
              en: "Apps for seniors were still text-heavy and visually busy.",
              ko: "시니어용 앱인데도 글자가 많고 화면이 정신없었습니다.",
            },
            solution: {
              en: "Designed the user flow and wireframes: large buttons and simple menus, voice command and execution right on the main screen, a floating button to reach the service from inside other apps, an overlay spotlight that leaves only the next button to press and dims the rest by 70%, easy access to help and account settings, and flows for when the AI answer or screen recognition fails.",
              ko: "사용자 흐름과 와이어프레임을 설계했습니다. 큰 버튼과 직관적인 메뉴, 메인 화면에서 바로 쓰는 음성 명령과 실행, 다른 앱을 쓰는 중에도 들어올 수 있는 플로팅 버튼, 다음에 눌러야 할 버튼만 남기고 나머지를 70% 어둡게 덮는 오버레이 강조, 사용 방법·계정 설정 같은 부가 기능의 쉬운 접근, AI 응답 실패나 화면 인식 실패 같은 예외 상황 흐름까지 설계했습니다.",
            },
            result: {
              en: "Passed round 1 of Startup for All, a Korean government startup program, in both cohort 1 and cohort 2.",
              ko: "정부 창업 지원 프로그램 '모두의 창업'에서 1기와 2기 모두 1차를 통과했습니다.",
            },
          },
        ],
        details: [
          {
            label: { en: "Criteria", ko: "기준" },
            body: {
              en: 'Broke "busy" down into user traits (presbyopia, lower contrast sensitivity, color vision differences, hand tremor) and set a rule for each: contrast of at least 4.5:1, body text of at least 16sp, 60dp main buttons. Compared three colour candidates by contrast (blue 6.4:1, deep teal 5.1:1) and unified the screens on one signature blue.',
              ko: '"정신없다"를 노안, 대비 감도 저하, 색각이상, 손 떨림 같은 사용자 특성으로 쪼개고 각각 기준을 정했습니다. 대비 4.5:1 이상, 본문 16sp 이상, 주요 버튼 60dp. 색 후보 세 가지를 대비 수치로 비교해(블루 6.4:1, 딥 틸 5.1:1) 시그니처 블루 하나로 정리했습니다.',
            },
          },
        ],
      },
    },
  },
];

/** Which projects each version shows, in order. */
export const projectOrder: Record<Role, string[]> = {
  frontend: ["vsgg", "baeugo", "tripick", "planu", "fatepet", "augu"],
  pm: ["augu", "baeugo", "tripick", "planu", "uni-pass", "ttokttok", "vsgg"],
};

/**
 * Featured projects per version. The home list shows only these by default, with a toggle for the rest.
 * Leave a version's list empty to show everything without a toggle.
 */
export const featured: Record<Role, string[]> = {
  frontend: ["vsgg", "baeugo", "tripick", "planu"],
  pm: ["augu", "baeugo", "tripick", "planu"],
};

/** Projects for the full list: newest start first, unknown dates last, ties keep the curated order. */
export function byStartDesc<T extends { project: Project }>(items: T[]): T[] {
  return items
    .map((item, i) => ({ item, i }))
    .sort((a, b) => {
      const x = a.item.project.start ?? "";
      const y = b.item.project.start ?? "";
      if (x !== y) return x < y ? 1 : -1;
      return a.i - b.i;
    })
    .map(({ item }) => item);
}

/** Pill colour: in a version with featured projects, featured ones are pink and the rest navy. */
export function isPink(role: Role, project: Project): boolean {
  return featured[role].length > 0
    ? featured[role].includes(project.id)
    : project.tone === "pink";
}

export function findProject(
  role: Role,
  id: string,
): { project: Project; view: ProjectView } | null {
  if (!projectOrder[role].includes(id)) return null;
  const project = projects.find((p) => p.id === id);
  const view = project?.views[role];
  return project && view ? { project, view } : null;
}

export function projectsFor(
  role: Role,
): { project: Project; view: ProjectView }[] {
  return projectOrder[role].map((id) => {
    const project = projects.find((p) => p.id === id);
    const view = project?.views[role];
    if (!project || !view)
      throw new Error(`Project "${id}" has no ${role} view`);
    return { project, view };
  });
}
