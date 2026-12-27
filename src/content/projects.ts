import type { Role, Text } from "@/lib/i18n";

/**
 * Project data shared by /frontend, /pm, /problemSolver and /ai.
 * Each project has a view per role: the frontend view tells the build story
 * (problem → solution → result), the PM view tells the decision story
 * (problem → what I did → result). An `ai` view is optional: without one, /ai shows
 * the frontend view. Rich text: **bold**.
 * Unknown facts are marked `tbd` and shown as "To be added". Never invent numbers.
 */

export type Detail = { label: Text; body: Text; tbd?: boolean };

export type Background = { business: Text; pain: Text };

export type Outcome = {
  /** What worked, with numbers where they exist. */
  wins: Text[];
  /** What didn't go well, and what I'd do differently. */
  miss?: { what: Text; next?: Text };
  /** More misses, for projects with more than one lesson learned the hard way. */
  moreMisses?: { what: Text; next?: Text }[];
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
  /** Replaces the project's shared background in this view. */
  background?: Background;
  /** Extra links shown under the card, e.g. repo or design files. */
  links?: { label: Text; href: string }[];
  /** Slides from a presentation, with an optional link to the full deck. */
  deck?: { title: Text; slides: { src: string; alt: Text }[]; pdf?: string };
  /** What the product does now and what is planned, shown under the background. */
  features?: { label: Text; body: Text }[];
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
  /** Company logo in /public, shown next to the project name, or small beside the role text when `inline`. */
  logo?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    inline?: boolean;
  };
  /** One line on what the project is, shown above the result chips in the list. */
  tagline?: Text;
  /** When the project started, "YYYY-MM". Used to sort the full list newest first. Omit if unknown. */
  start?: string;
  /** Business context and the user's pain point. Shared by both versions. */
  background?: Background;
  /** Headline numbers shown as cards. Each measures something different, so they stand alone. */
  metrics?: { value: string; label: Text; sub: Text }[];
  metricsNote?: Text;
  /** One-line summary strip: problem, early signal, decision. */
  glance?: { label: Text; body: Text }[];
  /** Real user feedback, grouped, shown as quotes. */
  feedback?: { group: Text; items: Text[]; insight?: Text; points?: Text[] }[];
  /** One closing takeaway under the feedback groups. */
  feedbackInsight?: Text;
  feedbackNote?: Text;
  /** Overall result: wins, and any miss with a retrospective. Shared by both versions. */
  outcome?: Outcome;
  views: Partial<Record<"frontend" | "pm" | "ai", ProjectView>>;
};

const ROLE: Text = { en: "My role", ko: "내 역할" };

