"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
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
      let current = "#home";
      let nearest = -Infinity;
      for (const item of [...siteConfig.navigation.slice(1), {href: "#meta-campaign"}]) {
        const section = document.getElementById(item.href.slice(1));
        const top = section?.getBoundingClientRect().top;
        if (top !== undefined && top <= anchor && top > nearest) {
          nearest = top;
          current = item.href === "#meta-campaign" ? "#services" : item.href;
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
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const intro = gsap.fromTo(header, { autoAlpha: 0, y: -9 }, { autoAlpha: 1, y: 0, duration: 0.48, delay: 0.12, ease: "power3.out" });
    return () => { intro.kill(); };
  }, []);

  useEffect(() => {
    if (!open) {
      lastFocusRef.current?.focus();
      lastFocusRef.current = null;
      return;
    }
    lastFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : menuToggleRef.current;
    requestAnimationFrame(() => firstMobileLinkRef.current?.focus());
    const desktop = window.matchMedia("(width > 640px)");
    const closeOnResize = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", closeOnResize);
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    const keepFocusInsideMenu = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const menu = document.getElementById("mobile-navigation");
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
      desktop.removeEventListener("change", closeOnResize);
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("keydown", keepFocusInsideMenu);
    };
  }, [open]);

  return (
    <header ref={headerRef} className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="header-inner">
        <Link className="brand" href="#home" aria-label="Growfinity Digital Solutions home" onClick={() => setOpen(false)}>
          <Image src="/images/brand/growfinity-logo-trimmed.png" alt="Growfinity Digital Solutions" width={710} height={165} priority />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {siteConfig.navigation.map((item) => <a className="nav-item" key={item.label} href={item.href} aria-label={item.label} aria-current={activeHref === item.href ? "page" : undefined}><span className="nav-label-stack" aria-hidden="true"><span className="nav-label-current">{item.label}</span><span className="nav-label-hover">{item.label}</span></span></a>)}
        </nav>
        <a className="header-cta" href="#contact">Let&apos;s Talk <ArrowUpRight size={15} strokeWidth={1.7} /></a>
        <button ref={menuToggleRef} className="menu-toggle" type="button" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <nav id="mobile-navigation" className={`mobile-nav${open ? " is-open" : ""}`} aria-label="Mobile navigation" aria-hidden={!open}>
        {siteConfig.navigation.map((item, index) => <a key={item.label} ref={index === 0 ? firstMobileLinkRef : undefined} href={item.href} aria-current={activeHref === item.href ? "page" : undefined} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>{item.label}</a>)}
        <a className="mobile-talk" href="#contact" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>Let&apos;s Talk <ArrowUpRight size={16} /></a>
      </nav>
    </header>
  );
}
