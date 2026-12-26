import type { StrengthVisualKind } from "@/content/site";
import type { Lang } from "@/lib/i18n";
import { AiStrengthVisual } from "./AiStrengthVisual";

/**
 * Small mock UIs at the top of strength cards, drawn in HTML/CSS from real numbers.
 * Decorative: the card text says the same thing, so screen readers skip it.
 */
export function StrengthVisual({ kind, lang }: { kind: StrengthVisualKind; lang: Lang }) {
  if (kind === "workflow" || kind === "verify" || kind === "lock") return <AiStrengthVisual kind={kind} />;
  const ko = lang === "ko";
  return (
    <div className={`viz viz-${kind === "augu" ? "flow" : kind}`} aria-hidden="true">
      {kind === "vitals" && (
        <>
          <div className="viz-card gauge">
            <div className="ring" style={{ ["--p" as string]: 97 }}>
              <b>97</b>
            </div>
            <span className="cap-sm">Lighthouse</span>
          </div>
          <div className="viz-stack">
            <div className="viz-card metric">
              <span className="cap-sm">Largest Contentful Paint</span>
              <b className="ok">
                2.33<small>s</small>
              </b>
              <span className="bar">
                <i style={{ width: "56%" }} />
              </span>
              <span className="was">4.14s</span>
            </div>
            <div className="viz-card metric">
              <span className="cap-sm">First Load JS</span>
              <b className="ok">
                116<small>kB</small>
              </b>
              <span className="bar">
                <i style={{ width: "56%" }} />
              </span>
              <span className="was">206kB</span>
            </div>
          </div>
        </>
      )}

      {kind === "realtime" && (
        <>
          <div className="viz-card chat">
            <span className="day">{ko ? "오늘" : "Today"}</span>
            <span className="msg in">{ko ? "이번 주 언제 돼?" : "When works this week?"}</span>
            <span className="msg out">
              {ko ? "토요일 좋아" : "Saturday works"}
              <em>{ko ? "읽음" : "Read"}</em>
            </span>
            <span className="msg in img" />
            <span className="unread">2</span>
          </div>
          <div className="viz-card guard">
            <span className="cap-sm">Route guard</span>
            <span className="row ok">✓ 200</span>
            <span className="row ok">✓ 200</span>
            <span className="row no">✕ 403</span>
            <span className="cap-sm">{ko ? "역할 3개" : "3 roles"}</span>
          </div>
        </>
      )}

      {kind === "flow" && (
        <div className="viz-card flow">
          <div className="lane">
            <span className="node">React Native</span>
            <span className="link">
              <small>postMessage</small>⇄
            </span>
            <span className="node">Kakao Maps</span>
          </div>
          <div className="lane">
            <span className="node">Next.js</span>
            <span className="link">
              <small>API</small>→
            </span>
            <span className="node">REST API</span>
          </div>
        </div>
      )}

      {kind === "augu" && (
        <div className="viz-card flow aligned">
          <div className="lane">
            <span className="node">{ko ? "공개 계정 분석" : "Public-account analysis"}</span>
            <span className="link">
              <small>{ko ? "85명 · 2일" : "85 users · 2 days"}</small>→
            </span>
            <span className="node">{ko ? "사용자 피드백" : "User feedback"}</span>
          </div>
          <div className="lane">
            <span className="node">{ko ? "개인화 부족" : "Not personal enough"}</span>
            <span className="link">
              <small>{ko ? "재설계" : "Redesign"}</small>→
            </span>
            <span className="node pink">{ko ? "브랜드 가이드 · 점검" : "Brand guide · check"}</span>
          </div>
        </div>
      )}

      {kind === "scope" && (
        <>
          <div className="viz-stack tiers">
            <span className="tier on">✓ {ko ? "필수" : "Must-have"}</span>
            <span className="tier on pink">✓ {ko ? "핵심 차별화" : "Differentiator"}</span>
            <span className="tier later">{ko ? "고도화" : "Later"}</span>
          </div>
          <div className="viz-card tables">
            <span className="cap-sm">DB tables</span>
            <span className="was">37+</span>
            <b>28</b>
          </div>
        </>
      )}

      {kind === "board" && (
        <div className="viz-board">
          <span className="ticket">
            <em>QA</em>
            {ko ? "3차 · 시나리오 13개" : "3 rounds · 13 scenarios"}
          </span>
          <span className="ticket">
            <em>FE</em>
            <em className="be">BE</em>
            {ko ? "담당자별 이슈 배분" : "Issues by owner"}
          </span>
          <span className="ticket">
            <em>3</em>
            {ko ? "해결안 → 백엔드" : "options → backend"}
          </span>
        </div>
      )}
    </div>
  );
}
