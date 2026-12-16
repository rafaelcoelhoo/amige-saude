"use client";

import { useEffect, useState } from "react";
import type { Classes } from "./cx";

type Status = "idle" | "copied" | "error";

async function copyText(text: string) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand("copy");
  area.remove();
  if (!ok) throw new Error("copy failed");
}

/** Botão para copiar o IBAN, com feedback visual e anúncio para tecnologias de apoio (role="status"). */
export function CopyIban({ iban, classes = {} }: { iban: string; classes?: Classes<"button" | "status"> }) {
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const t = setTimeout(() => setStatus("idle"), 4000);
    return () => clearTimeout(t);
  }, [status]);

  const onCopy = async () => {
    try {
      await copyText(iban.replace(/\s+/g, " ").trim());
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <button type="button" className={classes.button} onClick={onCopy} data-status={status}>
        {status === "copied" ? (
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="m3 9.5 4 4 8-9" stroke="currentColor" strokeWidth="2" />
          </svg>
        ) : (
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none">
            <rect x="6" y="6" width="9" height="9" stroke="currentColor" strokeWidth="1.6" />
            <path d="M12 3H3v9" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        )}
        {status === "copied" ? "IBAN copiado" : "Copiar IBAN"}
      </button>
      <span role="status" className={classes.status} data-status={status}>
        {status === "copied" && "O IBAN foi copiado para a área de transferência."}
        {status === "error" && "Não foi possível copiar. Selecione e copie o IBAN manualmente."}
      </span>
    </>
  );
}
