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
            href="/#home"
            className="footer-brand-link"
            aria-label="Growfinity Digital Solutions home"
          >
            <Image
              src="/images/brand/growfinity-logo-trimmed.png"
              alt="Growfinity Digital Solutions"
              width={710}
              height={165}
            />
          </Link>

          <p className="footer-tagline">{siteConfig.tagline}</p>

          <p className="footer-description">
            A digital marketing, design and web development team based in Pune.
          </p>
        </div>

        <nav className="footer-nav-col" aria-label="Footer navigation">
          <h2 className="footer-col-title">Navigation</h2>
          <ul>
            {siteConfig.footerNavigation.map((item) => (
              <li key={item.label}>
                <Link href={item.href.startsWith("/") ? item.href : "/" + item.href} className="footer-hover-link">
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
                <Link href={service.href} className="footer-hover-link">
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
          </ul>
          <Link href="/#contact" className="text-link footer-connect-link">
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
            <Link href="/#home">Back to top &uarr;</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
