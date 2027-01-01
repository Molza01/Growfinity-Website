import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { footerServiceLinks } from "@/config/services";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer-wrap">
      <div className="section-shell footer-main">
        <div className="footer-brand-col">
          <Link
            href="/"
            className="footer-brand-link"
            aria-label="Growfinity Digital Solutions home"
          >
            <Image
              src="/images/brand/growfinity-logo-trimmed.png"
              alt="Growfinity Digital Solutions"
              width={710}
              height={165}
              sizes="184px"
            />
          </Link>

          <p className="footer-tagline">{siteConfig.tagline}</p>

          <p className="footer-description">
            A digital marketing, design and web development team.
          </p>
        </div>

        <nav className="footer-nav-col" aria-label="Footer navigation">
          <h2 className="footer-col-title">Navigation</h2>
          <ul>
            {siteConfig.footerNavigation.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="footer-hover-link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer-nav-col" aria-label="Services navigation">
          <h2 className="footer-col-title">Services</h2>
          <ul>
            {footerServiceLinks.map((service) => (
              <li key={service.id}>
                <Link href={service.href} prefetch={false} className="footer-hover-link">
                  {service.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-contact-col">
          <h2 className="footer-col-title">Connect</h2>
          <ul className="footer-contact-list">
            <li>
              <span className="footer-contact-label">Email</span>
              <a
                href={siteConfig.contact.emailHref}
                className="footer-hover-link"
              >
                {siteConfig.contact.email}
              </a>
            </li>
            <li>
              <span className="footer-contact-label">Phone</span>
              <a
                href={siteConfig.contact.phoneHref}
                className="footer-hover-link"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
            </li>
            <li className="footer-social-row">
              <a href={siteConfig.contact.instagramHref} className="footer-social-tile footer-instagram-link" aria-label="Growfinity on Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="url(#footer-instagram-gradient)" strokeWidth="1.8" aria-hidden="true">
                  <defs>
                    <linearGradient id="footer-instagram-gradient" gradientUnits="userSpaceOnUse" x1="3" y1="21" x2="21" y2="3">
                      <stop stopColor="var(--instagram-orange, currentColor)" />
                      <stop offset=".5" stopColor="var(--instagram-pink, currentColor)" />
                      <stop offset="1" stopColor="var(--instagram-purple, currentColor)" />
                    </linearGradient>
                  </defs>
                  <rect x="3" y="3" width="18" height="18" rx="5.5" />
                  <circle cx="12" cy="12" r="4.3" />
                  <circle cx="17.5" cy="6.75" r="1.2" fill="url(#footer-instagram-gradient)" stroke="none" />
                </svg>
              </a>
              <span className="footer-social-tile footer-linkedin-icon" role="img" aria-label="LinkedIn profile link coming soon">
                <svg width="18" height="18" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
                  <circle cx="9" cy="9" r="4.6" />
                  <path d="M5 17h8v26H5zM19 17h8v3.5c2-3 4.5-4 8-4 7 0 9 4.5 9 12V43h-8V30c0-4-1-6-4-6-4 0-5 2.5-5 6v13h-8z" />
                </svg>
              </span>
            </li>
          </ul>
          <Link href="/contact" className="text-link footer-connect-link">
            Start a Conversation{" "}
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="footer-legal-bar">
        <div className="section-shell footer-legal-inner">
          <p className="footer-copyright">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="footer-legal-links">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <a href="#top">Back to top &uarr;</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
