import { Fragment } from "react";

/** Renders **bold** as <b> and ==highlight== as <span class="hl">. No HTML is parsed. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|==[^=]+==)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) return <b key={i}>{part.slice(2, -2)}</b>;
        if (part.startsWith("==") && part.endsWith("==")) return <span key={i} className="hl">{part.slice(2, -2)}</span>;
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

/** Plain text with the markup removed, for metadata. */
export function plain(text: string): string {
  return text.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/==([^=]+)==/g, "$1");
}
