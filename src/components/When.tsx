import { splitWhen } from "@/lib/when";

/** Period on top, role and other notes below, with an optional small logo after them. */
export function When({ text, logo }: { text: string; logo?: { src: string; alt: string; width: number; height: number } }) {
  const { date, rest } = splitWhen(text);
  return (
    <span className="when">
      <span className="when-date">{date}</span>
      {(rest || logo) && (
        <span className="when-rest">
          {rest}
          {logo && (
            // eslint-disable-next-line @next/next/no-img-element -- small static logo
            <img className="when-logo" src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} />
          )}
        </span>
      )}
    </span>
  );
}
