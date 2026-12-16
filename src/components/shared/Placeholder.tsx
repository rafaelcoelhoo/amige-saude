import { isPlaceholder } from "@/content/placeholders";

/** Mostra o valor, ou um indicador "Por definir" quando o valor é um placeholder. */
export function Value({ value, className }: { value: string; className?: string }) {
  return isPlaceholder(value) ? <span className="ph-tag">{value}</span> : <span className={className}>{value}</span>;
}
