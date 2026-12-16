import { event } from "@/content/event";

/** Nome do evento com as reticências da identidade (decorativas, ignoradas por leitores de ecrã). */
export function EventName({ dotsClassName }: { dotsClassName?: string }) {
  return (
    <>
      {event.name}
      <span className={dotsClassName} aria-hidden="true">
        {event.nameSuffix}
      </span>
    </>
  );
}
