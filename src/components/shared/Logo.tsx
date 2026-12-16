import Image from "next/image";
import { logo } from "@/content/site";

/** Logótipo oficial, sem alterações. Em fundos escuros deve ser colocado sobre uma área branca. */
export function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src={logo.src}
      width={logo.width}
      height={logo.height}
      alt={logo.alt}
      className={className}
      priority={priority}
    />
  );
}
