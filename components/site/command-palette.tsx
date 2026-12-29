"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { toggleTheme, useTheme } from "@/lib/theme";

type Item = { label: string; href: string; key: string };

const bootAll = [
  { t: "booting krisantha.sh", ok: "" },
  { t: "loading live projects ......", ok: "5 found" },
  { t: "checking servers ...........", ok: "online" },
  { t: "rendering portfolio ........", ok: "ready" },
];

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Ctrl/⌘K quick menu: native modal <dialog> with a focus trap and focus restore. */
export function CommandPalette({ items, email, cvHref }: { items: Item[]; email: string; cvHref: string | null }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const timers = useRef<number[]>([]);
  const [mac, setMac] = useState(false);
  const [copied, setCopied] = useState(false);
  const [boot, setBoot] = useState<"off" | "on" | "leave">("off");
  const [bootN, setBootN] = useState(0);
  const theme = useTheme();

  const open = useCallback(() => {
    const d = dlg.current;
    if (!d || d.open) return;
    opener.current = document.activeElement as HTMLElement | null;
    setCopied(false);
    d.showModal();
    d.querySelector<HTMLElement>(".pal-list .palitem")?.focus();
  }, []);

  const close = useCallback(() => dlg.current?.close(), []);

  useEffect(() => {
    setMac(/Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent));
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dlg.current?.open) close();
        else open();
      }
    };
    const d = dlg.current;
    const onClose = () => {
      const el = opener.current;
      opener.current = null;
      if (el && document.contains(el)) el.focus();
    };
    window.addEventListener("keydown", onKey);
    d?.addEventListener("close", onClose);
    const t = timers.current;
    return () => {
      window.removeEventListener("keydown", onKey);
      d?.removeEventListener("close", onClose);
      t.forEach(clearTimeout);
    };
  }, [open, close]);

  const trap = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (e.key !== "Tab" || !dlg.current) return;
    const els = Array.from(dlg.current.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (!els.length) return;
    const first = els[0];
    const last = els[els.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      /* clipboard blocked: label still confirms the address below */
    }
    setCopied(true);
  };

  const playBoot = () => {
    close();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setBoot("on");
    setBootN(0);
    [1, 2, 3, 4].forEach((n, i) => timers.current.push(window.setTimeout(() => setBootN(n), 260 * (i + 1))));
    timers.current.push(window.setTimeout(() => setBoot("leave"), 1450));
    timers.current.push(window.setTimeout(() => setBoot("off"), 2000));
  };

  const other = theme === "dark" ? "light" : "dark";

  return (
    <>
      <button type="button" className="btnx sm kbd" aria-label="Open quick menu" aria-haspopup="dialog" onClick={open}>
        <span className="kbd-desk">{mac ? "⌘K" : "Ctrl K"}</span>
        <span className="kbd-touch">Menu</span>
      </button>

      <dialog
        ref={dlg}
        className="pal"
        aria-label="Quick menu"
        onKeyDown={trap}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="pal-head">
          <span className="mono muted" style={{ fontSize: 13 }}>
            Jump to…
          </span>
          <button type="button" className="btnx sm" aria-label="Close menu" onClick={close} style={{ fontSize: 12 }}>
            Esc
          </button>
        </div>
        <nav className="pal-list" aria-label="Quick menu links">
          {items.map((it) => (
            <a key={it.href} className="palitem" href={it.href} onClick={close}>
              <span>{it.label}</span>
              <span className="mono">{it.key}</span>
            </a>
          ))}
          <div className="pal-sep" role="separator" />
          <button type="button" className="palitem" onClick={copyEmail}>
            <span>{copied ? `Copied ✓ ${email}` : "Copy email address"}</span>
            <span className="mono">email</span>
          </button>
          {cvHref && (
            <a className="palitem" href={cvHref}>
              <span>Download CV</span>
              <span className="mono">pdf</span>
            </a>
          )}
          <button type="button" className="palitem" onClick={toggleTheme}>
            <span>Switch to {other} theme</span>
            <span className="mono">theme</span>
          </button>
          <button type="button" className="palitem" onClick={playBoot}>
            <span>Replay intro</span>
            <span className="mono">fun</span>
          </button>
        </nav>
      </dialog>

      {boot !== "off" && (
        <div className={`boot${boot === "leave" ? " leave" : ""}`} role="status" aria-label="Loading">
          <div className="boot-box">
            {bootAll.slice(0, bootN).map((b) => (
              <div key={b.t} className="ln">
                <span className="ac">&gt;</span> {b.t} <span style={{ color: "var(--ok)" }}>{b.ok}</span>
              </div>
            ))}
            <div className="boot-bar">
              <div style={{ width: `${bootN * 25}%` }} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
