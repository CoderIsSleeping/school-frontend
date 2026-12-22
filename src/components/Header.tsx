"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV, SCHOOL } from "@/lib/site";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !nav.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  const current = (href?: string) => (href === path ? "page" : undefined);

  return (
    <header className="site-header">
      <Link href="/" className="brand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/photos/logo.webp" width={320} height={320} alt="" />
        <span>{SCHOOL.name}</span>
      </Link>

      <nav className="desk-nav" aria-label="Main" ref={nav}>
        <ul>
          {NAV.map((item) =>
            item.children ? (
              <li key={item.label} onMouseEnter={() => setOpen(item.label)} onMouseLeave={() => setOpen(null)}>
                <button
                  type="button"
                  aria-expanded={open === item.label}
                  data-current={item.children.some((c) => c.href === path)}
                  onClick={() => setOpen(item.label)}
                  onKeyDown={(e) => {
                    if ((e.key === "Enter" || e.key === " ") && open === item.label) {
                      e.preventDefault();
                      setOpen(null);
                    }
                  }}
                >
                  {item.label}
                  <svg viewBox="0 0 10 6" aria-hidden="true">
                    <path d="M1 1l4 4 4-4" />
                  </svg>
                </button>
                <ul className="drop" data-open={open === item.label}>
                  {item.children.map((c) => (
                    <li key={c.href}>
                      <Link href={c.href} aria-current={current(c.href)} onClick={() => setOpen(null)}>
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={item.label}>
                <Link href={item.href!} aria-current={current(item.href)}>
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>
      </nav>

      <button type="button" className="menu-button" onClick={() => menu.current?.showModal()}>
        Menu
      </button>
      <dialog className="mobile-menu" ref={menu} aria-label="Menu">
        <button type="button" className="menu-button" onClick={() => menu.current?.close()}>
          Close
        </button>
        <nav aria-label="Mobile">
          {NAV.map((item) => (
            <div key={item.label} className="mobile-group">
              {item.href ? (
                <Link href={item.href} aria-current={current(item.href)} onClick={() => menu.current?.close()}>
                  {item.label}
                </Link>
              ) : (
                <>
                  <p>{item.label}</p>
                  {item.children!.map((c) => (
                    <Link key={c.href} href={c.href} aria-current={current(c.href)} onClick={() => menu.current?.close()}>
                      {c.label}
                    </Link>
                  ))}
                </>
              )}
            </div>
          ))}
        </nav>
      </dialog>
    </header>
  );
}
