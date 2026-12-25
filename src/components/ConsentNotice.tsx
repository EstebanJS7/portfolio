"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gaId, reopenNotice, saveChoice, useChoice, useReopened } from "@/consent";

/** Small notice, not a dialog: the page stays usable while it is open. */
export function ConsentNotice() {
  const choice = useChoice();
  const reopened = useReopened();
  const ref = useRef<HTMLElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  // Opened from the footer: move the focus here, and give it back after the answer.
  useEffect(() => {
    if (!reopened) return;
    opener.current = document.activeElement as HTMLElement | null;
    ref.current?.focus();
  }, [reopened]);

  // `undefined` is the server and the first render: the notice is there from the first paint.
  if (!gaId || (choice && !reopened)) return null;

  const answer = (value: "granted" | "denied") => {
    saveChoice(value);
    opener.current?.focus();
    opener.current = null;
  };

  return (
    <section className={`v2 consent${reopened ? " is-reopened" : ""}`} aria-label="Aviso de medición" tabIndex={-1} ref={ref}>
      <p>
        ¿Me dejás medir las visitas con Google Analytics? Usa cookies.{" "}
        <Link href="/privacidad">Qué se mide</Link>
      </p>
      <div className="consent-actions">
        <button type="button" onClick={() => answer("denied")}>
          Rechazar
        </button>
        <button type="button" onClick={() => answer("granted")}>
          Aceptar
        </button>
      </div>
    </section>
  );
}

/** Lets the visitor change the answer at any time. */
export function ConsentLink({ className = "" }: { className?: string }) {
  if (!gaId) return null;
  return (
    <button type="button" className={`consent-link ${className}`} onClick={reopenNotice}>
      Cambiar cookies
    </button>
  );
}
