"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import s from "./Header.module.css";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";

export function Header() {
  const path = usePathname();
  const home = path === "/";
  const blog = path === "/blog" || path.startsWith("/blog/");
  const destination = (hash: string) => home || hash.startsWith("/") ? hash : "/" + hash;
  const [preview, setPreview] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState(home ? "#home" : blog ? "/blog" : "");
  const [scrolled, setScrolled] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let scheduled = false;
    const syncScrollState = () => {
      scheduled = false;
      setScrolled(window.scrollY > 24);
      const anchor = Math.max(110, Math.min(window.innerHeight * 0.32, 300));
      let current = home ? "#home" : blog ? "/blog" : "";
      let nearest = -Infinity;
      for (const item of [...siteConfig.navigation.slice(1), {href: "#meta-campaign"}, {href:"#blog-preview"}]) {
        if (!home || !item.href.startsWith("#")) continue;
        const section = document.getElementById(item.href.slice(1));
        const top = section?.getBoundingClientRect().top;
        if (top !== undefined && top <= anchor && top > nearest) {
          nearest = top;
          current = item.href === "#meta-campaign" ? "#services" : item.href === "#blog-preview" ? "/blog" : item.href;
        }
      }
      setActiveHref(current);
    };
    const requestSync = () => {
      if (scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(syncScrollState);
    };
    syncScrollState();
    window.addEventListener("scroll", requestSync, { passive: true });
    window.addEventListener("resize", requestSync);
    window.addEventListener("hashchange", requestSync);
    return () => {
      window.removeEventListener("scroll", requestSync);
      window.removeEventListener("resize", requestSync);
      window.removeEventListener("hashchange", requestSync);
    };
  }, [home, blog]);

  const highlighted = preview ?? activeHref;
  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const position = () => {
      const item = Array.from(nav.querySelectorAll("a")).find(link => (link.hash || link.pathname) === highlighted);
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
        <a className={s.brand} href={destination("#home")} aria-label="Growfinity Digital Solutions home" onClick={() => setOpen(false)}>
          <Image src="/images/brand/growfinity-logo-trimmed.png" alt="Growfinity Digital Solutions" width={710} height={165} priority />
        </a>
        <nav className={s.links} ref={navRef} aria-label="Main navigation"
          onPointerLeave={() => setPreview(null)} onBlur={() => setPreview(null)}>
          {siteConfig.navigation.map(({ label, href }) => (
            <a key={href} href={destination(href)} aria-current={activeHref === href ? "location" : undefined}
              onPointerEnter={event => { if (event.pointerType === "mouse") setPreview(href); }}
              onFocus={() => setPreview(href)} onClick={() => setPreview(null)}>
              {label}
            </a>
          ))}
        </nav>
        <a className={s.talk} href={destination("#contact")} onClick={() => setOpen(false)}>
          Let&apos;s Talk
          <span aria-hidden="true"><ArrowUpRight size={18} /><ArrowUpRight size={18} /></span>
        </a>
        <button ref={menuToggleRef} className={s.toggle} type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(value => !value)}>
          <span /><span />
        </button>
      </div>
      <nav id="mobile-navigation" className={s.menu} aria-label="Mobile navigation" inert={!open}>
        {siteConfig.navigation.map(({ label, href }, index) => (
          <a key={href} ref={index === 0 ? firstMobileLinkRef : undefined} href={destination(href)}
            aria-current={activeHref === href ? "location" : undefined} onClick={() => setOpen(false)}>
            {label}<ArrowUpRight size={22} aria-hidden />
          </a>
        ))}
      </nav>
    </header>
  );
}
