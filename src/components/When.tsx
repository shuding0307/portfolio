import { splitWhen } from "@/lib/when";

/** Period on top, role and other notes below. */
export function When({ text }: { text: string }) {
  const { date, rest } = splitWhen(text);
  return (
    <span className="when">
      <span className="when-date">{date}</span>
      {rest && <span className="when-rest">{rest}</span>}
    </span>
  );
}
