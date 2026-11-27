import { Fragment } from "react";

/**
 * Renders **bold** as <b>, ==highlight== as <span class="hl"> (pink text with underline),
 * ^^pink^^ as <span class="pk"> (pink text only) and __underline__ as <span class="ul"> (underline only).
 * No HTML is parsed.
 */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|==[^=]+==|\^\^[^^]+\^\^|__[^_]+__)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) return <b key={i}>{part.slice(2, -2)}</b>;
        if (part.startsWith("==") && part.endsWith("==")) return <span key={i} className="hl">{part.slice(2, -2)}</span>;
        if (part.startsWith("^^") && part.endsWith("^^")) return <span key={i} className="pk">{part.slice(2, -2)}</span>;
        if (part.startsWith("__") && part.endsWith("__")) return <span key={i} className="ul">{part.slice(2, -2)}</span>;
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

/** Plain text with the markup removed, for metadata. */
export function plain(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/==([^=]+)==/g, "$1")
    .replace(/\^\^([^^]+)\^\^/g, "$1")
    .replace(/__([^_]+)__/g, "$1");
}
