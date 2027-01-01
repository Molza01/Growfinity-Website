"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import s from "./Header.module.css";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";

export function Header() {
  const path = usePathname();
  const activeHref = siteConfig.navigation.find(({ href }) =>
    path === href || (href !== "/" && path.startsWith(href + "/"))
  )?.href;
  const [preview, setPreview] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const returnToPageStart = (href: string) => {
    if (href === path) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  };

  useEffect(() => {
    const syncScrollState = () => setScrolled(window.scrollY > 24);
    syncScrollState();
    window.addEventListener("scroll", syncScrollState, { passive: true });
    return () => window.removeEventListener("scroll", syncScrollState);
  }, []);

  const highlighted = preview ?? activeHref;
  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const position = () => {
      const item = Array.from(nav.querySelectorAll("a")).find(link => link.pathname === highlighted);
      if (!item || !item.offsetWidth) {
        nav.removeAttribute("data-highlight");
        return;
      }
      nav.style.setProperty("--offset", item.offsetLeft + "px");
      nav.style.setProperty("--width", item.offsetWidth + "px");
      nav.dataset.highlight = "";
    };
    position();
    const observer = new ResizeObserver(position);
    observer.observe(nav);
    nav.querySelectorAll("a").forEach(link => observer.observe(link));
    return () => observer.disconnect();
  }, [highlighted]);

  useEffect(() => {
    if (!open) {
      lastFocusRef.current?.focus({ preventScroll: true });
      lastFocusRef.current = null;
      return;
    }
    lastFocusRef.current = menuToggleRef.current;
    const focusFrame = requestAnimationFrame(() => firstMobileLinkRef.current?.focus({ preventScroll: true }));
    const desktop = window.matchMedia("(width > 800px)");
    const closeOnResize = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", closeOnResize);
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    const keepFocusInsideMenu = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const menu = headerRef.current;
      const focusable = menu ? Array.from(menu.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")) : [];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("keydown", keepFocusInsideMenu);
    return () => {
      cancelAnimationFrame(focusFrame);
      desktop.removeEventListener("change", closeOnResize);
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("keydown", keepFocusInsideMenu);
    };
  }, [open]);

  return (
    <header ref={headerRef} className={`site-header ${s.header}`} data-scrolled={scrolled} data-open={open}>
      <div className={s.shade} aria-hidden="true" onClick={() => setOpen(false)} />
      <div className={s.bar}>
        <Link className={s.brand} href="/" aria-label="Growfinity Digital Solutions home" onClick={() => setOpen(false)} onNavigate={() => returnToPageStart("/")}>
          <Image src="/images/brand/growfinity-logo-trimmed.png" alt="Growfinity Digital Solutions" width={710} height={165} sizes="161px" preload />
        </Link>
        <nav className={s.links} ref={navRef} aria-label="Main navigation"
          onPointerLeave={() => setPreview(null)} onBlur={() => setPreview(null)}>
          {siteConfig.navigation.map(({ label, href }) => (
            <Link key={href} href={href} prefetch={false} aria-current={activeHref === href ? "page" : undefined} onNavigate={() => returnToPageStart(href)}
              onPointerEnter={event => { if (event.pointerType === "mouse") setPreview(href); }}
              onFocus={() => setPreview(href)} onClick={() => setPreview(null)}>
              {label}
            </Link>
          ))}
        </nav>
        <Link className={s.talk} href="/contact" onClick={() => setOpen(false)} onNavigate={() => returnToPageStart("/contact")}>
          Let&apos;s Talk
          <span aria-hidden="true"><ArrowUpRight size={18} /><ArrowUpRight size={18} /></span>
        </Link>
        <button ref={menuToggleRef} className={s.toggle} type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(value => !value)}>
          <span /><span />
        </button>
      </div>
      <nav id="mobile-navigation" className={s.menu} aria-label="Mobile navigation" inert={!open}>
        {siteConfig.navigation.map(({ label, href }, index) => (
          <Link key={href} ref={index === 0 ? firstMobileLinkRef : undefined} href={href} prefetch={false}
            aria-current={activeHref === href ? "page" : undefined} onClick={() => setOpen(false)} onNavigate={() => returnToPageStart(href)}>
            {label}<ArrowUpRight size={22} aria-hidden />
          </Link>
        ))}
      </nav>
    </header>
  );
}