export const projects: Project[] = [
  {
    id: "collapia",
    tagline: {
      en: "Collaboration platform for brands and UGC creators",
      ko: "브랜드와 UGC 크리에이터 협업 플랫폼",
    },
    start: "2026-12",
    name: "COLLAPIA",
    tone: "navy",
    live: "https://www.collapia.com",
    logo: { src: "/logos/collapia.svg", alt: "COLLAPIA", width: 512, height: 512 },
    metrics: [
      { value: "56", label: { en: "Pre-registration", ko: "사전 신청" }, sub: { en: "creators signed up", ko: "크리에이터 신청자 수" } },
      { value: "51", label: { en: "Joined", ko: "현재 가입" }, sub: { en: "creators who have joined", ko: "가입한 크리에이터 수" } },
      { value: "2", label: { en: "Before launch", ko: "정식 오픈 전" }, sub: { en: "overseas companies posted jobs", ko: "공고를 등록한 해외 기업 수" } },
    ],
    background: {
      business: {
        en: "More companies are using UGC marketing, and more people in Korea want to work as creators. Working with 4 companies as a UGC creator myself, I experienced first-hand the inefficiency of moving between several communication channels and scattered files during collaboration.",
        ko: "UGC 마케팅을 하는 회사가 많아지고 한국에서도 크리에이터로 활동하고 싶어 하는 사람이 늘고 있습니다. 저도 UGC 크리에이터로 4개 회사와 일하며 협업 과정에서 여러 소통 채널과 흩어진 파일들을 오가야 하는 비효율을 직접 겪었습니다.",
      },
      pain: {
        en: "Creators find it hard to tell how far the job they applied for has progressed. Companies have to look for applicant details, conversations and video files in several places and manage them separately.",
        ko: "크리에이터는 지원한 공고가 어디까지 진행됐는지 알기 어렵습니다. 회사는 지원자 정보와 대화, 영상 파일을 여러 곳에서 따로 찾아 관리해야 합니다.",
      },
    },
    outcome: {
      wins: [
        {
          en: "56 creators pre-registered, and I then announced the official launch to them",
          ko: "크리에이터 56명의 사전 신청을 받은 뒤 정식 오픈 안내",
        },
        {
          en: "2 overseas companies posted jobs before the official launch",
          ko: "정식 오픈 전 해외 기업 2곳이 공고 등록",
        },
        {
          en: "Added Korean and English tabs to job posting based on feedback; a post written in one language is shown in that language on the other language's screen, so it is never blank",
          ko: "의견을 반영해 공고 작성에 한국어·영어 탭 추가. 한 언어로만 쓴 공고는 다른 언어 화면에서도 작성된 언어로 보여 주어 빈 화면 방지",
        },
      ],
      lesson: {
        en: "I learned to look first at where people actually get stuck before building a tool.",
        ko: "도구를 만들기 전에 현업이 실제로 어디서 막히는지 먼저 봐야 한다는 것을 배웠습니다.",
      },
    },
    views: {
      ai: {
        when: {
          en: "Dec 2026 – Present · Solo planning, development and operation",
          ko: "2026.12 – 운영 중 · 1인 기획·개발·운영",
        },
        summary: {
          en: "A platform where brands and UGC creators handle job posts, applications, review and selection, and chat in one place.\nI split the workflow I experienced as a creator into steps and built it into a service.",
          ko: "브랜드와 UGC 크리에이터가 공고 등록, 지원, 검토·선정, 채팅을 한곳에서 처리하는 플랫폼입니다.\n크리에이터로 일하며 겪은 실제 업무 흐름을 단계별로 나눠 서비스로 만들었습니다.",
        },
        highlights: [
          { en: "**56** pre-registered, **51** joined", ko: "사전 신청 **56명**, 가입 **51명**" },
          { en: "**2** overseas companies posted jobs", ko: "해외 기업 **2곳** 공고 등록" },
          { en: "Simultaneous edits handled", ko: "동시 수정 처리" },
        ],
        stack: "Next.js · TypeScript · Supabase · PostgreSQL · Tailwind CSS · Vercel · GitHub Actions",
        features: [
          {
            label: { en: "Available now", ko: "현재 기능" },
            body: {
              en: "• Brands: post jobs in Korean and English, review and select applicants\n• Creators: find jobs, apply and check application status\n• Both: chat and notifications",
              ko: "• 브랜드: 한국어·영어 공고 등록, 지원자 검토와 선정\n• 크리에이터: 공고 찾기, 지원, 지원 현황 확인\n• 공통: 채팅, 알림",
            },
          },
          {
            label: { en: "Planned", ko: "개발 계획" },
            body: {
              en: "• Manage the whole flow from video upload to review and payment\n• AI assistant for writing job posts, and automatic translation\n• AI chatbot for companies (under consideration)",
              ko: "• 영상 업로드부터 검수, 정산까지 이어지는 흐름 관리\n• AI 공고 작성 도우미와 자동 번역\n• 회사용 AI 챗봇(검토 중)",
            },
          },
        ],
        cases: [
          {
            title: {
              en: "When several requests change the same data at once",
              ko: "여러 요청이 같은 데이터를 동시에 수정할 때",
            },
            problem: {
              en: "Several people at a brand can change the same applicant's status at once. Unverified brands can also have only 3 live job posts, but if two publish requests count the posts at the same moment, both could pass and make 4.",
              ko: "한 브랜드의 여러 담당자가 같은 지원자의 상태를 동시에 바꿀 수 있습니다. 또 미인증 브랜드는 공고를 3개까지만 게시할 수 있는데, 게시 요청 두 개가 같은 순간에 개수를 세면 둘 다 통과해 4개가 될 수 있습니다.",
            },
            solution: {
              en: "• Application status: lock the application row with SELECT … FOR UPDATE, check the current status, and allow only valid transitions. The status change, history and notification are saved in one transaction.\n• 3-post limit: lock the brand row before counting, so a later request sees the count after the earlier one finishes.\n• Duplicate applications: a unique index allows only one active application per job post.\n• Permissions: RLS and database functions separately check who can read and write which data.",
              ko: "• 지원 상태 변경: 지원 행을 SELECT … FOR UPDATE로 잠근 뒤 현재 상태를 확인하고, 허용된 순서일 때만 변경합니다. 상태 변경, 이력 저장, 알림 생성은 한 트랜잭션으로 묶었습니다.\n• 공고 3개 제한: 브랜드 행을 먼저 잠그고 개수를 세어, 나중에 들어온 요청은 앞 요청이 끝난 뒤의 개수를 보게 했습니다.\n• 중복 지원: 같은 공고에 진행 중인 지원이 하나만 있도록 고유 인덱스를 두었습니다.\n• 권한: 누가 어떤 데이터를 읽고 쓸 수 있는지는 RLS와 DB 함수에서 따로 확인합니다.",
            },
            result: {
              en: "I wrote database tests (pgTAP) that check that invalid status changes and an unverified brand's fourth post are refused, and connected them to CI.",
              ko: "허용되지 않은 상태 변경과 미인증 브랜드의 네 번째 공고 게시가 거절되는지 확인하는 DB 테스트(pgTAP)를 작성해 CI에 연결했습니다.",
            },
          },
          {
            title: {
              en: "Finding what is missing in AI-made output",
              ko: "AI로 만든 결과에서 누락 찾기",
            },
            problem: {
              en: "I made design documents, wireframes and code with Claude Code. Output that looks right can still differ from the plan or leave parts out.",
              ko: "설계 문서, 와이어프레임, 코드를 Claude Code와 함께 만들었습니다. 결과가 그럴듯해 보여도 기획과 다르거나 빠진 부분이 있을 수 있었습니다.",
            },
            solution: {
              en: "I used the screens myself to check that they matched the planning and policy documents. Attaching a PDF to a real job post, I found it did not appear on the detail page: the form showed only the file name, and upload and saving were missing. I connected everything from upload to saving and viewing.",
              ko: "화면을 직접 써 보며 기획서·정책 문서와 맞는지 확인했습니다. 실제로 공고에 PDF를 첨부해 보다가 상세 화면에 나타나지 않는 문제를 발견했습니다. 화면에 파일 이름만 표시되고 업로드와 저장이 빠져 있어서 생긴 문제였고, 업로드부터 저장, 열람까지 연결했습니다.",
            },
            result: {
              en: "CI now checks types, the build, missing Korean or English text and database permissions on every PR.",
              ko: "타입 검사, 빌드, 한국어·영어 문구 누락, DB 권한 테스트를 PR마다 CI가 확인하도록 했습니다.",
            },
          },
        ],
        details: [
          {
            label: { en: "Screens & API", ko: "화면 · API" },
            body: {
              en: "• Built the job post, application, chat, profile, applicant management and admin screens.\n• Built the data API with Supabase and Next.js Server Actions and Route Handlers, and documented its spec.",
              ko: "• 공고, 지원, 채팅, 프로필, 지원자 관리, 관리자 화면을 구현했습니다.\n• Supabase와 Next.js Server Actions·Route Handler로 데이터 API를 개발하고 명세를 문서로 남겼습니다.",
            },
          },
          {
            label: { en: "Structure", ko: "구조" },
            body: {
              en: "Applied the FSD structure, which splits code by feature, and recorded the reasons for technical decisions as ADRs.",
              ko: "기능별로 코드를 나누는 FSD 구조를 적용하고, 기술 결정의 이유를 ADR로 기록했습니다.",
            },
          },
        ],
      },
    },
  },
  {
    id: "vsgg",
    tagline: {
      en: "A League of Legends (LoL) fault-judging community service",
      ko: "리그 오브 레전드(LoL) 과실 판결 커뮤니티 서비스",
    },
    repo: "https://github.com/shuding0307/VSGG-FE",
    logo: { src: "/logos/vsgg.png", alt: "VSGG", width: 200, height: 200 },
    start: "2024-06",
    name: "VSGG",
    tone: "pink",
    live: "https://vsgg.co.kr/",
    background: {
      business: {
        en: "A community where League of Legends players upload game-play clips and other players vote on who was at fault. A live service I have worked on for over 2 years and still maintain.",
        ko: "롤 플레이어가 플레이 영상을 올리고, 누구 잘못인지 다른 플레이어들의 투표로 판정받는 커뮤니티. 2년 넘게 함께 운영하고 있는 라이브 서비스입니다.",
      },
      pain: {
        en: "On mobile it took 4.14 seconds for the home page's main content to appear, so the initial loading performance needed improving.",
        ko: "모바일에서 홈 화면의 주요 콘텐츠가 표시되기까지 4.14초가 걸려 초기 로딩 성능 개선이 필요했습니다.",
      },
    },
    outcome: {
      wins: [
        {
          en: "Took part in developing a live service for over 2 years and wrote 95 PRs",
          ko: "2년 이상 라이브 서비스 개발에 참여하며 95개 PR 작성",
        },
        {
          en: "Developed and shipped major features: the voting system, judgment period and record, claim judgments, and comment replies and mentions",
          ko: "투표 시스템, 판결 기간·전적, 주장 판결, 댓글 답글·멘션 등 주요 기능 개발 및 출시",
        },
        {
          en: "Mobile Lighthouse 82 → 97",
          ko: "모바일 Lighthouse 82점 → 97점 개선",
        },
        {
          en: "LCP 4.14s → 2.33s (about 44% lower), first-load JS 206 kB → 116 kB (about 44% lower)",
          ko: "LCP 4.14초 → 2.33초(약 44% 감소), 첫 로드 JS 206 kB → 116 kB(약 44% 감소)",
        },
      ],
      lesson: {
        en: "I experienced that improving user experience goes beyond adding features: it comes from measuring real inconveniences, analysing their causes and improving continuously. I also learned that analysing the causes of errors in other parts myself and passing on the evidence and the direction for the fix, so the problem is made concrete, matters for collaboration in development.",
        ko: "사용자 경험 개선은 단순히 기능을 추가하는 데 그치지 않고, 실제 불편을 측정하고 원인을 분석해 지속적으로 개선하는 과정에서 이루어진다는 점을 경험했습니다. 또한 다른 파트의 오류도 직접 원인을 분석하고 근거와 수정 방향을 전달하면서, 문제를 구체화해 협업하는 것이 개발 과정에서 중요함을 배웠습니다.",
      },
    },
    views: {
      ai: {
        when: {
          en: "Jun 2024 – Oct 2026 · Team of 6 · Frontend",
          ko: "2024.06 – 2026.10 · 6인 팀 · 프론트엔드",
        },
        summary: {
          en: "A League of Legends (LoL) fault-judging community service.\nFor over 2 years I built voting, judgment and comment features on a live service, wrote 95 PRs and reviewed code with teammates.",
          ko: "리그 오브 레전드(LoL) 과실 판결 커뮤니티 서비스입니다.\n2년 넘게 라이브 서비스의 투표·판결·댓글 기능을 개발하며 PR 95개를 올리고 팀원과 코드 리뷰를 했습니다.",
        },
        highlights: [
          { en: "**95** PRs", ko: "PR **95개**" },
          "Lighthouse **82 → 97**",
          "LCP **−44%**",
        ],
        stack: "Next.js · TypeScript · TanStack Query · Zustand · Tailwind CSS",
        background: {
          business: {
            en: "A community where League of Legends players upload game-play clips and other players vote on who was at fault.",
            ko: "롤 플레이어가 플레이 영상을 올리고, 누구 잘못인지 다른 플레이어들의 투표로 판정받는 커뮤니티입니다.",
          },
          pain: {
            en: "On mobile it took 4.14 seconds for the home page's main content to appear.",
            ko: "모바일에서 홈 화면의 주요 콘텐츠가 표시되기까지 4.14초가 걸렸습니다.",
          },
        },
        cases: [
          {
            title: { en: "Improving mobile page performance", ko: "모바일 페이지 성능 개선" },
            problem: {
              en: "The mobile page measured a Lighthouse score of 82, an LCP of 4.14 seconds and 206 kB of first-load JS, so the main content appeared late.",
              ko: "모바일 페이지를 측정한 결과 Lighthouse 82점, LCP 4.14초, 첫 로드 JS 206 kB로 주요 콘텐츠가 늦게 표시됐습니다.",
            },
            solution: {
              en: "I applied SSR with TanStack Query hydration, code splitting and dependency cleanup, merged them through PR review and measured again.",
              ko: "TanStack Query hydration 기반 SSR, 코드 스플리팅, 불필요한 의존성 정리를 적용하고, PR 리뷰를 거쳐 반영한 뒤 다시 측정했습니다.",
            },
            result: {
              en: "Lighthouse 82 → 97, LCP 4.14s → 2.33s, first-load JS 206 kB → 116 kB.",
              ko: "Lighthouse 82점 → 97점, LCP 4.14초 → 2.33초, 첫 로드 JS 206 kB → 116 kB로 개선했습니다.",
            },
          },
        ],
        details: [
          {
            label: { en: "Collaboration", ko: "협업" },
            body: {
              en: "• Reviewed feature changes and code with teammates through PRs\n• Traced errors with the network tab and console and passed on the direction for the fix",
              ko: "• PR 리뷰로 팀원과 기능 변경과 코드를 함께 검토\n• 네트워크 탭과 콘솔로 오류 원인을 분석해 수정 방향 전달",
            },
          },
        ],
      },
      frontend: {
        when: {
          en: "Jun 2024 – Present · Team project · Frontend Engineer",
          ko: "2024.06 – 현재 · 팀 프로젝트 · 프론트엔드",
        },
        summary: {
          en: "A League of Legends (LoL) fault-judging community service.\nImproved mobile performance through SSR with TanStack Query hydration, code splitting and dependency cleanup, and maintained the live product for 2+ years through reviewed PRs.",
          ko: "리그 오브 레전드(LoL) 과실 판결 커뮤니티 서비스.\nTanStack Query hydration을 활용한 SSR, 코드 스플리팅, 의존성 정리로 모바일 성능을 개선했고, 리뷰를 거친 PR로 2년 넘게 라이브 서비스를 운영했습니다.",
        },
        highlights: [
          "Lighthouse **82 → 97**",
          "LCP **−44%**",
          "First Load JS **−44%**",
          { en: "**2+ yrs** live", ko: "**2년+** 운영" },
        ],
        stack: "Next.js · TypeScript · TanStack Query · Zustand · Tailwind CSS",
        cases: [
          {
            title: { en: "Improving mobile page performance", ko: "모바일 페이지 성능 개선" },
            problem: {
              en: "Measuring the initial loading performance of the mobile page showed a Lighthouse score of 82, an LCP of 4.14 seconds and 206 kB of first-load JS, so showing the main content was delayed.",
              ko: "모바일 페이지의 초기 로딩 성능을 측정한 결과, Lighthouse 82점, LCP 4.14초, 첫 로드 JS 206 kB로 주요 콘텐츠 표시까지 지연이 발생했습니다.",
            },
            solution: {
              en: "To improve initial loading, I applied SSR based on TanStack Query hydration, code splitting and cleanup of unneeded dependencies. The improvements went in through PR review, and I re-measured the performance metrics.",
              ko: "초기 로딩 성능 개선을 위해 TanStack Query hydration 기반 SSR, 코드 스플리팅, 불필요한 의존성 정리를 적용했습니다. PR 리뷰를 거쳐 개선 사항을 반영하고 성능 지표를 재측정했습니다.",
            },
            result: {
              en: "Lighthouse 82 → 97, LCP 4.14s → 2.33s, and first-load JS 206 kB → 116 kB.",
              ko: "Lighthouse 82점 → 97점, LCP 4.14초 → 2.33초, 첫 로드 JS 206 kB → 116 kB로 개선했습니다.",
            },
          },
        ],
        details: [
          {
            label: { en: "Key features", ko: "주요 기능 개발" },
            body: {
              en: "• Voting system: the voting flow, result graphs and donut charts, a judgment-period setting and a judgment-record page\n• New feature expansion: developed the 2026 \"claim\" judgment, a new vote type\n• Community: comments, replies, deletion, mentions and automatic scroll to the comment\n• Common features: a custom fetcher, Naver login with refresh-token handling, and search\n• Responsive UI: mobile screens adapted to two design redesigns",
              ko: "• 투표 시스템: 투표 참여 흐름, 투표 결과 그래프·도넛 차트, 판결 기간 설정 및 판결 전적 페이지 구현\n• 신규 기능 확장: 2026년 신규 투표 유형인 '주장 판결' 개발\n• 커뮤니티 기능: 댓글, 답글, 삭제, 멘션 및 댓글 위치 자동 스크롤 구현\n• 공통 기능: 커스텀 Fetcher, 네이버 로그인 및 리프레시 토큰 처리, 검색 기능 구현\n• 반응형 UI: 두 차례 디자인 리뉴얼에 따른 모바일 화면 대응",
            },
          },
          {
            label: { en: "Collaboration & QA", ko: "협업 및 품질 관리" },
            body: {
              en: "• Code review and feature changes through PR review\n• Analysed the causes of errors with the network tab and console and passed on the direction for the fix",
              ko: "• PR 리뷰를 통한 기능 변경 및 코드 검토\n• 네트워크 탭과 콘솔을 활용한 오류 원인 분석 및 수정 방향 전달",
            },
          },
        ],
      },
      pm: {
        stack: "Next.js · TypeScript · TanStack Query · Zustand · Tailwind CSS",
        wide: true,
        when: {
          en: "Jun 2024 – Present · Team project · Frontend",
          ko: "2024.06 – 현재 · 팀 프로젝트 · 프론트엔드",
        },
        summary: {
          en: "A community service where League of Legends (LoL) play situations are judged for fault by vote.\nI worked on a live service for over 2 years, taking part in feature development and improvement. Without waiting for user requests, I measured the drop in mobile page performance myself and fixed it, and I collaborated on errors in other parts by analysing their causes with the network tab and console and passing on the direction for the fix.",
          ko: "리그 오브 레전드(LoL) 플레이 상황에 대한 과실 판결을 투표로 내리는 커뮤니티 서비스입니다.\n2년 이상 라이브 서비스를 운영하며 기능 개발과 개선에 참여했습니다. 사용자 요청에 의존하지 않고 모바일 페이지 성능 저하를 직접 측정해 개선했으며, 다른 파트의 오류도 네트워크 탭과 콘솔을 통해 원인을 분석하고 수정 방향을 전달하며 협업했습니다.",
        },
        highlights: [
          "Lighthouse **82 → 97**",
          { en: "Mobile LCP **−44%**", ko: "모바일 LCP **44%** 개선" },
          { en: "**2+ yrs** live", ko: "**2년+** 운영" },
        ],
        cases: [
          {
            title: { en: "Improving mobile page performance", ko: "모바일 페이지 성능 개선" },
            problem: {
              en: "Measuring the initial loading performance of the mobile page showed a Lighthouse score of 82, an LCP of 4.14 seconds and 206 kB of first-load JS, so showing the main content was delayed.",
              ko: "모바일 페이지의 초기 로딩 성능을 측정한 결과, Lighthouse 82점, LCP 4.14초, 첫 로드 JS 206 kB로 주요 콘텐츠 표시까지 지연이 발생했습니다.",
            },
            solution: {
              en: "To improve initial loading, I applied SSR based on TanStack Query hydration, code splitting and cleanup of unneeded dependencies. The improvements went in through PR review, and I re-measured the performance metrics.",
              ko: "초기 로딩 성능 개선을 위해 TanStack Query hydration 기반 SSR, 코드 스플리팅, 불필요한 의존성 정리를 적용했습니다. PR 리뷰를 거쳐 개선 사항을 반영하고 성능 지표를 재측정했습니다.",
            },
            result: {
              en: "Lighthouse 82 → 97, LCP 4.14s → 2.33s, and first-load JS 206 kB → 116 kB.",
              ko: "Lighthouse 82점 → 97점, LCP 4.14초 → 2.33초, 첫 로드 JS 206 kB → 116 kB로 개선했습니다.",
            },
          },
        ],
        details: [
          {
            label: { en: "Key features", ko: "주요 기능 개발" },
            body: {
              en: "• Voting system: the voting flow, result graphs and donut charts, a judgment-period setting and a judgment-record page\n• New feature expansion: developed the 2026 \"claim\" judgment, a new vote type\n• Community: comments, replies, deletion, mentions and automatic scroll to the comment\n• Common features: a custom fetcher, Naver login with refresh-token handling, and search\n• Responsive UI: mobile screens adapted to two design redesigns",
              ko: "• 투표 시스템: 투표 참여 흐름, 투표 결과 그래프·도넛 차트, 판결 기간 설정 및 판결 전적 페이지 구현\n• 신규 기능 확장: 2026년 신규 투표 유형인 '주장 판결' 개발\n• 커뮤니티 기능: 댓글, 답글, 삭제, 멘션 및 댓글 위치 자동 스크롤 구현\n• 공통 기능: 커스텀 Fetcher, 네이버 로그인 및 리프레시 토큰 처리, 검색 기능 구현\n• 반응형 UI: 두 차례 디자인 리뉴얼에 따른 모바일 화면 대응",
            },
          },
          {
            label: { en: "Collaboration & QA", ko: "협업 및 품질 관리" },
            body: {
              en: "• Code review and feature changes through PR review\n• Analysed the causes of errors with the network tab and console and passed on the direction for the fix",
              ko: "• PR 리뷰를 통한 기능 변경 및 코드 검토\n• 네트워크 탭과 콘솔을 활용한 오류 원인 분석 및 수정 방향 전달",
            },
          },
        ],
      },
    },
  },
  {
    id: "augu",
    tagline: {
      en: "AI personal branding for beginner creators",
      ko: "초보 크리에이터를 위한 AI 퍼스널 브랜딩",
    },
    repo: "https://github.com/shuding0307/Augu-public",
    logo: { src: "/logos/augu.svg", alt: "Augu", width: 84, height: 88 },
    start: "2026-09",
    name: "Augu",
    tone: "navy",
    live: "https://www.augu.site/",
    metrics: [
      { value: "85", label: { en: "Public-account analysis", ko: "공개 계정 분석 기능" }, sub: { en: "users in the 2 days after launch", ko: "출시 후 2일간 사용" } },
      { value: "394", label: { en: "All visitors", ko: "서비스 전체 유입" }, sub: { en: "visitors in the 4 weeks after the feature closed", ko: "분석 기능 종료 후 4주간 방문" } },
    ],
    glance: [
      { label: { en: "Problem", ko: "문제" }, body: { en: "Beginner creators struggle to set their branding direction.", ko: "초보 크리에이터가 자신의 브랜딩 방향을 설정하기 어렵다는 문제에서 출발." } },
      { label: { en: "After launch", ko: "출시 후" }, body: { en: "85 people used the public-account analysis in 2 days, then the feature was closed. Over the next 4 weeks the site had 394 visitors in total.", ko: "공개 계정 분석 기능을 2일간 85명이 사용한 뒤 기능을 닫았고, 이후 4주간 전체 방문자는 394명이었습니다." } },
      { label: { en: "Decision", ko: "결정" }, body: { en: "Public content alone has limits, so the product was redesigned around brand guides that reflect a person's own experience and style.", ko: "공개 콘텐츠 기반 분석의 한계를 확인하고, 개인의 경험과 성향을 반영하는 브랜드 가이드 중심으로 제품 방향 재설계." } },
    ],
    feedbackNote: {
      en: "I could not collect enough feedback, but one tester's specific comments showed the service's limits and where to improve.",
      ko: "충분한 피드백을 확보하지 못했지만, 한 테스터의 구체적인 의견을 통해 서비스의 한계와 개선 방향을 확인했습니다.",
    },
    feedback: [
      {
        group: { en: "1. Limits of personalised branding suggestions", ko: "1. 개인화된 브랜딩 제안의 한계" },
        items: [],
        points: [
          { en: "The bio rewrite suggested from the analysis did not reflect the account's character and appeal enough.", ko: "분석 결과에 기반한 소개글 수정 제안이 실제 계정의 개성과 매력을 충분히 반영하지 못함." },
          { en: "There was a gap between copy that fits the analysis and copy that fits real branding.", ko: "분석상 적합한 문구와 실제 브랜딩에 적합한 문구 사이에 차이가 있음을 확인." },
        ],
      },
      {
        group: { en: "2. Lack of an actionable content strategy", ko: "2. 실행 가능한 콘텐츠 전략 부족" },
        items: [],
        points: [
          { en: "The growth strategy stayed at general advice, with too little guidance on what content to make and how.", ko: "성장 전략이 일반적인 조언에 그쳐, 구체적으로 어떤 콘텐츠를 어떻게 제작해야 하는지에 대한 가이드가 부족함." },
          { en: "Concrete action suggestions were needed to turn the analysis into real content.", ko: "분석 결과를 실제 콘텐츠 제작으로 연결할 수 있는 구체적인 액션 제안이 필요함." },
        ],
      },
      {
        group: { en: "3. Validating the service's difference", ko: "3. 서비스 차별점 검증" },
        items: [],
        points: [
          { en: "For users who had analysed their account with existing AI tools such as ChatGPT, the level of personalization felt lacking by comparison.", ko: "ChatGPT 등 기존 AI 도구를 활용한 계정 분석 경험이 있는 사용자에게는 기존 분석 대비 개인화 수준이 부족하게 느껴짐." },
          { en: "On the other hand, feedback on the video content itself, which was hard to get from existing AI analysis, was confirmed as a potential point of difference.", ko: "반면, 기존 AI 분석에서 얻기 어려웠던 영상 내용 자체에 대한 피드백은 잠재적인 차별점으로 확인." },
        ],
      },
    ],
    feedbackInsight: {
      en: "Higher analysis accuracy alone was not enough. Users needed personalised suggestions they could use in real branding and an execution guide that leads into making content, and analysing the video itself showed the potential to differentiate the service.",
      ko: "분석 정확도만 높이는 것으로는 충분하지 않았습니다. 실제 브랜딩에 활용할 수 있는 개인화된 제안과 콘텐츠 제작으로 이어지는 실행 가이드가 필요했고, 영상 자체를 분석하는 기능이 서비스 차별화의 가능성을 보여주었습니다.",
    },
    background: {
      business: {
        en: "More and more people are starting out as creators, but many struggle to grow their accounts. The available tools fall short: Instagram Insights gives numbers without interpretation, management SaaS is priced for agencies, general AI chatbots aren't grounded in your own data, and consulting is expensive and stops after you post.",
        ko: "크리에이터에 도전하는 사람은 많아졌지만 막상 시작하면 계정을 키우는 데 어려움을 겪습니다. 도움을 받을 도구도 마땅치 않습니다. 인스타그램 인사이트는 해석 없이 지표만 보여주고 SNS 관리 SaaS는 에이전시용 가격입니다. 범용 AI 챗봇은 내 계정 데이터에 근거하지 않습니다. 컨설팅은 비싼 데다 게시 후까지 따라와 주지 않습니다.",
      },
      pain: {
        en: "Beginner creators struggle to define their strengths and differences and turn them into a content strategy. By watching the high view counts of growth-tip content on other accounts, and the demand for related content, I found the problem of beginner creators setting a branding direction and building a content strategy.",
        ko: "초보 크리에이터는 자신의 강점과 차별점을 정의하고 이를 콘텐츠 전략으로 구체화하는 데 어려움을 겪습니다. 다른 계정의 성장 팁 콘텐츠에서 높은 조회수와 관련 콘텐츠에 대한 수요를 관찰하며, 초보 크리에이터의 브랜딩 방향 설정 및 콘텐츠 전략 수립 문제를 발견했습니다.",
      },
    },
    outcome: {
      wins: [
        {
          en: "MVP launch and early use: launched the public-account analysis feature as a solo planner and developer; 85 people used it in 2 days, and 394 visitors in total, including the landing page, came over the 4 weeks after the feature closed",
          ko: "MVP 출시 및 초기 사용: 1인 기획·개발로 공개 계정 분석 기능 출시, 2일간 85명 사용 및 기능 종료 이후 4주간 랜딩페이지 등 전체 방문자 394명 확보",
        },
        {
          en: "Business plan evaluation: Excellence Award for the business plan presentation at the 2026 Kangwon National University AI·SW Startup Challenge Camp",
          ko: "사업계획 평가: 2026 강원대학교 AI·SW 창업 도전 캠프 사업계획서 발표 우수상 수상",
        },
        {
          en: "Execution around a technical constraint: given Instagram's data access limits, switched the MVP direction from analysis of tester-registered accounts to analysis of public posts",
          ko: "기술적 제약에 대응한 실행: Instagram 데이터 접근 제약을 고려해 테스터 등록 계정 기반 분석에서 공개 게시물 기반 분석으로 MVP 방향 전환",
        },
      ],
      lesson: {
        en: "In my earlier project I came up with and built features first without defining how the service differed. To make up for that, on Augu I explored the user problem first, compared four existing tools to set the direction for differentiation, and then carried it from forming a hypothesis through to launching the MVP.\n\nAfter the real launch, I found a gap between the value I had expected and the value users felt. I learned that, as much as shipping the product, it matters to validate the hypothesis through real user reactions and adjust the product direction by the result.\n\nI take the startup camp award not as proof that the market is validated, but as recognition that the business plan and product direction were convincing.",
        ko: "이전 프로젝트에서는 기능을 먼저 구상하고 구현하는 과정에서 서비스의 차별점을 충분히 정의하지 못했습니다. 이를 보완하기 위해 Augu에서는 사용자 문제 탐색을 먼저 하고, 기존 도구 4종을 비교해 서비스의 차별화 방향을 설정한 뒤 가설 수립부터 MVP 출시까지 실행했습니다.\n\n실제 출시 이후에는 예상했던 가치와 사용자가 느끼는 가치 사이에 차이가 있음을 확인했습니다. 제품을 출시하는 것만큼 실제 사용자 반응을 통해 가설을 검증하고, 그 결과에 따라 제품 방향을 조정하는 과정이 중요하다는 점을 배웠습니다.\n\n창업캠프 우수상 역시 시장성이 검증되었다는 의미보다는 사업계획과 제품 방향의 설득력을 인정받은 결과로 받아들이고 있습니다.",
      },
      miss: {
        what: {
          en: "I lowered the barrier by analysing public posts without connecting an Instagram account, but the data I could obtain was limited, which put a ceiling on how personalised the analysis could be to each user's experience and character.\n\nBased on user feedback I redesigned the product around personalised brand guides, but I could not validate the changed version with enough users. I have put further development on hold.",
          ko: "Instagram 계정 연결 없이 공개 게시물만으로 분석할 수 있도록 진입 장벽을 낮췄지만, 확보할 수 있는 데이터가 제한되면서 사용자별 경험과 성향을 반영한 개인화 수준을 높이는 데 한계가 있었습니다.\n\n사용자 피드백을 바탕으로 개인화된 브랜드 가이드 중심으로 제품을 재설계했지만, 변경된 버전에서는 충분한 사용자 검증을 하지 못했습니다. 현재는 추가 개발을 보류한 상태입니다.",
        },
        next: {
          en: "If I did it again, I would design the service from the start in a light trial stage and a deep analysis stage.\n1. Light trial stage: provide analysis based on public posts so users experience the service's value without connecting an account, and check early interest and the chance of conversion through whether they view the result and ask for more analysis.\n2. Deep analysis stage: prompt users to add more information when they feel the need, and provide a brand guide and concrete content execution strategy that reflect their experience, character and goals.\n\nI would measure the conversion rate between stages, the rate of additional information entered and satisfaction with the analysis result, to validate the balance between the entry barrier and the level of personalization.",
          ko: "처음부터 서비스를 가벼운 체험 단계와 심화 분석 단계로 나누어 설계하겠습니다.\n1. 가벼운 체험 단계: 공개 게시물 기반 분석을 제공해 사용자가 별도의 계정 연결 없이 서비스의 가치를 경험하도록 하고, 분석 결과 확인 및 추가 분석 요청 여부를 통해 초기 관심과 전환 가능성을 확인합니다.\n2. 심화 분석 단계: 사용자가 필요성을 느낀 시점에 추가 정보를 입력하도록 유도해 개인의 경험, 성향, 목표를 반영한 브랜드 가이드와 구체적인 콘텐츠 실행 전략을 제공합니다.\n\n단계별 전환율과 추가 정보 입력률, 분석 결과 만족도 등을 측정해 진입 장벽과 개인화 수준 사이의 균형을 검증하겠습니다.",
        },
      },
    },
    views: {
      ai: {
        when: {
          en: "Sep 2026 – Present (on hold) · Solo planning and development",
          ko: "2026.09 – 현재 (보류 중) · 1인 기획·개발",
        },
        summary: {
          en: "An AI service that analyses public Instagram posts and tells beginner creators what to fix first.\nCode checks the AI's output against the source data, and the prompts went through 9 rounds of improvement.",
          ko: "인스타그램 공개 게시물을 AI로 분석해 초보 크리에이터에게 무엇부터 고칠지 알려 주는 서비스입니다.\nAI가 만든 결과를 코드로 원본 데이터와 대조하고, 프롬프트를 9차례 개선했습니다.",
        },
        highlights: [
          { en: "AI output checked against the source", ko: "AI 결과 원본 대조" },
          { en: "Prompts improved **9 times**", ko: "프롬프트 **9차례** 개선" },
          { en: "**85** users in 2 days", ko: "2일간 **85명** 사용" },
        ],
        stack: "Next.js · TypeScript · GPT & Gemini APIs · Supabase · Vercel",
        cases: [
          {
            title: {
              en: "Checking AI output against the source",
              ko: "AI가 만든 결과를 원본과 대조",
            },
            problem: {
              en: "The AI could cite posts that do not exist as evidence, or put numbers it had not calculated into its sentences.",
              ko: "AI가 실제로 없는 게시물을 근거로 들거나, 직접 계산하지 않은 숫자를 문장에 넣을 수 있었습니다.",
            },
            solution: {
              en: "• Split roles: code calculates numbers such as posting frequency and topic share, and the AI handles only qualitative judgment.\n• Format check: the AI answers in a set JSON format, which Zod checks again.\n• Source check: code confirms each cited post is in the input data. Missing evidence is removed, and with none left the result becomes \"judgment withheld\".\n• Retry: for script writing and Reels Q&A, the AI is told which rules it broke and generates again.",
              ko: "• 역할 분리: 게시 빈도와 주제 비중 같은 숫자는 코드가 계산하고, AI는 정성 판단만 맡습니다.\n• 형식 검증: AI 응답을 정해진 JSON 형식으로 받고 Zod로 다시 검사합니다.\n• 원본 대조: AI가 근거로 든 게시물이 입력 데이터에 있는지 확인합니다. 없는 근거는 지우고, 하나도 남지 않으면 '판단 보류'로 바꿉니다.\n• 재요청: 대본 생성과 릴스 질문 답변에서는 어긴 규칙을 알려 주고 다시 생성하게 합니다.",
            },
            result: {
              en: "I wrote the checking rules as unit tests, so a prompt change that breaks a rule shows up. The prompts were improved 9 times along the way.",
              ko: "검증 규칙을 단위 테스트로 작성해, 프롬프트를 바꿨을 때 규칙이 깨지면 드러나게 했습니다. 이 과정에서 프롬프트를 9차례 개선했습니다.",
            },
          },
          {
            title: { en: '"Not personal enough"', ko: '"개인화가 부족하다"' },
            problem: {
              en: "One tester said the analysis was too abstract and could apply to anyone.",
              ko: "한 테스터로부터 분석 결과가 추상적이고 누구에게나 적용할 수 있는 수준이라는 의견을 받았습니다.",
            },
            solution: {
              en: "I judged that public data alone limits personalisation, and redesigned the service to first create a brand guide from the user's experience and character, then check the account against it.",
              ko: "공개 데이터만으로는 개인화에 한계가 있다고 판단해, 사용자의 경험과 성향을 담은 브랜드 가이드를 먼저 만들고 그 기준으로 계정을 점검하는 방식으로 재설계했습니다.",
            },
            result: {
              en: "The redesigned version has not yet been validated with enough users and is currently on hold.",
              ko: "재설계 버전은 아직 충분한 사용자 검증을 하지 못해 현재 보류 중입니다.",
            },
          },
        ],
        details: [],
      },
      frontend: {
        when: {
          en: "Sep 2026 – Present · Solo project",
          ko: "2026.09 – 현재 · 개인 프로젝트",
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
        stack: "Next.js · TypeScript · GPT & Gemini APIs · Apify · Vercel",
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
              en: "85 people used the analysis in 2 days, the landing page drew 394 visitors over the next 4 weeks, and the business plan won an Excellence Award at the KNU AI·SW Startup Challenge Camp.",
              ko: "분석 기능 2일간 85명 사용, 이후 4주간 방문자 394명, 강원대 AI·SW 창업 도전 캠프 사업계획서 우수상.",
            },
          },
        ],
        details: [],
      },
      pm: {
        stack: "Next.js · TypeScript · GPT & Gemini APIs · Apify · Vercel",
        deck: {
          title: {
            en: "Business plan pitch · KNU AI·SW Startup Challenge Camp 2026",
            ko: "사업계획서 발표 · 2026 강원대 AI·SW 창업 도전 캠프",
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
          en: "Sep 2026 – Present (on hold) · Solo project",
          ko: "2026.09 – 현재 (보류 중) · 개인 프로젝트",
        },
        summary: {
          en: "An AI service that helps beginner creators set their branding direction.\nGiven Instagram's data access limits, only tester-registered accounts could be analysed at first, so I switched to an MVP that analyses public posts from just an ID. In the 2 days after launch, 85 people used the analysis feature, and in the 4 weeks after the feature was closed, the landing page drew 394 visitors.\nUser feedback then showed a lack of personalization, so I redesigned the product direction around the original plan: generating a brand guide and checking an account against it. The redesigned version is currently on hold.",
          ko: "초보 크리에이터가 자신의 브랜딩 방향을 설정할 수 있도록 돕는 AI 서비스입니다.\nInstagram 데이터 접근 제약으로 테스터 등록 계정만 분석할 수 있었던 초기 방식에서, 아이디 입력만으로 공개 게시물을 분석하는 MVP로 방향을 전환했습니다. 출시 후 2일간 85명이 분석 기능을 사용했으며, 기능 종료 이후 4주간 랜딩페이지 방문자 394명을 확보했습니다.\n이후 사용자 피드백에서 개인화 부족을 확인하고, 초기 기획이었던 브랜드 가이드 생성 및 가이드 기반 계정 점검으로 제품 방향을 재설계했습니다. 재설계 버전은 현재 보류 중입니다.",
        },
        highlights: [
          {
            en: "**394** visitors in 4 wks",
            ko: "4주 방문자 **394**명",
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
              en: "Instagram data that can't be reached without a business registration",
              ko: "사업자 등록 없이 접근할 수 없는 Instagram 데이터",
            },
            problem: {
              en: "Without a business registration, only accounts registered as testers could pull data through the Instagram data API. I judged that the existing approach, which needs test-account registration, put too high a barrier in front of new users.",
              ko: "사업자 등록이 없는 상태에서는 Instagram 데이터 API를 통해 테스터로 등록된 계정만 데이터를 가져올 수 있었습니다. 테스트 계정 등록이 필요한 기존 방식은 신규 사용자의 진입 장벽이 높다고 판단했습니다.",
            },
            solution: {
              en: "So that it works whether or not a user is registered as a tester, I switched the MVP direction to one where entering just a public Instagram account ID collects its public posts and analyses them.",
              ko: "테스터 등록 여부와 관계없이 사용할 수 있도록, Instagram 공개 계정 아이디만 입력하면 공개 게시물을 수집하고 이를 기반으로 분석하는 방식으로 MVP 방향을 전환했습니다.",
            },
            result: {
              en: "85 people used the public-account analysis in the 2 days after launch. Even after the feature was closed, 394 visitors in total, including the landing page, came over the next 4 weeks.",
              ko: "공개 계정 분석 기능 출시 후 2일간 85명이 사용했습니다. 기능 운영 종료 이후에도 4주간 랜딩페이지 등 전체 방문자 394명을 확보했습니다.",
            },
          },
          {
            title: { en: '"Not personal enough"', ko: '"개인화가 부족하다"' },
            problem: {
              en: "I did not collect much user feedback, but one tester said the analysis was too abstract and could apply to anyone, and that the suggested bio did not show the person's appeal.",
              ko: "수집한 사용자 피드백은 많지 않았지만, 한 테스터로부터 분석 결과가 지나치게 추상적이고 누구에게나 적용할 수 있는 수준이라는 피드백을 받았습니다. 추천된 소개글 역시 개인의 매력이 드러나지 않는다는 지적이 있었습니다.",
            },
            solution: {
              en: "I judged that public data alone limits branding suggestions that reflect a person's experience and character. So I redesigned the product direction around the original plan: generating a brand guide, and a service that checks an account's operation against that guide.",
              ko: "공개 데이터만으로는 개인의 경험과 성향을 반영한 브랜딩 제안에 한계가 있다고 판단했습니다. 이에 초기 기획이었던 브랜드 가이드 생성 기능과, 해당 가이드를 기준으로 계정 운영 상태를 점검하는 서비스로 제품 방향을 재설계했습니다.",
            },
            result: {
              en: "I redesigned the product structure and direction around brand guides, but the redesigned version has not yet been validated with enough users and is currently on hold.",
              ko: "브랜드 가이드 중심으로 제품 구조와 방향을 재설계했으나, 재설계 버전은 아직 충분한 사용자 검증을 하지 못해 현재 보류 중입니다.",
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
              en: "The user flow is a repeating loop: account diagnosis → brand discovery → content planning → posting → performance analysis → strategy improvement.",
              ko: "사용자 흐름은 계정 진단 → 브랜드 발견 → 콘텐츠 기획 → 게시 → 성과 분석 → 전략 개선 반복 루프",
            },
          },
        ],
      },
    },
  },
  {
    id: "planu",
    tagline: {
      en: "Group plan and schedule coordination",
      ko: "단체 약속과 모임 일정 조율 서비스",
    },
    repo: "https://github.com/Plan-You/PlanU-FE",
    logo: { src: "/logos/planu.png", alt: "PlanU", width: 192, height: 240 },
    start: "2024-09",
    name: "PlanU",
    tone: "pink",
    background: {
      business: {
        en: "There are many situations, such as meeting friends, study groups and team projects, where several people's schedules have to be coordinated again and again. Existing scheduling services focus on weekly views, so there was a need to extend to monthly group scheduling.",
        ko: "친구 약속, 스터디, 팀 프로젝트 등 여러 구성원의 일정을 반복적으로 조율해야 하는 상황이 많습니다. 기존 일정 조율 서비스는 주간 단위의 일정 확인에 집중되어 있어 월 단위 모임 일정 관리로 확장할 필요가 있었습니다.",
      },
      pain: {
        en: "In a group chat, the schedules people share get buried in messages, and it is hard to compare at a glance which days this month work for everyone.",
        ko: "단체 채팅방에서는 각자 공유한 일정이 메시지에 묻히고, 이번 달 중 모두가 가능한 날짜를 한눈에 비교하기 어렵습니다.",
      },
    },
    outcome: {
      wins: [
        {
          en: "Managed a 6-person team project over 10 months and launched and deployed the service",
          ko: "6인 팀 프로젝트를 10개월간 관리해 서비스 출시 및 배포",
        },
        {
          en: "Defined 13 QA scenarios and led the third QA round",
          ko: "13개 QA 시나리오 정의 및 3차 QA 주도",
        },
        {
          en: "Built real-time chat with read receipts, unread counts and image sending",
          ko: "읽음 처리, 안 읽은 사람 수 표시, 이미지 전송을 지원하는 실시간 채팅 구현",
        },
        {
          en: "Deployed with a separate React frontend and Java backend",
          ko: "React 프론트엔드와 Java 백엔드를 분리한 구조로 배포",
        },
      ],
      lesson: {
        en: "In the planning process I experienced that it is hard not just to define features but to settle clear policies and exception-handling standards for each user situation. The standards for how features behave, the data structure and the frontend and backend implementation are all linked, so when the early policy definition was thin, repeated discussion and rework followed in development. From this I learned how important it is to make policies and requirements concrete before building features and to write them down so the team can build to the same standard.",
        ko: "서비스 기획 과정에서 기능을 정의하는 것뿐 아니라, 사용자 상황별 정책과 예외 처리 기준을 명확히 정하는 것이 어렵다는 점을 경험했습니다. 기능 간 동작 기준과 데이터 구조, 프론트엔드·백엔드 구현 방식이 서로 연결되어 있어 초기 정책 정의가 미흡하면 개발 과정에서 반복적인 논의와 수정이 발생했습니다. 이 경험으로 기능 구현에 앞서 정책과 요구사항을 구체화하고, 팀이 동일한 기준으로 개발할 수 있도록 정리하는 과정의 중요성을 배웠습니다.",
      },
    },
    views: {
      ai: {
        when: {
          en: "Nov 2024 – Jun 2025 · Lead of a team of 6 · Planning & frontend",
          ko: "2024.11 – 2025.06 · 6인 팀 리드 · 기획·프론트엔드",
        },
        summary: {
          en: "A service for coordinating group schedules by month.\nI led the team and planning, and built real-time group chat on the frontend.",
          ko: "월 단위로 그룹 일정을 조율하는 서비스입니다.\n팀장으로 기획을 이끌고, 프론트엔드에서 실시간 그룹 채팅을 구현했습니다.",
        },
        highlights: [
          { en: "Real-time group chat", ko: "실시간 그룹 채팅" },
          { en: "PR review and shared rules", ko: "PR 리뷰·공동 규칙" },
          { en: "**3** QA rounds", ko: "QA **3차례**" },
        ],
        stack: "React · TypeScript · TanStack Query · Zustand · STOMP",
        cases: [
          {
            title: { en: "Real-time chat for group plans", ko: "그룹 약속을 위한 실시간 채팅" },
            problem: {
              en: "Schedules shared in a group chat get buried in messages, so it is hard to compare everyone's availability.",
              ko: "단체 채팅방에서는 각자 공유한 일정이 메시지에 묻혀 여러 사람의 일정을 비교하기 어려웠습니다.",
            },
            solution: {
              en: "I built group chat over STOMP with read receipts, live unread counts and image sending, and changed the socket to connect only when a user enters a chat room.",
              ko: "STOMP로 읽음 처리, 실시간 안 읽은 사람 수, 이미지 전송을 갖춘 그룹 채팅을 만들고, 채팅방에 들어갈 때만 소켓을 연결하도록 구조를 바꿨습니다.",
            },
            result: {
              en: "We finished and deployed the service, including real-time chat.",
              ko: "실시간 채팅까지 구현해 서비스를 배포했습니다.",
            },
          },
        ],
        details: [
          {
            label: { en: "Collaboration & QA", ko: "협업 · QA" },
            body: {
              en: "• Set issue branches, a PR template and code rules together with the frontend teammates, and merged after PR review\n• Ran 3 QA rounds over 13 scenarios, split issues by owner and checked whether they were resolved",
              ko: "• 이슈별 브랜치, PR 템플릿, 코드 규칙을 프론트엔드 팀원들과 함께 정하고 PR 리뷰 후 병합\n• 13개 시나리오로 3차례 QA를 하며 이슈를 담당자별로 나누고 해결 여부 점검",
            },
          },
        ],
      },
      frontend: {
        when: {
          en: "Nov 2024 – Jun 2025 · Team project · Team Lead & Frontend",
          ko: "2024.11 – 2025.06 · 팀 프로젝트 · 팀장 · 프론트엔드",
        },
        summary: {
          en: "A schedule-sharing service that makes it easy to coordinate group plans and meeting schedules.\nIt has a monthly shared calendar, group chat and live location on the day. I led planning and built the frontend with React, TypeScript, TanStack Query and Zustand, including real-time chat over STOMP and multi-step schedule forms.",
          ko: "단체 약속과 모임 일정을 쉽게 조율할 수 있는 일정 공유 서비스.\n월 단위 공유 캘린더, 모임 채팅, 약속 당일 위치 공유를 갖췄습니다. 기획을 리드하고 React, TypeScript, TanStack Query, Zustand로 프론트엔드를 개발했으며, STOMP 실시간 채팅과 여러 단계의 일정 폼을 구현했습니다.",
        },
        highlights: [
          { en: "Monthly shared calendar", ko: "월 단위 공유 캘린더" },
          { en: "Read receipts", ko: "읽음 처리" },
          { en: "Unread counts", ko: "안 읽은 사람 수" },
          { en: "Image sharing", ko: "이미지 전송" },
        ],
        stack:
          "React · TypeScript · TanStack Query · Zustand · STOMP · SCSS Modules",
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
              ko: "STOMP·SockJS로 날짜별 메시지 묶음, 읽음 처리, 실시간 안 읽은 사람 수, 이미지 전송을 갖춘 그룹 채팅을 만들고, Zustand로 여러 단계의 일정 폼을 구현했습니다. 서버 데이터는 TanStack Query로 관리하고, 컴포넌트는 SCSS Module로 스타일링했습니다.",
            },
            result: {
              en: "Built and deployed with a separate React frontend and Java backend, shipping real-time group chat while leading planning as team lead.",
              ko: "React 프론트엔드와 Java 백엔드를 분리한 구조로 개발해 배포까지 했고, 팀장으로 기획을 이끌면서 실시간 그룹 채팅을 완성했습니다.",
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
              en: "Built the frontend with React and TypeScript: server data and API integration with TanStack Query, global state with Zustand, components styled with SCSS Modules, and collaboration through GitHub. As team lead I also defined the features from the user's side and designed the user flow and wireframes.",
              ko: "React와 TypeScript로 프론트엔드를 개발했습니다. TanStack Query로 서버 데이터와 API 연동을, Zustand로 전역 상태를 관리하고, SCSS Module로 컴포넌트를 스타일링했으며, GitHub로 협업했습니다. 팀장으로서 사용자 관점의 기능 정의와 사용자 흐름·와이어프레임 설계도 맡았습니다.",
            },
          },
          {
            label: { en: "Architecture", ko: "구조" },
            body: {
              en: "Separate frontend (React, TypeScript, TanStack Query, Zustand) and Java backend, built and deployed. Agreeing on API specs and data structures with the backend was as much of the work as the features.",
              ko: "프론트엔드(React, TypeScript, TanStack Query, Zustand)와 Java 백엔드를 분리한 구조로 개발해 배포했습니다. 기능이 맞물리는 만큼 백엔드와 API 명세·데이터 구조를 맞추는 일이 기능 구현만큼 중요했습니다.",
            },
          },
        ],
      },
      pm: {
        stack:
          "React · TypeScript · TanStack Query · Zustand · STOMP · SCSS Modules",
        when: {
          en: "Sep 2024 – Jun 2025 · Team project · Planning, frontend",
          ko: "2024.09 – 2025.06 · 팀 프로젝트 · 기획 · 프론트엔드",
        },
        summary: {
          en: "A schedule-sharing service that makes it easy to coordinate group plans and meeting schedules.\nSchedule information scattered across a group chat makes it hard to compare schedules and settle plans. Focusing on the scheduling problem that keeps recurring in team projects and regular meetings, I extended the scope from weekly to monthly and designed a flow that runs from creating a group to meeting up on the day.",
          ko: "단체 약속과 모임 일정을 쉽게 조율할 수 있는 일정 공유 서비스입니다.\n단체 채팅방에 흩어진 일정 정보는 구성원 간 일정 비교와 약속 조율을 어렵게 합니다. 팀 프로젝트와 정기 모임에서도 반복되는 일정 조율 문제에 주목해, 기존 주간 단위 서비스에서 월 단위로 범위를 확장하고 모임 생성부터 약속 당일 만남까지 이어지는 흐름을 설계했습니다.",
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
              en: "In September 2024 I planned the project myself and formed a team of 6 to start a side project, but in a voluntary project environment with no enforcement, progress gradually slowed.",
              ko: "2024년 9월, 직접 기획하고 6명 팀을 구성해 사이드 프로젝트를 시작했지만, 강제력 없는 자율적인 프로젝트 환경에서 진행 속도가 점차 느려졌습니다.",
            },
            solution: {
              en: "In weekly meetings I checked progress and the next tasks, and, considering the team's proficiency in real-time communication technology and the difficulty of each feature, reordered priorities so that the relatively easier core features were built first.\n\nI defined 13 QA scenarios, from sign-up through group schedules, live location sharing and chat, and led the third QA round. I assigned the issues found to frontend and backend owners and checked at the next meeting whether they were resolved. Issues outside someone's scope went to the backend developer, and ones that were hard to fix right away because of structural constraints were put on hold to manage the launch scope.",
              ko: "매주 회의를 통해 진행 상황과 다음 작업을 점검하고, 팀원의 실시간 통신 기술 숙련도와 기능별 구현 난이도를 고려해 상대적으로 구현이 쉬운 핵심 기능부터 개발하도록 우선순위를 조정했습니다.\n\n회원가입부터 그룹 일정, 실시간 위치 공유, 채팅까지 13개 QA 시나리오를 정의하고 3차 QA를 주도했습니다. 발견된 이슈를 프론트엔드·백엔드 담당자별로 분배하고, 다음 회의에서 해결 여부를 점검했습니다. 담당 범위를 벗어난 이슈는 백엔드 담당자에게 전달하고, 구조적 제약으로 즉시 수정하기 어려운 사항은 보류해 출시 범위를 관리했습니다.",
            },
            result: {
              en: "I managed the project over 10 months and built and deployed the last core feature, real-time chat. The third QA round checked the main features for errors, and UI errors were fixed.",
              ko: "10개월간 프로젝트 진행을 관리해 마지막 핵심 기능인 실시간 채팅까지 구현 및 배포했습니다. 3차 QA를 통해 주요 기능의 오류를 점검하고 UI 오류를 개선했습니다.",
            },
          },
          {
            title: {
              en: "Coordinating technical decisions",
              ko: "기술적 의사결정 조율",
            },
            problem: {
              en: "During development, considerations of security, performance and usability collided, on login-state management, how to connect chat, screen width and more, so the team needed to make decisions.",
              ko: "로그인 상태 관리, 채팅 연결 방식, 화면 너비 등 개발 과정에서 보안·성능·사용성 측면의 고려사항이 충돌해 팀 내 결정이 필요한 상황이 발생했습니다.",
            },
            solution: {
              en: "I wrote up each issue as its current implementation, the proposed change and the reason for it, shared it with the team and reached agreement. For login state, I planned in stages: first a local-storage token approach, then a move to HttpOnly cookies. I adjusted the chat socket to connect when entering a chat room, and widened the screen from a fixed 390px to a 390–430px range.",
              ko: "각 이슈를 현재 구현 상태, 제안하는 변경 사항, 변경 이유로 정리해 팀에 공유하고 합의를 도출했습니다. 로그인 상태 관리는 우선 로컬스토리지 기반 토큰 방식으로 구현하고 이후 HttpOnly 쿠키로 전환하는 단계적 계획을 세웠습니다. 채팅 소켓은 채팅방 진입 시 연결하도록 조정하고, 화면 너비는 390px 고정에서 390~430px 범위로 확장했습니다.",
            },
            result: {
              en: "By documenting the technical issues and the reasons for each change, I settled team decisions quickly and cut the development delays caused by repeated discussion.",
              ko: "기술적 쟁점과 변경 근거를 문서화해 팀 내 의사결정을 빠르게 정리하고, 반복적인 논의로 인한 개발 지연을 줄였습니다.",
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
              en: "Defined the features from the user\'s side, designed the user flow, wireframes and flowchart, wrote the requirements, and split the work across the team. Built the frontend with React and TypeScript: server data and API integration with TanStack Query, global state with Zustand, components styled with SCSS Modules, and collaboration through GitHub.",
              ko: "사용자 관점에서 기능을 정의하고, 사용자 흐름·와이어프레임·플로우차트와 요구사항을 만들고, 팀에 업무를 나눴습니다. 개발에서는 React와 TypeScript로 프론트엔드를 만들고, TanStack Query로 서버 데이터와 API 연동을, Zustand로 전역 상태를 관리했으며, SCSS Module로 컴포넌트를 스타일링하고 GitHub로 협업했습니다.",
            },
          },
        ],
      },
    },
  },
  {
    id: "fatepet",
    tagline: {
      en: "Location-based pet funeral service platform",
      ko: "반려동물 장례 업체 위치 기반 플랫폼",
    },
    repo: "https://github.com/shuding0307/fatepet-fe",
    logo: { src: "/logos/fatepet.svg", alt: "FatePet", width: 162, height: 61 },
    start: "2025-04",
    name: "FatePet",
    tone: "pink",
    background: {
      business: {
        en: "A project from a Kangwon National University startup club: a platform where pet funeral businesses register their own services and prices, and owners search for businesses by location.",
        ko: "강원대학교 창업동아리에서 진행한 프로젝트로, 반려동물 장례 업체가 서비스와 가격을 직접 등록하고 보호자가 위치 기반으로 업체를 검색할 수 있는 플랫폼입니다.",
      },
      pain: {
        en: "• Owners: it is hard to see and compare nearby funeral businesses' locations, services and prices in one place.\n• Businesses: they have to register and manage their own services and prices, and entering or editing up to 100 services and 10 photos is a hassle.",
        ko: "• 보호자: 주변 장례 업체의 위치와 서비스, 가격 정보를 한곳에서 확인하고 비교하기 어렵습니다.\n• 업체: 서비스와 가격 정보를 직접 등록하고 관리해야 하며, 최대 100개의 서비스와 10장의 사진을 입력하거나 수정하는 과정에서 번거로움이 발생합니다.",
      },
    },
    outcome: {
      wins: [
        {
          en: "Built the features for registering and editing business information, services and images",
          ko: "업체 정보·서비스·이미지 등록 및 수정 기능 구현",
        },
        {
          en: "Excellence Award at the 2025 Kangwon National University Startup Academy Idea Competition (3 of 130 participants selected)",
          ko: "2025 강원대학교 창업아카데미 아이디어 경진대회 우수상 수상 (참가자 130명 중 3개 팀 선정)",
        },
      ],
    },
    views: {
      frontend: {
        when: {
          en: "Apr 2025 – Jun 2025 · Team project · Frontend",
          ko: "2025.04 – 2025.06 · 팀 프로젝트 · 프론트엔드",
        },
        summary: {
          en: "A platform for finding pet funeral businesses by location, where businesses register and manage their own services and prices.\nI owned the business registration and edit features. I built the registration form that manages many services and images, and set it up to send only the changed fields as a PATCH request on edit. I also split the FormData handling for image upload and the duplicate business-name check into custom hooks.",
          ko: "반려동물 장례 업체를 위치 기반으로 검색하고, 업체가 직접 서비스와 가격을 등록·관리하는 플랫폼입니다.\n업체 등록 및 수정 기능 전반을 담당했습니다. 다수의 서비스와 이미지를 관리하는 등록 폼을 구현하고, 수정 시 변경된 항목만 PATCH 요청으로 전송하도록 구성했습니다. 또한 이미지 업로드를 위한 FormData 처리와 업체명 중복 확인 로직을 커스텀 훅으로 분리했습니다.",
        },
        highlights: [
          { en: "Up to **100** services", ko: "서비스 최대 **100**개" },
          { en: "PATCH only changed fields", ko: "변경 항목만 PATCH" },
          { en: "Startup club project", ko: "창업동아리 프로젝트" },
        ],
        stack: "Next.js · TypeScript · TanStack Query · Zustand · Tailwind CSS",
        cases: [
          {
            title: {
              en: "A registration screen handling many services and images",
              ko: "많은 서비스와 이미지를 관리하는 업체 등록 화면",
            },
            problem: {
              en: "Besides basic information, businesses had to register up to 100 services and 10 photos and be able to edit whatever they needed later. In particular, it was important to manage the large amount of input data efficiently and deliver changes accurately.",
              ko: "업체는 기본 정보뿐 아니라 최대 100개의 서비스와 10장의 사진을 등록하고, 이후에도 필요한 항목을 수정할 수 있어야 했습니다. 특히 많은 입력 데이터를 효율적으로 관리하고 변경 사항을 정확하게 전달하는 것이 중요했습니다.",
            },
            solution: {
              en: "• Managing changed data: on edit, instead of resending all the data, I sent only the changed fields as a PATCH request.\n• Image upload: I built the image data as FormData and sent it as multipart.\n• Input validation: I split the duplicate business-name check into a useCheckDuplicateName custom hook and blocked submission until the check is complete.",
              ko: "• 변경 데이터 관리: 수정 시 전체 데이터를 다시 전송하지 않고 변경된 항목만 PATCH 요청으로 전달하도록 구현했습니다.\n• 이미지 업로드: 이미지 데이터를 FormData로 구성해 multipart 방식으로 전송하도록 처리했습니다.\n• 입력 검증: 업체명 중복 확인 로직을 useCheckDuplicateName 커스텀 훅으로 분리하고, 중복 확인이 완료되기 전에는 제출할 수 없도록 구현했습니다.",
            },
            result: {
              en: "I built the features for registering and editing business information along with many services and images. The project won an Excellence Award at the 2025 Kangwon National University Startup Academy Idea Competition.",
              ko: "업체 정보와 다수의 서비스·이미지를 등록하고 수정하는 기능을 구현했습니다. 2025 강원대학교 창업아카데미 아이디어 경진대회에서 우수상을 수상했습니다.",
            },
          },
        ],
        details: [],
      },
    },
  },
  {
    id: "baeugo",
    tagline: {
      en: "Short-form learning platform for professionals",
      ko: "예비 직장인 · 직장인 대상 숏폼 학습 플랫폼",
    },
    logo: {
      src: "/logos/douzone.png",
      alt: "Douzone Bizon",
      width: 143,
      height: 21,
      inline: true,
    },
    start: "2026-09",
    name: "BAEUGO",
    tone: "navy",
    background: {
      business: {
        en: "A Douzone Bizon internship project: I planned and built BAEUGO, a short-form learning platform for aspiring and working professionals. Based on the required features the mentor set, planning through development had to be done within 6 weeks.",
        ko: "더존비즈온 인턴십 프로젝트로, 예비 직장인 및 직장인을 대상으로 한 숏폼 학습 플랫폼 BAEUGO(배우고)를 기획·개발했습니다. 멘토가 제시한 필수 기능 요구사항을 바탕으로 6주 내 기획부터 개발까지 해야 했습니다.",
      },
      pain: {
        en: "Short videos lower the barrier to learning, but watching alone has limits for absorbing and remembering knowledge. To make up for that, I designed as the core feature a flow where learners repeat what they learned through quizzes after watching, saved wrong answers and re-quizzing.",
        ko: "짧은 영상은 학습 진입 장벽을 낮추지만, 시청만으로 지식을 습득하고 기억하기에는 한계가 있습니다. 이를 보완하기 위해 영상 시청 후 퀴즈 풀이, 오답 저장, 재출제를 통해 학습 내용을 반복할 수 있는 흐름을 핵심 기능으로 설계했습니다.",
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
      lesson: {
        en: "I used AI to cut repetitive work and coding time, but I experienced that development efficiency depends on clear requirements and design standards more than on using AI itself. AI-generated output also needed to be checked against the design intent, and I learned that defining the file structure and code conventions in advance and applying them consistently matters for collaboration and maintenance.",
        ko: "AI를 활용해 반복 작업과 코드 작성 시간을 단축했지만, 개발 효율은 AI 활용 자체보다 명확한 요구사항과 설계 기준에 좌우됨을 경험했습니다. AI가 생성한 결과도 설계 의도와 맞는지 확인하는 과정이 필요했으며, 파일 구조와 코드 컨벤션을 사전에 정의하고 일관되게 적용하는 것이 협업과 유지보수에 중요함을 배웠습니다.",
      },
      miss: {
        what: {
          en: "In the early stage I concentrated on the backend architecture and database design, and did not design the frontend's structure and way of working enough. When I then built the frontend in limited time, it was hard to think systematically about component structure and code reuse, and in the end I was left unsatisfied with the consistency and maintainability of the code.",
          ko: "프로젝트 초기에 백엔드 아키텍처와 데이터베이스 설계에 집중한 나머지, 프론트엔드의 구조와 개발 방식은 충분히 설계하지 못했습니다. 이후 제한된 시간 안에 프론트엔드 개발을 하면서 컴포넌트 구조와 코드 재사용성 등을 체계적으로 고려하기 어려웠고, 결과적으로 코드의 일관성과 유지보수성 측면에서 아쉬움이 남았습니다.",
        },
        next: {
          en: "If I ran this project again, I would design not only the backend but also the frontend's architecture, state management approach and component structure together at the start, and reflect that in the development schedule.",
          ko: "다시 프로젝트를 진행한다면 백엔드뿐 아니라 프론트엔드의 아키텍처와 상태 관리 방식, 컴포넌트 구조까지 초기 단계에서 함께 설계하고, 개발 일정에도 이를 반영하겠습니다.",
        },
      },
    },
    views: {
      frontend: {
        when: {
          en: "Sep – Nov 2026 · Team project · Internship",
          ko: "2026.09 – 2026.11 · 팀 프로젝트 · 인턴십",
        },
        summary: {
          en: "BAEUGO, a short-form learning platform for aspiring and working professionals.\nOn the frontend I implemented role-based access control and route guards for 3 roles and integrated signed-URL video playback, and I took part in the DB schema and API design.",
          ko: "예비 직장인 / 직장인 대상 숏폼 학습 플랫폼 BAEUGO(배우고).\n프론트엔드에서 3가지 역할별 접근 제어와 라우트 가드를 구현하고 signed URL 영상 재생을 연동했으며, DB 스키마와 API 설계에 참여했습니다.",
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
        stack: "Next.js · TypeScript · TanStack Query · Zustand · Tailwind CSS",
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
              en: "Protected video playback errors and the authentication method",
              ko: "보호 영상 재생 오류 및 인증 방식 개선",
            },
            problem: {
              en: "Requests for protected lecture videos failed with 401/403 errors, so the videos could not play.",
              ko: "보호된 강의 영상 요청에서 401/403 오류가 발생해 영상 재생이 불가능했습니다.",
            },
            solution: {
              en: "I found that, unlike regular API calls, video playback requests can't easily carry an auth header. I proposed three authentication methods to the backend developer, cookies, URL tokens and signed URLs, compared on implementation difficulty and security. Among them I recommended signed URLs, which need an extra API but let the token's validity be limited.",
              ko: "영상 재생 요청에는 일반 API와 달리 인증 헤더를 직접 전달하기 어려운 구조임을 파악했습니다. 백엔드 담당자에게 쿠키, URL 토큰, Signed URL 세 가지 인증 방식을 구현 난이도와 보안 측면에서 비교해 제안했습니다. 그중 추가 API 구현이 필요하지만 토큰 유효시간을 제한할 수 있는 Signed URL 방식을 권장했습니다.",
            },
            result: {
              en: "I finished the frontend integration with the signed-URL approach, which solved the protected video playback problem.",
              ko: "Signed URL 방식으로 프론트엔드 연동까지 완료해 보호 영상 재생 문제를 해결했습니다.",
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
        details: [
          {
            label: { en: "Planning & design", ko: "기획 및 설계" },
            body: {
              en: "• Compared competing short-form learning platforms and benchmarked what to borrow.\n• Organised the plan document, menu tree, flowcharts and differentiating features, and took part in dividing the roles for the DB design.",
              ko: "• 경쟁 숏폼 플랫폼을 비교 분석해 벤치마킹할 점을 정리했습니다.\n• 기획서, 메뉴 트리, 플로우차트, 차별화 기능을 정리하고 DB 설계 과정의 역할 분담에 참여했습니다.",
            },
          },
          {
            label: { en: "Frontend", ko: "프론트엔드 개발" },
            body: {
              en: "• Set up the frontend environment, shared components and design tokens.\n• Built the screens for learners, instructors and operators, splitting the work by component.\n• Used TanStack Query to connect backend APIs for login, sign-up, onboarding, short-form learning, quizzes, and course, section and video management.",
              ko: "• 프론트엔드 개발 환경을 구축하고 공통 컴포넌트와 디자인 토큰을 설정했습니다.\n• 수강자, 강사, 운영자별 화면을 구현하고 컴포넌트 단위로 작업을 나눠 개발했습니다.\n• TanStack Query로 로그인, 회원가입, 온보딩, 숏폼 학습, 퀴즈, 강좌·섹션·영상 관리 등 백엔드 API를 연동했습니다.",
            },
          },
          {
            label: { en: "Collaboration & QA", ko: "협업 및 품질 관리" },
            body: {
              en: "• Checked the frontend against the backend API spec and implementation, and fixed missing integrations and errors.\n• Documented the extra APIs and changes needed on the backend and passed them to the team.",
              ko: "• 프론트엔드와 백엔드의 API 명세와 구현 내용을 대조해 누락된 연동과 오류를 확인하고 고쳤습니다.\n• 백엔드에 추가로 필요한 API와 수정 사항을 문서로 정리해 팀원에게 전달했습니다.",
            },
          },
        ],
      },
      ai: {
        when: {
          en: "Sep – Nov 2026 · Team project · Internship",
          ko: "2026.09 – 2026.11 · 팀 프로젝트 · 인턴십",
        },
        summary: {
          en: "BAEUGO, a short-form learning platform for aspiring and working professionals.\nUsing Claude and Codex, I built the login, learning, quiz and course-management screens and connected them to APIs. I also took part in the database schema and API design.",
          ko: "예비 직장인 / 직장인 대상 숏폼 학습 플랫폼 BAEUGO(배우고).\nClaude와 Codex를 활용해 로그인, 학습, 퀴즈, 강좌 관리 화면을 개발하고 API와 연동했습니다. DB 스키마와 API 설계에도 참여했습니다.",
        },
        highlights: [
          { en: "Protected video fixed with **signed URLs**", ko: "**signed URL**로 영상 재생 오류 해결" },
          { en: "Checked the API spec against the build", ko: "API 명세와 구현 대조" },
          { en: "**37+ → 28** tables", ko: "테이블 **37개+ → 28개**" },
        ],
        stack: "Next.js · TypeScript · TanStack Query · Zustand · Tailwind CSS",
        cases: [
          {
            title: {
              en: "Protected video playback errors and the authentication method",
              ko: "보호 영상 재생 오류 및 인증 방식 개선",
            },
            problem: {
              en: "Requests for protected lecture videos failed with 401/403 errors, so the videos could not play.",
              ko: "보호된 강의 영상 요청에서 401/403 오류가 발생해 영상 재생이 불가능했습니다.",
            },
            solution: {
              en: "I found that, unlike regular API calls, video playback requests can't easily carry an auth header. I proposed three authentication methods to the backend developer, cookies, URL tokens and signed URLs, compared on implementation difficulty and security. Among them I recommended signed URLs, which need an extra API but let the token's validity be limited.",
              ko: "영상 재생 요청에는 일반 API와 달리 인증 헤더를 직접 전달하기 어려운 구조임을 파악했습니다. 백엔드 담당자에게 쿠키, URL 토큰, Signed URL 세 가지 인증 방식을 구현 난이도와 보안 측면에서 비교해 제안했습니다. 그중 추가 API 구현이 필요하지만 토큰 유효시간을 제한할 수 있는 Signed URL 방식을 권장했습니다.",
            },
            result: {
              en: "I finished the frontend integration with the signed-URL approach, which solved the protected video playback problem.",
              ko: "Signed URL 방식으로 프론트엔드 연동까지 완료해 보호 영상 재생 문제를 해결했습니다.",
            },
          },
          {
            title: {
              en: "Finding where the API spec and the build differ",
              ko: "API 명세와 구현이 어긋난 부분 찾기",
            },
            problem: {
              en: "Claude and Codex cut the time spent on repetitive work and writing code, but some parts of the build did not match the API spec.",
              ko: "Claude와 Codex로 반복 작업과 코드 작성 시간을 줄였지만 API 명세와 구현이 맞지 않는 부분이 있었습니다.",
            },
            solution: {
              en: "• Used the screens myself and had AI compare the API spec with the implementation to find missing connections and errors, then fixed them with AI.\n• Wrote up the extra APIs and changes needed and passed them to the backend developer.",
              ko: "• 화면을 직접 써 보고 AI에게 API 명세와 구현 내용을 비교하게 해 누락된 연동과 오류를 찾은 뒤 AI로 고쳤습니다.\n• 추가로 필요한 API와 수정 사항을 문서로 정리해 백엔드 담당자에게 전달했습니다.",
            },
          },
          {
            title: {
              en: "Deciding what to finish in 6 weeks",
              ko: "6주 안에 완성할 범위 정하기",
            },
            problem: {
              en: "There were more planned features than 6 weeks allowed, and the database schema had grown with them.",
              ko: "6주 개발 기간에 비해 기획된 기능이 많았고 DB 스키마도 그만큼 커져 있었습니다.",
            },
            solution: {
              en: "• Sorted features into must-have, core differentiator and later. To finish the core learning flow first, instructors enter quizzes themselves instead of AI generating them.\n• Took part in reviewing the schema to fit the smaller scope, merging the course-version and instructor-certification tables into existing ones.",
              ko: "• 기능을 필수, 핵심 차별화, 고도화로 나눴습니다. 핵심 학습 흐름을 먼저 완성하기 위해 AI 퀴즈 생성 대신 강사가 직접 입력하는 방식을 택했습니다.\n• 줄인 범위에 맞춰 스키마 검토에 참여했습니다. 강좌 버전과 강사 인증 파일 테이블은 기존 테이블에 합쳤습니다.",
            },
            result: {
              en: "Finished the must-have and core differentiating features by the deadline and cut the tables from at least 37 to 28.",
              ko: "마감 안에 필수 기능과 핵심 차별화 기능을 완성했고 DB 테이블은 최소 37개에서 28개로 줄였습니다.",
            },
          },
        ],
        details: [
          {
            label: { en: "Planning & design", ko: "기획 및 설계" },
            body: {
              en: "• Compared competing short-form learning platforms and benchmarked what to borrow.\n• Organised the plan document, menu tree, flowcharts and differentiating features, and took part in dividing the roles for the DB design.",
              ko: "• 경쟁 숏폼 플랫폼을 비교 분석해 벤치마킹할 점을 정리했습니다.\n• 기획서, 메뉴 트리, 플로우차트, 차별화 기능을 정리하고 DB 설계 과정의 역할 분담에 참여했습니다.",
            },
          },
          {
            label: { en: "Frontend", ko: "프론트엔드 개발" },
            body: {
              en: "• Set up the frontend environment, shared components and design tokens.\n• Built the screens for learners, instructors and operators, splitting the work by component.\n• Used TanStack Query to connect backend APIs for login, sign-up, onboarding, short-form learning, quizzes, and course, section and video management.",
              ko: "• 프론트엔드 개발 환경을 구축하고 공통 컴포넌트와 디자인 토큰을 설정했습니다.\n• 수강자, 강사, 운영자별 화면을 구현하고 컴포넌트 단위로 작업을 나눠 개발했습니다.\n• TanStack Query로 로그인, 회원가입, 온보딩, 숏폼 학습, 퀴즈, 강좌·섹션·영상 관리 등 백엔드 API를 연동했습니다.",
            },
          },
          {
            label: { en: "Access control", ko: "접근 제어" },
            body: {
              en: "Built access control and route guards so learners, instructors and operators can only enter their own screens.",
              ko: "수강자, 강사, 운영자가 각자의 화면에만 들어갈 수 있도록 역할별 접근 제어와 라우트 가드를 구현했습니다.",
            },
          },
        ],
      },
      pm: {
        stack: "Next.js · TypeScript · Tailwind CSS · Zustand",
        when: {
          en: "Sep – Nov 2026 · Team project · Internship",
          ko: "2026.09 – 2026.11 · 팀 프로젝트 · 인턴십",
        },
        summary: {
          en: "BAEUGO, a short-form learning platform for aspiring and working professionals.\nWithin the 6-week development period I readjusted feature priorities and the DB structure, and through role division and use of AI we finished building the must-have and core differentiating features by the deadline.",
          ko: "예비 직장인 및 직장인을 대상으로 한 숏폼 학습 플랫폼 BAEUGO(배우고)입니다.\n6주 개발 기간에 맞춰 기능 우선순위와 DB 구조를 재조정하고, 역할 분담과 AI 활용을 통해 마감 내 필수 및 핵심 차별화 기능 구현을 완료했습니다.",
        },
        highlights: [
          { en: "DB tables **37+ → 28**", ko: "DB 테이블 **37개+ → 28개**" },
          { en: "MVP priorities adjusted", ko: "MVP 우선순위 조정" },
          {
            en: "Proposed fixes for the lecture-video playback problem",
            ko: "강의 영상 재생 문제 해결안 제시",
          },
        ],
        cases: [
          {
            title: {
              en: "Adjusting feature scope and DB structure to the development period",
              ko: "개발 기간에 맞춘 기능 범위 및 DB 구조 조정",
            },
            problem: {
              en: "With a 6-week development period, there were more planned features than could be built, which put the schedule at risk.",
              ko: "6주 개발 기간에 비해 기획된 기능이 많아 전체 기능 구현에 일정 리스크가 있었습니다.",
            },
            solution: {
              en: "I sorted the features into must-have (the mentor's requirements), core differentiator (video → quiz → grading and explanation → saved wrong answers → re-quiz) and later (for follow-up development, reflected in the plan document) to adjust the build scope. To complete the core learning flow, I chose instructor-entered quizzes instead of AI quiz generation, and simplified the DB structure too. I merged course_versions into courses and folded the instructor certification files into the profile, tidying the table structure and relations.",
              ko: "기능을 필수(멘토 요구사항), 핵심 차별화(영상 → 퀴즈 → 채점·해설 → 오답 저장 → 재출제), 고도화(후속 개발 대상으로 기획서에 반영)로 분류해 구현 범위를 조정했습니다. 핵심 학습 흐름을 완성하기 위해 AI 퀴즈 생성 대신 강사 직접 입력 방식을 채택하고, DB 구조도 단순화했습니다. course_versions를 courses에 통합하고, 강사 인증 파일을 프로필에 포함하는 등 테이블 구조와 관계를 정리했습니다.",
            },
            result: {
              en: "I cut the DB tables from at least 37 to 28 and finished building the must-have and core differentiating features by the deadline.",
              ko: "DB 테이블 수를 최소 37개에서 28개로 줄이고, 마감 내 필수 기능과 핵심 차별화 기능 구현을 완료했습니다.",
            },
          },
          {
            title: {
              en: "Protected video playback errors and the authentication method",
              ko: "보호 영상 재생 오류 및 인증 방식 개선",
            },
            problem: {
              en: "Requests for protected lecture videos failed with 401/403 errors, so the videos could not play.",
              ko: "보호된 강의 영상 요청에서 401/403 오류가 발생해 영상 재생이 불가능했습니다.",
            },
            solution: {
              en: "I found that, unlike regular API calls, video playback requests can't easily carry an auth header. I proposed three authentication methods to the backend developer, cookies, URL tokens and signed URLs, compared on implementation difficulty and security. Among them I recommended signed URLs, which need an extra API but let the token's validity be limited.",
              ko: "영상 재생 요청에는 일반 API와 달리 인증 헤더를 직접 전달하기 어려운 구조임을 파악했습니다. 백엔드 담당자에게 쿠키, URL 토큰, Signed URL 세 가지 인증 방식을 구현 난이도와 보안 측면에서 비교해 제안했습니다. 그중 추가 API 구현이 필요하지만 토큰 유효시간을 제한할 수 있는 Signed URL 방식을 권장했습니다.",
            },
            result: {
              en: "I finished the frontend integration with the signed-URL approach, which solved the protected video playback problem.",
              ko: "Signed URL 방식으로 프론트엔드 연동까지 완료해 보호 영상 재생 문제를 해결했습니다.",
            },
          },
        ],
        details: [
          {
            label: { en: "Planning & design", ko: "기획 및 설계" },
            body: {
              en: "• Compared competing short-form learning platforms and set out what to benchmark and how to differentiate the service.\n• Wrote the plan document, menu tree and flowcharts, and took part in the DB design.",
              ko: "• 경쟁 숏폼 학습 플랫폼을 비교 분석해 벤치마킹 요소와 서비스 차별화 방향을 정리했습니다.\n• 기획서, 메뉴 트리, 플로우차트를 작성하고 DB 설계 과정에 참여했습니다.",
            },
          },
          {
            label: { en: "Development", ko: "개발 참여" },
            body: {
              en: "• Built the screens for learners, instructors and operators and connected the backend APIs with TanStack Query.",
              ko: "• 수강자, 강사, 운영자별 화면을 구현하고 TanStack Query를 활용해 백엔드 API를 연동했습니다.",
            },
          },
          {
            label: { en: "Collaboration & QA", ko: "협업 및 품질 관리" },
            body: {
              en: "• Checked the API spec against the actual implementation, found missing integrations and errors, and fixed them.\n• Documented the extra API requirements and backend changes and passed them to the teammate in charge.",
              ko: "• API 명세와 실제 구현 내용을 대조해 연동 누락 및 오류를 점검하고 수정했습니다.\n• 추가 API 요구사항과 백엔드 수정 사항을 문서화해 담당 팀원에게 전달했습니다.",
            },
          },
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
    tagline: {
      en: "Graduation requirement checker",
      ko: "졸업요건 확인 서비스",
    },
    repo: "https://github.com/shuding0307/uni-pass",
    start: "2026-03",
    name: "uni-pass",
    tone: "pink",
    background: {
      business: {
        en: "Done as a team project for a Software Engineering course in the spring 2026 semester.",
        ko: "2026년 1학기 소프트웨어공학 수업의 팀 프로젝트로 진행했습니다.",
      },
      pain: {
        en: "Minor and double-major students face complex, differing graduation requirements for each major, which makes it hard to check and manage completed courses and remaining requirements by hand.",
        ko: "부전공·복수전공 학생은 전공별 졸업요건이 복잡하고 서로 달라, 이수 과목과 남은 요건을 직접 확인하고 관리하기 어렵습니다.",
      },
    },
    outcome: {
      wins: [
        {
          en: "A+: final project evaluation of A+",
          ko: "A+ 획득: 프로젝트 최종 평가 A+",
        },
        {
          en: "Technical decision: applied separate calculation logic to the graduation-requirement judgment, where accuracy matters, to minimise the chance of AI getting it wrong",
          ko: "기술적 의사결정: 정확성이 중요한 졸업요건 판정에 별도의 계산 로직을 적용해 AI의 오판 가능성 최소화",
        },
        {
          en: "Team contribution: received thanks and gifts from teammates for leading the project to the end",
          ko: "팀 기여: 프로젝트를 끝까지 이끈 것에 대해 팀원들로부터 감사의 표현과 선물을 받음",
        },
      ],
    },
    views: {
      ai: {
        when: {
          en: "Mar – Jun 2026 · Team of 4 · Planning & backend",
          ko: "2026.03 – 2026.06 · 4인 팀 · 기획·백엔드",
        },
        summary: {
          en: "A service that reads a transcript PDF and shows which credits are still missing for graduation.\nI built the Python PDF parser and credit calculation, developed the search and answer generation of the RAG over school regulations, and designed the database schema.",
          ko: "성적표 PDF를 올리면 졸업까지 부족한 학점을 알려 주는 서비스입니다.\nPython으로 PDF 파서와 이수 학점 계산, 학칙 기반 RAG의 검색과 답변 생성을 개발하고 DB 스키마를 설계했습니다.",
        },
        highlights: [
          { en: "**RAG** over school regulations", ko: "학칙 기반 **RAG** 개발" },
          { en: "Transcript PDF parser", ko: "성적표 PDF 파서" },
        ],
        stack: "Python · FastAPI · PostgreSQL · GPT & Gemini APIs · pytest",
        cases: [
          {
            title: {
              en: "RAG that grounds recommendations in school regulations",
              ko: "학칙을 근거로 추천하는 RAG 개발",
            },
            problem: {
              en: "Given only timetable candidates, the LLM could not explain its recommendations with actual regulations, such as credit limits or rules for retaking courses.",
              ko: "LLM에 시간표 후보만 주면 추천 사유를 설명할 때 수강 학점 제한이나 재수강 같은 실제 학칙을 근거로 들기 어려웠습니다.",
            },
            solution: {
              en: "• My part: in the team of 4, I took on search, answer generation and prompts, and developed them with AI coding tools.\n• Search: PostgreSQL full-text search finds regulations related to the areas where the student is short of credits.\n• Filter: only common rules and rules for the student's department are used, and department names are normalised so different spellings still match.\n• Generate: the regulations found go into the LLM prompt as evidence for the recommendation.",
              ko: "• 맡은 부분: 4인 팀에서 검색과 답변 생성, 프롬프트를 맡아 AI 코딩 도구로 개발했습니다.\n• 검색: PostgreSQL 전문 검색으로 학생에게 부족한 이수 영역의 관련 학칙을 찾습니다.\n• 필터: 공통 규정과 해당 학과 규정만 사용합니다. 학과명은 정규화해 표기가 달라도 찾을 수 있게 했습니다.\n• 생성: 찾은 학칙을 LLM 프롬프트에 넣어 추천 사유의 근거로 씁니다.",
            },
            result: {
              en: "Recommendations now come with regulations as evidence, while whether requirements are met is calculated by code, not AI.",
              ko: "추천 사유에 학칙 근거를 담았습니다. 정확성이 중요한 졸업요건 판정은 AI 대신 코드가 계산하도록 나눴습니다.",
            },
          },
          {
            title: {
              en: "Calculating missing credits from a transcript PDF",
              ko: "성적표 PDF에서 부족한 학점 계산하기",
            },
            problem: {
              en: "Graduation requirements are complex for minor and double-major students, so working out the remaining credits by hand is hard.",
              ko: "부전공·복수전공 학생은 졸업요건이 복잡해 남은 학점을 직접 계산하기 어렵습니다.",
            },
            solution: {
              en: "• Built a parser that extracts student information and completed courses from the transcript PDF.\n• Collected course information from the department's curriculum page to tell required and elective major courses apart, and calculated completed credits by area.\n• Designed the PostgreSQL schema.",
              ko: "• 성적표 PDF에서 학생 정보와 이수 과목을 추출하는 파서를 개발했습니다.\n• 학과 교육과정 페이지에서 과목 정보를 수집해 전공필수·전공선택을 구분하고, 영역별 이수 학점을 계산했습니다.\n• PostgreSQL 스키마를 설계했습니다.",
            },
            result: {
              en: "I verified the parsing and credit calculation with pytest.",
              ko: "파싱과 학점 계산을 pytest로 검증했습니다.",
            },
          },
          {
            title: { en: "Learning FastAPI for the project", ko: "프로젝트에 맞춰 FastAPI 익히기" },
            problem: {
              en: "I had only studied Node.js, but the project needed document processing and RAG.",
              ko: "Node.js만 공부한 상태였지만, 프로젝트에는 문서 처리와 RAG가 필요했습니다.",
            },
            solution: {
              en: "Considering Python's ecosystem and a teammate's experience, I learned FastAPI and applied it.",
              ko: "Python 생태계와 팀원의 경험을 고려해 FastAPI를 새로 익혀 적용했습니다.",
            },
          },
        ],
        details: [
          {
            label: { en: "Collaboration", ko: "협업" },
            body: {
              en: "With no team lead, work had stalled, so I volunteered to divide the roles and lead meetings, and recorded decisions and tasks in Notion.",
              ko: "팀장이 없어 진행이 멈췄을 때 자발적으로 역할을 나누고 회의를 이끌었으며, 결정 사항과 할 일을 Notion에 정리했습니다.",
            },
          },
        ],
      },
      pm: {
        when: {
          en: "Mar – Jun 2026 · Team project · University course",
          ko: "2026.03 – 2026.06 · 팀 프로젝트 · 대학교 수업",
        },
        summary: {
          en: "A service that automatically checks complicated graduation requirements.\nWith no team lead named, I stepped up first to divide the roles, led the Discord meetings and saw the project through to the end.",
          ko: "복잡한 졸업요건을 자동으로 확인해 주는 서비스.\n팀장이 정해지지 않은 상황에서 먼저 나서서 역할을 분담하고, 디스코드 회의를 주도하며 프로젝트를 끝까지 이끌었습니다.",
        },
        highlights: [
          "**A+**",
          { en: "Led without a title", ko: "직책 없이 진행 리드" },
        ],
        cases: [
          {
            title: {
              en: "Driving the project by getting the team to participate",
              ko: "팀 참여를 이끌며 프로젝트 진행 주도",
            },
            problem: {
              en: "Minor and double-major students found it hard to check and manage complicated graduation requirements by hand. Early on, team participation was low and no team lead had been named, so the work was not moving smoothly.",
              ko: "부전공·복수전공 학생은 복잡한 졸업요건을 직접 확인하고 관리하기 어려웠습니다. 프로젝트 초기 팀원들의 참여가 저조했고, 팀장이 정해지지 않아 진행이 원활하지 않았습니다.",
            },
            solution: {
              en: "• Technical design: Took on the search, answer generation and prompts of the RAG over school regulations, and developed them with AI coding tools. Judgments where accuracy matters, such as whether requirements are met, ran on separate calculation logic instead of AI.\n• Project leading: I volunteered to divide the roles and led the Discord meetings. I managed progress by recording decisions and work in Notion, and finished the project by taking on everything from development to making the presentation materials and presenting.",
              ko: "• 기술 설계: 학칙 기반 RAG의 검색과 답변 생성, 프롬프트를 맡아 AI 코딩 도구로 개발했습니다. 졸업요건 충족 여부처럼 정확성이 중요한 판정은 AI 대신 별도의 계산 로직으로 처리했습니다.\n• 프로젝트 리딩: 자발적으로 역할을 나누고 Discord 회의를 주도했습니다. Notion에 결정 사항과 작업 내용을 정리해 진행 상황을 관리했으며, 개발부터 발표 자료 제작 및 발표까지 맡아 프로젝트를 마무리했습니다.",
            },
            result: {
              en: "Final project evaluation: A+.",
              ko: "프로젝트 최종 평가 A+ 획득",
            },
          },
          {
            title: {
              en: "Choosing a backend technology for RAG",
              ko: "RAG 구현을 위한 백엔드 기술 선택",
            },
            problem: {
              en: "I only had Node.js experience, but to build RAG and document processing I had to choose a backend technology that fit AI integration.",
              ko: "Node.js 개발 경험만 있었지만, RAG와 문서 처리 기능을 구현하기 위해 AI 연동에 적합한 백엔드 기술을 선택해야 했습니다.",
            },
            solution: {
              en: "I judged that Python's AI and document-processing ecosystem suited the RAG work. A teammate also had FastAPI experience, so, weighing collaboration and implementation efficiency, I chose FastAPI and built the backend while learning it myself.",
              ko: "Python의 AI·문서 처리 생태계가 RAG 구현에 적합하다고 판단했습니다. 또한 팀원 중 FastAPI 경험자가 있어 협업과 구현 효율을 고려해 FastAPI를 선택하고, 직접 학습하며 백엔드를 구현했습니다.",
            },
            result: {
              en: "Chose FastAPI over the familiar Node.js based on the project's requirements and the technical ecosystem, and learned the new technology and applied it to the implementation.",
              ko: "기존에 익숙한 Node.js 대신 프로젝트 요구사항과 기술 생태계를 고려해 FastAPI를 선택하고, 새로운 기술을 학습해 구현에 적용했습니다.",
            },
          },
        ],
        details: [],
      },
    },
  },
  {
    id: "tripick",
    tagline: {
      en: "Travel app for shrinking regions",
      ko: "소멸위기지역 여행 유도 앱",
    },
    repo: "https://github.com/CapstoneDesignAI/TRIPICK-Paper",
    start: "2026-04",
    name: "Tripick",
    tone: "navy",
    background: {
      business: {
        en: "Policy on shrinking regions focuses on securing resident population, but the \"living population\", people whose visits, stays and spending contribute to the local economy, is growing in importance. Tourism is one way to bring in the living population, and I focused on travel experiences that connect a region's own appeal with people's tastes.\nSources (titles translated): “Directions for Responding to the Risk of Regional Extinction”, p.3; “Limits of the Special Act on Support for Population-Decline Areas and Ways to Improve It”, pp.120–121\nSource: Korea Tourism Organization, “2026 Tourism Trends”",
        ko: "지역 소멸 대응 정책은 정주인구 확보에 집중되어 있지만, 지역 방문과 체류, 소비를 통해 지역 경제에 기여하는 생활인구의 중요성도 커지고 있습니다. 관광은 생활인구 유입을 위한 하나의 수단으로, 지역 고유의 매력과 취향을 연결한 여행 경험에 주목했습니다.\n출처: 「지방소멸위기 대응 방향」, p.3, 「인구감소지역 지원 특별법의 한계와 개선방안」, p.120~121\n출처: 한국관광공사 「2026 관광트렌드」",
      },
      pain: {
        en: "Little-known regions lack travel information and transport guidance, and existing travel services often present information centred on famous tourist spots. In a survey of 91 experienced travelers, 81.3% named a lack of local tourism information as a main difficulty.",
        ko: "잘 알려지지 않은 지역은 관광 정보와 교통 안내가 부족하고, 기존 여행 서비스는 유명 관광지 중심으로 정보를 제공하는 경우가 많습니다. 여행 경험자 91명을 대상으로 한 설문에서 81.3%가 지역 관광 정보 부족을 주요 불편으로 꼽았습니다.",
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
          en: "Kakao Maps app registration started early and finished within the period, with the map worked around through a web view",
          ko: "카카오맵 앱 등록을 일찍 시작해 기간 내 완료, 지도는 웹뷰로 우회",
        },
      ],
      lesson: {
        en: "This experience taught me how important it is to check, from the early stages, not only the overall schedule but also each member's progress and whether the core features can actually be built.",
        ko: "이 경험을 통해 전체 일정뿐 아니라 팀원별 작업 진행 상황과 핵심 기능의 구현 가능성을 초기 단계부터 점검하는 것이 중요하다는 점을 배웠습니다.",
      },
      miss: {
        what: {
          en: "I did not check in time on a teammate's progress with the Korea Tourism Organization public API integration and the route-recommendation feature. As a result, the route-recommendation logic, the core feature of an AI service, was built rule-based rather than AI-based, and it did not show the technical differentiation we had expected, which left us disappointed in the presentation evaluation.",
          ko: "팀원 한 명이 담당한 한국관광공사 공공 API 연동 및 동선 추천 기능의 진행 상황을 제때 확인하지 못했습니다. 그 결과, AI 서비스의 핵심 기능인 동선 추천 로직이 AI 기반이 아닌 룰 기반으로 구현되었고, 기대했던 기술적 차별성을 충분히 보여주지 못해 발표 평가에서도 아쉬움이 남았습니다.",
        },
        next: {
          en: "If I ran this project again, I would first verify at the planning stage that the core AI-based route recommendation can actually be built, and split the public API integration and the recommendation logic into staged tasks. In weekly meetings I would go beyond checking the overall schedule, and review each member's progress and technical issues so that schedule slips or changes in implementation direction are caught early.",
          ko: "다시 프로젝트를 진행한다면 기획 단계에서 핵심 기능인 AI 기반 동선 추천의 구현 가능성을 먼저 검증하고, 공공 API 연동과 추천 로직 구현을 단계별 작업으로 나눠 관리하겠습니다. 또한 주간 회의에서 전체 일정만 확인하는 데 그치지 않고, 팀원별 진행 상황과 기술적 이슈를 점검해 일정 지연이나 구현 방향의 변경을 조기에 파악하겠습니다.",
        },
      },
      moreMisses: [
        {
          what: {
            en: "We first planned recommendations that adapt to weather, location and time during a trip, but the value over existing travel services wasn't clear enough. After professor feedback we pivoted to the lack of travel information in shrinking regions, yet the new plan still didn't establish a strong enough point of difference.",
            ko: "초기에는 여행 중 날씨, 위치, 시간 등의 맥락을 반영한 추천 서비스를 기획했지만, 기존 여행 서비스와 비교했을 때 차별화되는 사용자 가치가 충분히 명확하지 않았습니다. 교수님의 피드백을 계기로 소멸지역의 여행 정보 부족 문제에 집중하는 방향으로 피보팅했지만, 변경된 기획 역시 핵심적인 차별점을 충분히 확립하지 못했다는 아쉬움이 남았습니다.",
          },
          next: {
            en: "I learned that adding features or changing direction alone doesn't make a good product. Since then I spend more time defining the user problem, comparing existing services to find what they leave unsolved, and setting the product's core value. On Augu I ran that whole process myself, from finding the problem and analysing competing tools to setting a hypothesis, launching an MVP and acting on feedback, and the business plan won an Excellence Award at the startup camp.",
            ko: "이 경험을 통해 단순히 기능을 추가하거나 서비스 방향을 바꾸는 것만으로는 좋은 제품이 만들어지지 않는다는 점을 배웠습니다. 이후 사용자 문제를 구체적으로 정의하고, 기존 서비스와 비교해 해결되지 않은 문제를 찾은 뒤 제품의 핵심 가치를 설정하는 과정에 더 많은 시간을 투자했습니다. 이러한 고민과 학습을 바탕으로 이후 진행한 Augu에서는 사용자 문제 발견부터 경쟁 도구 분석, 가설 설정, MVP 출시와 피드백 반영까지 직접 했고, 창업캠프 사업계획서 발표에서 우수상을 받았습니다.",
          },
        },
      ],
    },
    views: {
      frontend: {
        when: {
          en: "Apr – Jun 2026 · Team project · Team lead, full-stack",
          ko: "2026.04 – 2026.06 · 팀 프로젝트 · 팀장 · 풀스택",
        },
        summary: {
          en: "A travel app that leads people to regions facing population decline.\nKakao Maps doesn't render directly in React Native, so I built the map as a React + Vite web app inside a WebView and connected it to the app with a postMessage bridge.",
          ko: "소멸위기지역으로 여행을 유도하는 여행 앱.\n카카오맵은 React Native에서 바로 렌더링되지 않아, 지도를 React + Vite 웹으로 만들어 WebView에 띄우고 postMessage 브리지로 앱과 연결했습니다.",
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
          {
            label: { en: "IA & feature spec (Sheets)", ko: "IA · 기능명세서 (Sheets)" },
            href: "https://docs.google.com/spreadsheets/d/1wXrBYoKhJ2fMaI8wXogY3nrOR9obgjNNysst8NRrVHE/edit?usp=sharing",
          },
        ],
        deck: {
          title: { en: "Final presentation", ko: "최종 발표" },
          pdf: "/projects/tripick/tripick-final-presentation.pdf",
          slides: [
            {
              src: "/projects/tripick/survey.jpg",
              alt: {
                en: "Survey results from 91 travelers: why people wish to visit shrinking regions and what they want",
                ko: "여행 경험자 91명 설문 결과: 소멸지역 여행을 망설이는 이유와 원하는 것",
              },
            },
            {
              src: "/projects/tripick/validation.jpg",
              alt: {
                en: "Service demand check: 71 positive, 18 neutral and 2 negative of 91 respondents (about 78% positive)",
                ko: "서비스 수요 검증: 91명 중 긍정 71명, 보통 18명, 부정 2명(긍정 응답 약 78%)",
              },
            },
            {
              src: "/projects/tripick/features.jpg",
              alt: {
                en: "Main feature: taste-based AI travel recommendation with app screens",
                ko: "주요 기능: 사용자 취향 기반 AI 여행 추천과 앱 화면",
              },
            },
            {
              src: "/projects/tripick/architecture.jpg",
              alt: {
                en: "System architecture: React Native frontend, FastAPI backend, Supabase PostgreSQL and external APIs",
                ko: "시스템 아키텍처: React Native 프론트엔드, FastAPI 백엔드, Supabase PostgreSQL, 외부 API",
              },
            },
          ],
        },
        cases: [
          {
            title: { en: "Handling technical constraints in the map integration", ko: "지도 연동 과정의 기술적 제약 대응" },
            problem: {
              en: "Using the Kakao Maps SDK required app registration and approval, and rendering the map in the React Native environment had limits. The map integration could affect the whole development schedule.",
              ko: "카카오맵 SDK 사용을 위한 앱 등록 및 승인 절차가 필요했고, React Native 환경에서 지도 렌더링에 제약이 있었습니다. 지도 연동이 전체 개발 일정에 영향을 줄 가능성이 있었습니다.",
            },
            solution: {
              en: "I did the app registration and approval early in development to reduce the schedule risk. Instead of integrating the SDK directly in React Native, I chose a web-view-based map that could draw on my existing React experience, and connected the web view and the app with postMessage for passing data.",
              ko: "앱 등록 및 승인 절차를 개발 초기에 진행해 일정 리스크를 줄였습니다. React Native에서 SDK를 직접 연동하는 대신, 기존 React 개발 경험을 활용할 수 있는 웹뷰 기반 지도 구현을 선택했습니다. 웹뷰와 앱 간 데이터 전달은 postMessage로 연결했습니다.",
            },
            result: {
              en: "Without relying on a direct native SDK integration, I built map rendering, route display and place search inside the app through a web view.",
              ko: "네이티브 SDK 직접 연동에 의존하지 않고, 앱 내 웹뷰를 통해 지도 렌더링, 동선 표시, 장소 검색 기능을 구현했습니다.",
            },
          },
          {
            title: { en: "External API authentication policy and deployment constraints", ko: "외부 API 인증 정책과 배포 환경 제약 대응" },
            problem: {
              en: "Because of the IP-based authentication policy of the ODsay Server API, integrating the API from a Vercel serverless environment ran into limits.",
              ko: "ODsay Server API의 IP 기반 인증 정책으로 인해 Vercel 서버리스 환경에서 API 연동에 제약이 발생했습니다.",
            },
            solution: {
              en: "I reviewed the API's authentication policy and the network characteristics of the Vercel serverless environment, and checked whether the integration could work in the deployed environment. But I could not resolve the authentication constraint, so it was hard to use as an environment for real app testing.",
              ko: "API 인증 정책과 Vercel 서버리스 환경의 네트워크 특성을 검토하고, 배포 환경에서 연동할 수 있는지 확인했습니다. 그러나 인증 제약을 해결하지 못해 실제 앱 테스트 환경으로 활용하기 어려웠습니다.",
            },
            result: {
              en: "In the end we kept building features by developing and testing mainly against a local backend. I experienced why the compatibility between the deployment environment and an external API's authentication policy has to be checked at the very start of development.",
              ko: "최종적으로 로컬 백엔드를 중심으로 개발과 테스트를 하며 기능 구현을 이어갔습니다. 배포 환경과 외부 API 인증 정책의 호환성을 개발 초기 단계에서 검증해야 한다는 점을 경험했습니다.",
            },
          },
          {
            title: {
              en: "Kakao login across app, browser and server",
              ko: "앱·브라우저·서버를 오가는 카카오 로그인",
            },
            problem: {
              en: "Kakao login (OAuth) runs in a browser, but the app is React Native and the tokens have to stay on the server, so the flow crosses three places.",
              ko: "카카오 로그인(OAuth)은 브라우저에서 이뤄지는데 앱은 React Native이고 토큰은 서버에서 다뤄야 해서, 흐름이 세 곳을 오갑니다.",
            },
            solution: {
              en: "The app asks the FastAPI backend for the Kakao login URL and opens it in a browser. After the user logs in, Kakao redirects the browser to the backend /callback with an authorization code. The backend exchanges the code for a Kakao token, fetches the user's profile and saves the user in Supabase, then issues the service's own access and refresh tokens and redirects to the app's deep link. The app catches that link with expo-linking, reads the tokens and stores them, and refreshes the access token when it expires.",
              ko: "앱이 FastAPI 백엔드에서 카카오 로그인 URL을 받아 브라우저로 엽니다. 사용자가 로그인하면 카카오가 redirect_uri로 브라우저를 백엔드 /callback으로 보내면서 인가 코드를 전달합니다. 백엔드는 이 코드로 카카오 토큰을 받고 사용자 정보를 조회해 Supabase에 저장한 뒤, 서비스 자체 access·refresh 토큰을 발급해 앱의 딥링크로 리다이렉트합니다. 앱은 expo-linking으로 이 링크를 받아 토큰을 꺼내 저장하고, access 토큰이 만료되면 refresh 토큰으로 다시 발급받습니다.",
            },
            result: {
              en: "Kakao tokens never reach the app; the app only holds the service's own access and refresh tokens.",
              ko: "카카오 토큰은 앱에 노출되지 않고, 앱은 서비스 자체 access·refresh 토큰으로 로그인 상태를 유지합니다.",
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
      ai: {
        when: {
          en: "Apr – Jun 2026 · Team project · Team lead, full-stack",
          ko: "2026.04 – 2026.06 · 팀 프로젝트 · 팀장 · 풀스택",
        },
        summary: {
          en: "A travel app that recommends trips to regions at risk of depopulation.\nAs team lead, I built the FastAPI login and place APIs, improved the bookmark API and connected a Kakao Maps web view to the app.",
          ko: "소멸위기지역으로 떠나는 여행을 추천하는 앱입니다.\n팀장으로 FastAPI 로그인·장소 API를 개발하고 북마크 API를 개선했으며 카카오맵 웹뷰를 앱과 연결했습니다.",
        },
        highlights: [
          { en: "**FastAPI** login and place APIs", ko: "**FastAPI** 로그인·장소 API" },
          { en: "API tests with pytest", ko: "pytest API 테스트" },
          { en: "Team lead", ko: "팀장" },
        ],
        stack: "Python · FastAPI · Supabase · React Native · React · Kakao Maps",
        cases: [
          {
            title: {
              en: "Kakao login across app, browser and server",
              ko: "앱·브라우저·서버를 오가는 카카오 로그인",
            },
            problem: {
              en: "Kakao login (OAuth) runs in a browser, but the app is React Native and the tokens have to stay on the server, so the flow crosses three places.",
              ko: "카카오 로그인(OAuth)은 브라우저에서 이뤄지는데 앱은 React Native이고 토큰은 서버에서 다뤄야 해서, 흐름이 세 곳을 오갑니다.",
            },
            solution: {
              en: "The app asks the FastAPI backend for the Kakao login URL and opens it in a browser. After the user logs in, Kakao redirects the browser to the backend /callback with an authorization code. The backend exchanges the code for a Kakao token, fetches the user's profile and saves the user in Supabase, then issues the service's own access and refresh tokens and redirects to the app's deep link. The app catches that link with expo-linking, reads the tokens and stores them, and refreshes the access token when it expires.",
              ko: "앱이 FastAPI 백엔드에서 카카오 로그인 URL을 받아 브라우저로 엽니다. 사용자가 로그인하면 카카오가 redirect_uri로 브라우저를 백엔드 /callback으로 보내면서 인가 코드를 전달합니다. 백엔드는 이 코드로 카카오 토큰을 받고 사용자 정보를 조회해 Supabase에 저장한 뒤, 서비스 자체 access·refresh 토큰을 발급해 앱의 딥링크로 리다이렉트합니다. 앱은 expo-linking으로 이 링크를 받아 토큰을 꺼내 저장하고, access 토큰이 만료되면 refresh 토큰으로 다시 발급받습니다.",
            },
            result: {
              en: "Kakao tokens never reach the app; the app only holds the service's own access and refresh tokens.",
              ko: "카카오 토큰은 앱에 노출되지 않고, 앱은 서비스 자체 access·refresh 토큰으로 로그인 상태를 유지합니다.",
            },
          },
          {
            title: { en: "Handling technical constraints in the map integration", ko: "지도 연동 과정의 기술적 제약 대응" },
            problem: {
              en: "Using the Kakao Maps SDK required app registration and approval, and rendering the map in the React Native environment had limits. The map integration could affect the whole development schedule.",
              ko: "카카오맵 SDK 사용을 위한 앱 등록 및 승인 절차가 필요했고, React Native 환경에서 지도 렌더링에 제약이 있었습니다. 지도 연동이 전체 개발 일정에 영향을 줄 가능성이 있었습니다.",
            },
            solution: {
              en: "I did the app registration and approval early in development to reduce the schedule risk. Instead of integrating the SDK directly in React Native, I chose a web-view-based map that could draw on my existing React experience, and connected the web view and the app with postMessage for passing data.",
              ko: "앱 등록 및 승인 절차를 개발 초기에 진행해 일정 리스크를 줄였습니다. React Native에서 SDK를 직접 연동하는 대신, 기존 React 개발 경험을 활용할 수 있는 웹뷰 기반 지도 구현을 선택했습니다. 웹뷰와 앱 간 데이터 전달은 postMessage로 연결했습니다.",
            },
            result: {
              en: "Without relying on a direct native SDK integration, I built map rendering, route display and place search inside the app through a web view.",
              ko: "네이티브 SDK 직접 연동에 의존하지 않고, 앱 내 웹뷰를 통해 지도 렌더링, 동선 표시, 장소 검색 기능을 구현했습니다.",
            },
          },
        ],
        details: [
          {
            label: { en: "AI feature", ko: "AI 기능" },
            body: {
              en: "• The app takes places from the database or the Korea Tourism Organization TourAPI and picks recommendations by score, and the OpenAI API writes the reason. If the call fails, a rule-based sentence is used instead.\n• A teammate built this feature. As team lead, I managed the schedule and integrated the team's work.",
              ko: "• DB나 한국관광공사 TourAPI에서 가져온 장소를 점수로 골라 추천하고, 추천 이유는 OpenAI API로 작성합니다. 호출에 실패하면 규칙 기반 문장으로 대신합니다.\n• 이 기능은 팀원이 개발했습니다. 저는 팀장으로 일정을 관리하고 팀원들의 작업을 통합했습니다.",
            },
          },
        ],
      },
      pm: {
        stack: "React Native · React · Vite · Kakao Maps · FastAPI",
        when: {
          en: "Apr – Jun 2026 · Team project · Team lead, full-stack",
          ko: "2026.04 – 2026.06 · 팀 프로젝트 · 팀장 · 풀스택",
        },
        summary: {
          en: "A taste-based travel app that brings travelers in to revive tourism in regions at risk of disappearing.\nI focused on the problem that little-known regions lack travel information and transport guidance. In a survey of 91 experienced travelers, 81.3% named a lack of local tourism information as a main difficulty.",
          ko: "소멸위기지역의 관광 활성화를 위해 여행자를 유입시키는 취향 기반 여행 앱입니다.\n잘 알려지지 않은 지역은 관광 정보와 교통 안내가 부족하다는 문제에 주목했습니다. 여행 경험자 91명을 대상으로 설문한 결과, 81.3%가 지역 관광 정보 부족을 주요 불편으로 꼽았습니다.",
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
            label: { en: "IA & feature spec (Sheets)", ko: "IA · 기능명세서 (Sheets)" },
            href: "https://docs.google.com/spreadsheets/d/1wXrBYoKhJ2fMaI8wXogY3nrOR9obgjNNysst8NRrVHE/edit?usp=sharing",
          },
        ],
        deck: {
          title: { en: "Final presentation", ko: "최종 발표" },
          pdf: "/projects/tripick/tripick-final-presentation.pdf",
          slides: [
            {
              src: "/projects/tripick/survey.jpg",
              alt: {
                en: "Survey results from 91 travelers: why people wish to visit shrinking regions and what they want",
                ko: "여행 경험자 91명 설문 결과: 소멸지역 여행을 망설이는 이유와 원하는 것",
              },
            },
            {
              src: "/projects/tripick/validation.jpg",
              alt: {
                en: "Service demand check: 71 positive, 18 neutral and 2 negative of 91 respondents (about 78% positive)",
                ko: "서비스 수요 검증: 91명 중 긍정 71명, 보통 18명, 부정 2명(긍정 응답 약 78%)",
              },
            },
            {
              src: "/projects/tripick/features.jpg",
              alt: {
                en: "Main feature: taste-based AI travel recommendation with app screens",
                ko: "주요 기능: 사용자 취향 기반 AI 여행 추천과 앱 화면",
              },
            },
            {
              src: "/projects/tripick/architecture.jpg",
              alt: {
                en: "System architecture: React Native frontend, FastAPI backend, Supabase PostgreSQL and external APIs",
                ko: "시스템 아키텍처: React Native 프론트엔드, FastAPI 백엔드, Supabase PostgreSQL, 외부 API",
              },
            },
          ],
        },
        cases: [
          {
            title: { en: "Checking the barrier to regional travel", ko: "지역 여행의 진입 장벽 확인" },
            problem: {
              en: "I assumed that for little-known regions, travelers might lack the information they need to consider and plan a visit.",
              ko: "잘 알려지지 않은 지역은 여행자가 방문을 고려하고 계획하는 데 필요한 정보가 부족할 수 있다고 가정했습니다.",
            },
            solution: {
              en: "Rather than rely on guesses, I surveyed 91 travelers in their 20s and 30s. Based on the demand that came out of the answers, for good food, hidden spots, transport and taste-based recommendations, I designed a travel flow of taste-based recommendations → AI route generation → public transport guidance → missions and stamps.",
              ko: "추측에 의존하지 않고 20~30대 여행 경험자 91명을 대상으로 설문을 진행했습니다. 응답에서 나타난 맛집, 숨은 명소, 교통, 취향 기반 추천에 대한 수요를 바탕으로 취향 기반 추천 → AI 동선 생성 → 대중교통 안내 → 미션·스탬프로 이어지는 여행 흐름을 설계했습니다.",
            },
            result: {
              en: "81.3% of respondents named a lack of local tourism information as a main difficulty, and 71 of 91 (78%) reacted positively to the service concept. This confirmed the potential of a service direction that connects local tourism information with the travel experience.",
              ko: "응답자의 81.3%가 지역 관광 정보 부족을 주요 불편으로 꼽았고, 91명 중 71명(78%)이 서비스 콘셉트에 긍정적으로 반응했습니다. 이를 바탕으로 지역 관광 정보 제공과 여행 경험을 연결하는 서비스 방향의 가능성을 확인했습니다.",
            },
          },
          {
            title: { en: "Handling technical constraints in the map integration", ko: "지도 연동 과정의 기술적 제약 대응" },
            problem: {
              en: "Using the Kakao Maps SDK required app registration and approval, and rendering the map in the React Native environment had limits. The map integration could affect the whole development schedule.",
              ko: "카카오맵 SDK 사용을 위한 앱 등록 및 승인 절차가 필요했고, React Native 환경에서 지도 렌더링에 제약이 있었습니다. 지도 연동이 전체 개발 일정에 영향을 줄 가능성이 있었습니다.",
            },
            solution: {
              en: "I did the app registration and approval early in development to reduce the schedule risk. Instead of integrating the SDK directly in React Native, I chose a web-view-based map that could draw on my existing React experience, and connected the web view and the app with postMessage for passing data.",
              ko: "앱 등록 및 승인 절차를 개발 초기에 진행해 일정 리스크를 줄였습니다. React Native에서 SDK를 직접 연동하는 대신, 기존 React 개발 경험을 활용할 수 있는 웹뷰 기반 지도 구현을 선택했습니다. 웹뷰와 앱 간 데이터 전달은 postMessage로 연결했습니다.",
            },
            result: {
              en: "Without relying on a direct native SDK integration, I built map rendering, route display and place search inside the app through a web view.",
              ko: "네이티브 SDK 직접 연동에 의존하지 않고, 앱 내 웹뷰를 통해 지도 렌더링, 동선 표시, 장소 검색 기능을 구현했습니다.",
            },
          },
          {
            title: { en: "External API authentication policy and deployment constraints", ko: "외부 API 인증 정책과 배포 환경 제약 대응" },
            problem: {
              en: "Because of the IP-based authentication policy of the ODsay Server API, integrating the API from a Vercel serverless environment ran into limits.",
              ko: "ODsay Server API의 IP 기반 인증 정책으로 인해 Vercel 서버리스 환경에서 API 연동에 제약이 발생했습니다.",
            },
            solution: {
              en: "I reviewed the API's authentication policy and the network characteristics of the Vercel serverless environment, and checked whether the integration could work in the deployed environment. But I could not resolve the authentication constraint, so it was hard to use as an environment for real app testing.",
              ko: "API 인증 정책과 Vercel 서버리스 환경의 네트워크 특성을 검토하고, 배포 환경에서 연동할 수 있는지 확인했습니다. 그러나 인증 제약을 해결하지 못해 실제 앱 테스트 환경으로 활용하기 어려웠습니다.",
            },
            result: {
              en: "In the end we kept building features by developing and testing mainly against a local backend. I experienced why the compatibility between the deployment environment and an external API's authentication policy has to be checked at the very start of development.",
              ko: "최종적으로 로컬 백엔드를 중심으로 개발과 테스트를 하며 기능 구현을 이어갔습니다. 배포 환경과 외부 API 인증 정책의 호환성을 개발 초기 단계에서 검증해야 한다는 점을 경험했습니다.",
            },
          },
        ],
        details: [
          {
            label: { en: "Tech notes", ko: "기술 메모" },
            body: {
              en: "Built Kakao Maps as a React + Vite web view with lazy SDK loading, and bridged it to React Native through postMessage. Wrote FastAPI APIs for Kakao OAuth and places and improved the bookmark API, tested with pytest. Kakao login runs through a browser redirect to the backend callback, which exchanges the code and returns the service's own tokens to the app through a deep link.",
              ko: "카카오맵을 React + Vite 웹뷰로 만들어 SDK를 지연 로딩하고 postMessage로 React Native와 연결했습니다. 카카오 OAuth·장소 FastAPI API를 만들고 북마크 API를 개선했으며 pytest로 검증했습니다. 카카오 로그인은 브라우저 리다이렉트로 백엔드 callback이 인가 코드를 받아 토큰을 교환하고, 서비스 자체 토큰을 딥링크로 앱에 돌려주는 구조입니다.",
            },
          },
          {
            label: { en: "Features", ko: "핵심 기능" },
            body: {
              en: "Taste-based place recommendations (TourAPI) · score-based route recommendation · LLM-written reasons · Public transport guidance (ODsay API) · Map exploration with Kakao Maps · Missions and stamps that pull visitors to more local places.",
              ko: "취향 기반 장소 추천(TourAPI) · 점수 기반 여행 동선 추천 · LLM 추천 이유 생성 · 대중교통 안내(ODsay API) · 카카오맵 지도 탐색 · 지역 장소 방문을 이끄는 미션·스탬프.",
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
    tagline: {
      en: "Voice-guided smartphone help for seniors",
      ko: "시니어 음성 명령 스마트폰 안내 앱",
    },
    start: "2026-03",
    name: { en: "Ttokttok-i", ko: "똑똑이" },
    tone: "pink",
    background: {
      business: {
        en: "A project from a school startup club: an app that guides older adults who are unfamiliar with digital devices through using their smartphone by voice command.\n\nAs everyday services such as kiosks, mobile banking and online ticketing quickly moved to contact-free formats, access to services for older adults who are not used to digital environments became an important problem.\n\nAccording to KB Kookmin Card's analysis of senior spending, people aged 65 and over paid 86% of their spending in major categories offline (70% for those under 65). Yet their card spending grew 143% compared with 2019, far above the overall average increase of 34%.\nSource: KB Kookmin Card senior spending analysis (May 2025 – Apr 2026)\n\nBased on this change, we focused on helping seniors who are not used to digital environments avoid being left out of everyday spending and service use.",
        ko: "학교 창업동아리에서 진행한 프로젝트로, 디지털 기기 사용이 낯선 시니어가 음성 명령을 통해 스마트폰 사용법을 안내받는 앱입니다.\n\n키오스크, 모바일 뱅킹, 온라인 예매 등 일상 서비스가 빠르게 비대면으로 전환되면서 디지털 환경에 익숙하지 않은 고령층의 서비스 접근성이 중요한 문제로 떠올랐습니다.\n\nKB국민카드의 시니어 소비 분석에 따르면, 65세 이상은 주요 업종 이용금액의 86%를 오프라인에서 결제했습니다(65세 미만은 70%). 반면 이들의 카드 이용금액은 2019년 대비 143% 증가해 전체 평균 증가율인 34%를 크게 웃돌았습니다.\n출처: KB국민카드 시니어 소비 분석 (2025.5~2026.4)\n\n저희는 이러한 변화를 바탕으로 디지털 환경에 익숙하지 않은 시니어가 일상적인 소비와 서비스 이용에서 소외되지 않도록 돕는 문제에 주목했습니다.",
      },
      pain: {
        en: "Older adults who are not used to digital devices struggle with apps because of complicated screens and too much information.\n\n• Hard to find the next step: with many buttons and menus and icons whose meaning is not obvious, they don't know what to press next.\n• Hard to read and understand information: small text and long instructions are a burden to read and follow.\n• Hard to ask for help: it is awkward to keep asking family or staff, and if they can't solve it alone they sometimes give up using it.\n• Afraid of making a mistake: they hesitate to try new features for fear of paying by accident or not being able to go back a step.\n\nTo solve these problems, we designed an experience that reduces the burden of interpreting the screen and lets users ask by voice and be guided step by step to the next action.",
        ko: "디지털 기기 사용이 익숙하지 않은 고령층은 복잡한 화면과 많은 정보 때문에 앱을 사용하는 과정에서 어려움을 겪습니다.\n\n• 다음 행동을 찾기 어려움: 버튼과 메뉴가 많고 아이콘의 의미가 직관적이지 않아 다음에 무엇을 눌러야 할지 모릅니다.\n• 정보를 읽고 이해하기 어려움: 작은 글씨와 긴 안내문은 읽고 이해하는 데 부담이 됩니다.\n• 도움을 요청하기 어려움: 가족이나 직원에게 매번 묻기 어렵고, 혼자 해결하지 못하면 사용을 포기하기도 합니다.\n• 잘못 조작할까 봐 두려움: 잘못 누르면 결제되거나 이전 단계로 돌아갈 수 없을 것 같아 새로운 기능을 시도하기 망설입니다.\n\n이러한 문제를 해결하기 위해 화면을 직접 해석해야 하는 부담을 줄이고, 음성으로 질문하면 다음 행동을 단계별로 안내받을 수 있는 사용 경험을 구상했습니다.",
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
          en: "Mar 2026 – Present · Startup club · Planning & UI/UX",
          ko: "2026.03 – 현재 · 창업동아리 · 기획 · UI/UX",
        },
        summary: {
          en: "An app that guides older adults who are unfamiliar with digital devices through using their smartphone by voice command.\nI took part in planning the service with my teammates, and shaped the user flow and UI/UX so that older adults can understand and follow it easily.",
          ko: "디지털 기기 사용이 낯선 시니어가 음성 명령을 통해 스마트폰 사용법을 안내받는 앱입니다.\n팀원들과 함께 서비스 기획에 참여했으며, 시니어가 쉽게 이해하고 따라 할 수 있도록 사용자 흐름과 UI/UX를 구체화했습니다.",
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
            label: { en: "Design criteria", ko: "디자인 기준" },
            body: {
              en: 'Turned the vague feedback "busy" into user traits (presbyopia, lower contrast sensitivity, color vision differences, hand tremor) and set design criteria to match: contrast of at least 4.5:1, body text of at least 16sp, 60dp main buttons. Compared the contrast of three colour candidates (blue 6.4:1, deep teal 5.1:1) and unified the screens on the signature blue.',
              ko: "'정신없다'는 모호한 피드백을 노안, 대비 감도 저하, 색각 이상, 손 떨림 등 사용자 특성으로 구체화하고, 이에 맞춰 디자인 기준을 설정했습니다. 대비 4.5:1 이상, 본문 16sp 이상, 주요 버튼 60dp를 기준으로 삼았습니다. 색상 후보 3종의 대비 수치를 비교(블루 6.4:1, 딥 틸 5.1:1)해 시그니처 블루로 통일했습니다.",
            },
          },
        ],
      },
    },
  },
];

/** Which projects each version shows, in order. */
export const projectOrder: Record<Role, string[]> = {
  frontend: ["vsgg", "baeugo", "tripick", "planu", "fatepet"],
  pm: ["augu", "baeugo", "tripick", "planu", "uni-pass", "ttokttok", "vsgg"],
  problemSolver: ["augu", "baeugo", "vsgg", "tripick", "planu", "uni-pass", "ttokttok"],
  ai: ["collapia", "augu", "baeugo", "uni-pass", "tripick", "vsgg", "planu"],
};

/**
 * Featured projects per version. The home list shows only these by default, with a toggle for the rest.
 * Leave a version's list empty to show everything without a toggle.
 */
export const featured: Record<Role, string[]> = {
  frontend: ["vsgg", "baeugo", "tripick", "planu"],
  pm: ["augu", "baeugo", "tripick", "planu"],
  problemSolver: ["augu", "baeugo", "vsgg", "tripick", "planu"],
  ai: ["collapia", "augu", "baeugo", "uni-pass"],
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

/** Problem Solver shows the Tech PM view; AI shows its own view, or the frontend one when there is none. */
function viewFor(role: Role, project: Project): ProjectView | undefined {
  if (role === "problemSolver") return project.views.pm;
  if (role === "ai") return project.views.ai ?? project.views.frontend;
  return project.views[role];
}

export function findProject(
  role: Role,
  id: string,
): { project: Project; view: ProjectView } | null {
  if (!projectOrder[role].includes(id)) return null;
  const project = projects.find((p) => p.id === id);
  const view = project && viewFor(role, project);
  return project && view ? { project, view } : null;
}

export function projectsFor(
  role: Role,
): { project: Project; view: ProjectView }[] {
  return projectOrder[role].map((id) => {
    const project = projects.find((p) => p.id === id);
    const view = project && viewFor(role, project);
    if (!project || !view)
      throw new Error(`Project "${id}" has no ${role} view`);
    return { project, view };
  });
}
