"use client";

import { useEffect, useRef, useState } from "react";

type View = "desktop" | "phone";

/**
 * Project showcase: a browser window with a phone overlapping it, both drawn in CSS.
 * Either frame opens a full-resolution view in a modal dialog.
 * To swap a screenshot, replace all four files in public/img/projects/:
 * <slug>-desktop.webp (1440×900), <slug>-desktop-full.webp (2880×1800),
 * <slug>-phone.webp (585×1266) and <slug>-phone-full.webp (1170×2532).
 */
export function Shot({
  slug,
  name,
  url,
  desktopAlt,
  phoneAlt,
  winClass,
}: {
  slug: string;
  name: string;
  url: string;
  desktopAlt: string;
  phoneAlt: string;
  winClass?: string;
}) {
  const [view, setView] = useState<View | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!view) return;
    dialog.current?.showModal();
    document.documentElement.classList.add("lb-lock");
    return () => document.documentElement.classList.remove("lb-lock");
  }, [view]);

  const zoom = (v: View) => (
    <button
      type="button"
      className="zoom"
      aria-haspopup="dialog"
      aria-label={`Enlarge ${name} ${v} screenshot`}
      onClick={(e) => {
        trigger.current = e.currentTarget;
        setView(v);
      }}
    >
      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" />
      </svg>
    </button>
  );

  // Runs for the close button, the backdrop and Esc alike.
  const closed = () => {
    setView(null);
    trigger.current?.focus({ preventScroll: true });
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <div className="shot hov">
        <div className={winClass ? `win ${winClass}` : "win"}>
          <div className="win-bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span className="win-url">{url}</span>
          </div>
          {/* Plain img: the static export serves files as they are (images.unoptimized). */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/img/projects/${slug}-desktop.webp`} alt={desktopAlt} width={1440} height={900} loading="lazy" decoding="async" />
          {zoom("desktop")}
        </div>
        <div className="phone">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/img/projects/${slug}-phone.webp`} alt={phoneAlt} width={585} height={1266} loading="lazy" decoding="async" />
          {zoom("phone")}
        </div>
      </div>
      <dialog
        ref={dialog}
        // Prefixed: a bare "phone" class would pick up the phone frame styles.
        className={view ? `lb lb-${view}` : "lb"}
        aria-label={`${name} ${view ?? ""} screenshot`}
        onClose={closed}
        // The panel fills the dialog box, so a click on the dialog itself is a backdrop click.
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {view && (
          <div className="lb-panel">
            <div className="lb-head">
              <span className="lb-title">
                {name} · {view}
              </span>
              <button type="button" className="lb-close" onClick={close} autoFocus>
                Close
              </button>
            </div>
            <div className="lb-scroll" tabIndex={0} role="group" aria-label="Screenshot, scroll to pan">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/img/projects/${slug}-${view}-full.webp`}
                alt={view === "desktop" ? desktopAlt : phoneAlt}
                width={view === "desktop" ? 2880 : 1170}
                height={view === "desktop" ? 1800 : 2532}
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
