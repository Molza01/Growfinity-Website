import { MetaMark } from "./MetaMark";
import { FloatingServices } from "./FloatingServices";
import { ArrowDown, ArrowUpRight, CodeXml, MousePointer2, Search } from "lucide-react";
import { MetaCampaign } from "../sections/MetaCampaign";
import styles from "./StudioHero.module.css";

function ServiceDisplay({ campaign }: { campaign: boolean }) {
  const servicePage = campaign ? "" : "/services";
  return (
    <FloatingServices>
      <a className={styles.meta} href={servicePage + "#meta-campaign"}>
        <span className={styles.mark}><MetaMark /></span>
        <span>Meta Ads</span>
      </a>
      <a className={styles.instagram} href={servicePage + "#meta-campaign"} aria-label="Instagram ads">
        <svg viewBox="0 0 48 48" fill="none" stroke="white" strokeWidth="3.6" aria-hidden="true">
          <rect x="6" y="6" width="36" height="36" rx="11"/>
          <circle cx="24" cy="24" r="8.6"/>
          <circle cx="35" cy="13.5" r="2.4" fill="white" stroke="none"/>
        </svg>
      </a>
      <a className={styles.threads} href={servicePage + "#service-digital-marketing"} aria-label="Threads and social strategy">
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3.7" aria-hidden="true">
          <path d="M41 16C39 8 33 4 24 4 12 4 7 12 7 24s6 20 17 20c10 0 16-5 16-12 0-6-6-10-15-10-6 0-10 3-10 7s3 6 7 6c6 0 9-4 9-12 0-7-3-10-8-10-4 0-6 2-8 4"/>
        </svg>
      </a>
      <a className={styles.web} href={servicePage + "#service-website-design-development"}>
        <span className={styles.browserBar} aria-hidden="true"><i/><CodeXml/></span>
        <strong>Web design<br/>&amp; development</strong>
        <MousePointer2 aria-hidden="true" className={styles.cursor}/>
      </a>
      <a className={styles.google} href={servicePage + "#google-campaign"}>
        <svg viewBox="0 0 48 46" aria-hidden="true">
          <path stroke="#fabb05" strokeWidth="15" strokeLinecap="round" d="M24 9 9 36"/>
          <path stroke="#4285f4" strokeWidth="15" strokeLinecap="round" d="M24 9 39 36"/>
          <circle cx="9" cy="36" r="7.5" fill="#34a853"/>
        </svg>
        Google Ads
      </a>
      <a className={styles.youtube} href={servicePage + "#service-youtube-linkedin-boosting"} aria-label="YouTube Ads">
        <svg viewBox="0 0 80 56" aria-hidden="true">
          <path fill="#ff0033" d="M78 9Q77 3 70 2Q40-1 10 2Q3 3 2 9Q-1 28 2 47Q3 53 10 54Q40 57 70 54Q77 53 78 47Q81 28 78 9"/>
          <path fill="white" d="M32 16 53 28 32 40Z"/>
        </svg>
      </a>
      <a className={styles.linkedin} href={servicePage + "#linkedin"} aria-label="LinkedIn boosting">
        <svg viewBox="0 0 48 48" fill="white" aria-hidden="true">
          <circle cx="9" cy="9" r="4.6"/>
          <path d="M5 17h8v26H5zM19 17h8v3.5c2-3 4.5-4 8-4 7 0 9 4.5 9 12V43h-8V30c0-4-1-6-4-6-4 0-5 2.5-5 6v13h-8z"/>
        </svg>
      </a>
      <a className={styles.branding} href={servicePage + "#service-branding-creative-design"}>
        <strong aria-hidden="true">Aa</strong>
        <span>Branding</span>
        <i aria-hidden="true"/>
      </a>
      <a className={styles.seo} href={servicePage + "#service-seo-optimisation"}><Search aria-hidden="true"/>SEO</a>
    </FloatingServices>
  );
}

export function CinematicHero({ campaign = false }: { campaign?: boolean }) {
  return (
    <>
      <section id="home" className={campaign ? `${styles.hero} ${styles.servicesHero}` : styles.hero} aria-labelledby="hero-heading">
        <div className={styles.copy}>
          <p className={styles.location}>{campaign ? "Growfinity services" : "Digital marketing & web design agency"}</p>
          <h1 id="hero-heading">{campaign ? <>Branding &amp; web. <span>Digital marketing.</span></> : <>Build your brand. <span>Get found.</span></>}</h1>
          <p className={styles.description}>
            {campaign ? "Brand identity, websites and business apps, SEO and marketing strategy, plus campaigns on Meta, Google, YouTube and LinkedIn." : "We design your identity, build your website and bring customers to you through search and social ads."}
          </p>
          <div className={styles.actions}>
            <a className="button button-dark" href={campaign ? "#services" : "#services-overview"}>
              {campaign ? "See service examples" : "Explore services"} <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a className={styles.contact} href="/contact">
              Talk to us <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className={styles.glow} aria-hidden="true" />
        <ServiceDisplay campaign={campaign} />
      </section>
      {campaign && <>
      <div className={styles.showcase}>
        <h2>See our services in action.</h2>
        <p>Follow the launch of <strong>Zest</strong>, a fictional soda brand we created to show how branding, web design and digital marketing work together.</p>
      </div>
      <MetaCampaign connected={false} />
      </>}
    </>
  );
}
