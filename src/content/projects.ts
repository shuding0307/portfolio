import type { Role, Text } from "@/lib/i18n";

/**
 * Project data shared by /frontend and /pm.
 * Each project has a view per role: the frontend view tells the build story
 * (problem → solution → result), the PM view tells the decision story
 * (problem → what I did → result). Rich text: **bold**.
 * Unknown facts are marked `tbd` and shown as "To be added". Never invent numbers.
 */

export type Detail = { label: Text; body: Text; tbd?: boolean };

export type ProjectView = {
  when: Text;
  summary: Text;
  highlights: Text[];
  stack?: string;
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
        when: { en: "Sep 2026 – Present · Solo: planning, build, launch", ko: "2026.09 – 현재 · 1인 기획·개발·출시" },
        summary: {
          en: "I narrowed \"running Instagram is hard\" down to \"it's hard to find your own character among growing creators\", launched solo, and reworked the analysis after users said it wasn't personal enough.",
          ko: "\"인스타 운영이 어렵다\"를 \"늘어나는 크리에이터 사이에서 자기만의 캐릭터를 찾기 어렵다\"로 좁혀 혼자 출시했고, 개인화가 부족하다는 피드백을 받아 분석 방식을 고쳤습니다.",
        },
        highlights: [
          { en: "**394** visitors / 4 wks", ko: "4주 방문자 **394**명" },
          { en: "Excellence Award", ko: "우수상" },
        ],
        details: [
          {
            label: PROBLEM,
            body: {
              en: "Creators struggle to find their own character as the field grows.",
              ko: "늘어나는 크리에이터 사이에서 자기만의 캐릭터를 찾기 어렵습니다.",
            },
          },
          {
            label: DID,
            body: {
              en: "Launched to get real feedback, then changed the prompts to reflect each user's captions and speaking style when feedback said results weren't personal enough.",
              ko: "실제 피드백을 받기 위해 출시했고, \"개인화가 부족하다\"는 의견에 맞춰 사용자의 캡션과 영상 말투를 반영하도록 프롬프트를 고쳤습니다.",
            },
          },
          {
            label: RESULT,
            body: {
              en: "394 visitors in under 4 weeks, and an Excellence Award at the KNU AI·SW Startup Challenge Camp 2026.",
              ko: "4주 안에 방문자 394명, 2026 강원대 AI·SW 창업 챌린지 캠프 우수상.",
            },
          },
        ],
      },
    },
  },
  {
    id: "ai-cut-editor",
    name: "AI Cut Editor",
    tone: "navy",
    views: {
      frontend: {
        when: { en: "Oct 2026 · Solo", ko: "2026.10 · 개인 프로젝트" },
        summary: {
          en: "A web editor that detects silences and speech mistakes in a video, lets you review every cut before applying it, and exports MP4 and SRT.",
          ko: "영상의 무음 구간과 말실수를 찾아내고, 잘라낼 부분을 하나씩 확인한 뒤 MP4와 SRT로 내보내는 웹 편집기.",
        },
        highlights: [
          { en: "Target: **0** wrongly cut utterances", ko: "목표: 잘못 자른 발화 **0**" },
          { en: "Target: boundary error **≤ 100 ms**", ko: "목표: 경계 오차 **100ms 이하**" },
          { en: "Frame-snapped cuts", ko: "프레임 단위 컷" },
        ],
        stack: "Next.js · FastAPI · Redis/RQ · FFmpeg · Gemini",
        details: [
          {
            label: PROBLEM,
            body: {
              en: "Cutting silences and flubs by hand is slow, and timecodes generated by an LLM can be made up.",
              ko: "무음과 말실수를 손으로 자르면 오래 걸리고, LLM이 만든 타임코드는 지어낸 값일 수 있습니다.",
            },
          },
          {
            label: SOLUTION,
            body: {
              en: "Set measurable quality targets before building. Restricted the LLM to answering in word-index ranges so it cannot invent timecodes, and snapped every cut to frame boundaries to stop audio and video drifting apart.",
              ko: "만들기 전에 측정 가능한 품질 목표를 먼저 정했습니다. LLM은 단어 인덱스 범위로만 답하게 해서 타임코드를 지어낼 수 없게 했고, 모든 컷을 프레임 경계에 맞춰 소리와 영상이 점점 어긋나는 문제를 막았습니다.",
            },
          },
          {
            label: RESULT,
            tbd: true,
            body: {
              en: "To be added: whether the two targets were met.",
              ko: "추가 예정: 두 목표를 실제로 달성했는지.",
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
        when: { en: "Nov 2024 – Jun 2025 · Team Lead & Frontend", ko: "2024.11 – 2025.06 · 팀장 · 프론트엔드" },
        summary: {
          en: "Group scheduling app. Led product planning, built real-time group chat with STOMP and SockJS, and implemented multi-page schedule creation and editing with Zustand.",
          ko: "친구 약속, 모임, 팀플 일정을 함께 조율하는 앱. 기획을 리드하고, STOMP·SockJS로 실시간 그룹 채팅을 만들고, Zustand로 여러 단계의 일정 생성·수정 흐름을 구현했습니다.",
        },
        highlights: [
          { en: "Read receipts", ko: "읽음 처리" },
          { en: "Unread counts", ko: "안 읽은 사람 수" },
          { en: "Image sharing", ko: "이미지 전송" },
        ],
        stack: "React · TypeScript · React Query · Zustand · STOMP",
        details: [
          {
            label: PROBLEM,
            body: {
              en: "Friends and teams needed to agree on plans together, in real time.",
              ko: "친구, 모임, 팀이 일정을 실시간으로 함께 정할 방법이 필요했습니다.",
            },
          },
          {
            label: SOLUTION,
            body: {
              en: "Built group chat over STOMP and SockJS with date-grouped messages, read receipts, live unread counts and image sending, plus multi-step schedule forms with Zustand.",
              ko: "STOMP·SockJS로 날짜별 메시지 묶음, 읽음 처리, 실시간 안 읽은 사람 수, 이미지 전송을 갖춘 그룹 채팅을 만들고, Zustand로 여러 단계의 일정 폼을 구현했습니다.",
            },
          },
          {
            label: RESULT,
            body: {
              en: "Shipped real-time group chat while leading product planning and task allocation as team lead.",
              ko: "팀장으로 기획과 업무 분배를 이끌면서 실시간 그룹 채팅을 완성했습니다.",
            },
          },
        ],
      },
      pm: {
        when: { en: "Nov 2024 – Jun 2025 · Planning, team lead, frontend", ko: "2024.11 – 2025.06 · 기획 · 팀장 · 프론트엔드" },
        summary: {
          en: "Existing scheduling tools only let you pick days of the week and times, but friends and study groups needed to find which days in a month worked. I defined that as the core problem, wrote the requirements and storyboards, and led the team.",
          ko: "기존 일정 조율 서비스는 요일과 시간만 고를 수 있었지만, 친구 약속이나 조별 모임에 필요한 건 \"이번 달 중 며칠이 되는지\"였습니다. 이를 핵심 문제로 정의하고, 요구사항과 스토리보드를 만들고, 팀을 이끌었습니다.",
        },
        highlights: [
          { en: "Problem definition", ko: "문제 정의" },
          { en: "Tradeoff proposals", ko: "트레이드오프 제안" },
          { en: "Team lead", ko: "팀장" },
        ],
        details: [
          {
            label: PROBLEM,
            body: {
              en: "Weekly day-and-time pickers can't answer which days this month work for everyone.",
              ko: "주 단위 요일·시간 선택으로는 \"이번 달 중 다 같이 되는 날\"을 찾기 어려웠습니다.",
            },
          },
          {
            label: DID,
            body: {
              en: "Made wireframes, requirements and storyboards and split the work. Took decisions to the team with the current state, a proposal and a reason: a localStorage token now with a planned move to HttpOnly cookies, opening the chat socket only when entering a chat room, and widening the layout from a fixed 390px to 390–430px.",
              ko: "와이어프레임, 요구사항 정의, 스토리보드를 만들고 업무를 나눴습니다. 갈리는 결정은 현재 상태, 제안, 이유를 묶어 팀에 올렸습니다. 로그인 상태는 우선 로컬스토리지 토큰으로 가고 이후 HttpOnly 쿠키로 옮기는 단계적 계획을 세웠고, 채팅 소켓은 채팅방에 들어갈 때만 연결하고, 화면 폭은 390px 고정에서 390~430px로 넓혔습니다.",
            },
          },
          {
            label: RESULT,
            body: {
              en: "Shipped real-time group chat with read receipts and unread counts, and multi-step schedule creation.",
              ko: "읽음 처리와 안 읽은 사람 수를 갖춘 실시간 그룹 채팅과 다단계 일정 생성을 완성했습니다.",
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
        wide: true,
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
    id: "douzone",
    name: { en: "Douzone Bizon", ko: "더존비즈온" },
    tone: "navy",
    views: {
      pm: {
        when: { en: "Sep – Nov 2026 · Web Engineer Intern", ko: "2026.09 – 2026.11 · 웹 엔지니어 인턴" },
        summary: {
          en: "BAEUGO, a short-form learning platform for working professionals. The plan had far more features than the timeline allowed, so I split them into three tiers (must-have, core differentiator, later) and cut the database schema to match, from at least 37 tables to 28.",
          ko: "(예비) 직장인 대상 숏폼 학습 플랫폼 BAEUGO(배우고). 개발 기간에 비해 기획된 기능이 너무 많아서 필수, 핵심 차별화, 고도화 세 단계로 나누고, DB 스키마도 그 범위에 맞춰 최소 37개에서 28개 테이블로 줄였습니다.",
        },
        highlights: [
          { en: "**3**-tier MVP scope", ko: "MVP **3**단계 범위" },
          { en: "Tables **37+ → 28**", ko: "테이블 **37개+ → 28개**" },
          { en: "Signed-URL proposal", ko: "signed URL 제안" },
          { en: "RBAC for 3 roles", ko: "3가지 역할 권한" },
        ],
        details: [
          {
            label: PROBLEM,
            body: {
              en: "The planned feature set was too large for the development period.",
              ko: "개발 기간에 비해 기획된 기능이 너무 많았습니다.",
            },
          },
          {
            label: { en: "Must-have", ko: "필수" },
            body: {
              en: "What the mentor required: mock login, instructor content upload, short-form playback, view counts and likes.",
              ko: "멘토가 요구한 기능: 목업 로그인, 강사 콘텐츠 등록, 숏폼 재생, 조회수, 좋아요.",
            },
          },
          {
            label: { en: "Core", ko: "핵심 차별화" },
            body: {
              en: "What makes the service ours: video → quiz → grading and explanation → saved mistakes → re-quiz. Instructors enter quizzes by hand for now instead of AI generation, which keeps the core value and cuts the build cost.",
              ko: "우리 서비스만의 기능: 영상 → 퀴즈 → 채점·해설 → 오답 저장 → 재출제. 퀴즈는 AI로 생성하는 대신 우선 강사가 직접 입력하게 해서, 핵심 가치는 지키면서 구현 부담을 줄였습니다.",
            },
          },
          {
            label: { en: "Later", ko: "고도화" },
            body: {
              en: "Kept in the plan only: AI script extraction and quiz generation, daily learning goals, notes and highlights, payments, analytics.",
              ko: "기획서에만 남긴 기능: AI 대본 추출·퀴즈 생성, 하루 학습 목표, 메모·하이라이트, 결제, 통계.",
            },
          },
          {
            label: { en: "Schema", ko: "스키마" },
            body: {
              en: "Course versioning wasn't needed yet, so course_versions was merged into courses and a course being edited is marked with status EDITING. The separate instructor certification file table went into the instructor profile, and created_at was dropped from the learner_topic_interests and instructor_topics link tables.",
              ko: "강좌 버전 관리는 초기에 꼭 필요하지 않다고 보고 course_versions를 courses로 합쳐, 수정 중인 강좌는 status를 EDITING으로 두는 방식으로 바꿨습니다. 따로 있던 강사 인증 파일 테이블은 강사 프로필로 합쳤고, learner_topic_interests와 instructor_topics 연결 테이블에서는 created_at을 뺐습니다.",
            },
          },
          {
            label: { en: "Video", ko: "영상 재생" },
            body: {
              en: "Protected videos failed with 401/403 because video requests can't carry an auth header. I took three options to the backend developer with their tradeoffs: cookies (natural, but login logic and CORS must change), a token in the URL (simple, but it ends up in logs) and signed URLs (one more API, but valid for only a few minutes). I recommended signed URLs and finished the frontend integration.",
              ko: "보호된 강의 영상이 401/403으로 재생되지 않았는데, 영상 요청에는 인증 헤더를 붙일 수 없다는 게 원인이었습니다. 백엔드 담당자에게 세 가지 방법을 장단점과 함께 정리해 제안했습니다. 쿠키는 자연스럽지만 로그인 로직과 CORS를 고쳐야 하고, 주소에 토큰을 붙이면 간단하지만 로그에 남고, signed URL은 API가 하나 더 필요하지만 몇 분만 유효해 가장 안전합니다. signed URL을 추천했고 프론트 연동까지 마무리했습니다.",
            },
          },
          {
            label: RESULT,
            body: {
              en: "The schema went from at least 37 tables to 28, and protected videos play through signed URLs.",
              ko: "DB 테이블이 최소 37개에서 28개로 줄었고, 보호된 영상은 signed URL로 재생됩니다.",
            },
          },
        ],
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
        when: { en: "Apr – Jun 2026 · Full-stack", ko: "2026.04 – 2026.06 · 풀스택" },
        summary: {
          en: "A travel app for regions facing population decline. A 91-person survey showed the biggest reason people skip these regions is a lack of local information, followed by worries about transport. That set the core problem.",
          ko: "소멸 위기 지역 여행 추천 앱. 91명 설문에서 사람들이 이 지역을 찾지 않는 가장 큰 이유는 지역 정보 부족, 그다음은 교통 불편 우려였고, 이것이 핵심 문제가 됐습니다.",
        },
        highlights: [
          { en: "**91** surveyed", ko: "설문 **91**명" },
          { en: "Mission system", ko: "미션 시스템" },
          { en: "WebView bridge", ko: "WebView 브릿지" },
        ],
        details: [
          {
            label: PROBLEM,
            body: {
              en: "People avoided shrinking regions mainly because they lacked local information, then because of transport worries.",
              ko: "사람들이 소멸 위기 지역을 찾지 않는 가장 큰 이유는 지역 정보 부족, 그다음은 교통 불편 우려였습니다.",
            },
          },
          {
            label: DID,
            body: {
              en: "Designed local information, route recommendations and transport guidance, plus a mission system that turns recommendations into actual visits. Kakao Maps doesn't render in React Native, so I built the map as a React web view connected through postMessage, and wrote FastAPI APIs with pytest.",
              ko: "지역 정보, 동선 추천, 교통 안내를 설계하고, 추천이 실제 방문으로 이어지도록 미션 시스템을 넣었습니다. 카카오맵이 React Native에서 바로 렌더링되지 않아 React 웹뷰로 지도를 만들고 postMessage로 연결했으며, FastAPI API와 pytest도 작성했습니다.",
            },
          },
          {
            label: RESULT,
            tbd: true,
            body: {
              en: "To be added: awards or usage numbers, if any.",
              ko: "추가 예정: 수상이나 사용자 수가 있다면.",
            },
          },
        ],
      },
    },
  },
];

/** Which projects each version shows, in order. */
export const projectOrder: Record<Role, string[]> = {
  frontend: ["vsgg", "augu", "ai-cut-editor", "planu", "fatepet"],
  pm: ["douzone", "graduation", "planu", "tripick", "vsgg", "augu"],
};

export function projectsFor(role: Role): { project: Project; view: ProjectView }[] {
  return projectOrder[role].map((id) => {
    const project = projects.find((p) => p.id === id);
    const view = project?.views[role];
    if (!project || !view) throw new Error(`Project "${id}" has no ${role} view`);
    return { project, view };
  });
}
