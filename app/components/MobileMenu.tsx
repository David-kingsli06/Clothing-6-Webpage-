"use client";

import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { label: "Shop", href: "#collection" },
  { label: "Collections", href: "#collection" },
  { label: "Lookbook", href: "#lookbook" },
  { label: "About", href: "#about" },
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const triggerEl = triggerRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }

      if (e.key === "Tab" && overlayRef.current) {
        const focusable = Array.from(
          overlayRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      triggerEl?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-nav-overlay"
        className="sm:hidden min-h-[44px] px-4 rounded-full border border-white/80 text-[15px] text-white inline-flex items-center justify-center btn-press focus-ring"
      >
        Menu
      </button>

      {open && (
        <div
          id="mobile-nav-overlay"
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 bg-[#0f0f0f] text-white flex flex-col justify-between p-6"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-[32px] leading-none tracking-tight inline-flex items-start">
              ORREL
              <span className="font-sans text-[12px] ml-0.5 mt-0.5">®</span>
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              className="min-h-[44px] px-4 rounded-full border border-white/80 text-[15px] text-white inline-flex items-center justify-center btn-press focus-ring"
            >
              Close
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-extrabold text-[40px] uppercase tracking-[-0.04em] leading-none text-white hover:text-[#a3a3a3] transition-colors py-1 focus-ring"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-between text-[14px] text-[#a3a3a3] border-t border-[#262626] pt-5">
            <span>New York City</span>
            <span>© 2026 Maison Orrel</span>
          </div>
        </div>
      )}
    </>
  );
}
