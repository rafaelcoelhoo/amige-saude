export const cx = (...names: (string | false | null | undefined)[]) => names.filter(Boolean).join(" ");

export type Classes<K extends string> = Partial<Record<K, string>>;
