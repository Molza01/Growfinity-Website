import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CodeXml, Megaphone, Palette, Plus } from "lucide-react";
import { portfolioProjects } from "@/config/portfolio";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import styles from "./overview.module.css";

const capabilities = [
  { name: "Brand & creative", copy: "Build an identity people recognise across packaging, print, websites and ads.", target: "service-branding-creative-design", icon: Palette },
  { name: "Websites & applications", copy: "Give customers a clear way to browse, book or buy with a website, store or business application.", target: "service-website-design-development", icon: CodeXml },
  { name: "Search & campaigns", copy: "Reach the right customers through SEO, paid search, social and video, then measure what they do.", target: "service-digital-marketing", icon: Megaphone },
];

const stories = [
  { title: "A building tour before the first visit", industry: "Commercial real estate", detail: "Prospective tenants can explore the tower and its spaces online before deciding whether to book a visit.", slug: "dattachhatra-commercial-tower" },
  { title: "A private path to an enquiry", industry: "Executive search", detail: "Hiring teams and candidates can understand Sage Partners’ approach and get in touch discreetly.", slug: "sage-partners" },
];

const questions = [
  ["Can I start with just one service?", "Yes. Start with the part that needs attention, whether that’s a website, an ad campaign, SEO or your brand identity. We can scope the other work separately if you need it later."],
  ["Can you work with my existing website or brand?", "Yes. We can review what you already have and recommend whether to refine it or build something new."],
  ["How do you decide what to build or promote first?", "We look at your goal, what customers ask for and where they get stuck. Then we suggest a first set of changes you can review before work starts."],
  ["How do I know whether the work is helping?", "We agree on what to measure, such as enquiries, bookings or orders, and review progress every two weeks for ongoing marketing work. Where sales and margin data are available, we can assess the return on marketing spend."],
];

export function HomeOverview() {
  return <>
    <section id="services-overview" className={styles.section} aria-labelledby="home-services-heading">
      <div className={styles.shell}>
        <div className={styles.heading}>
          <div><p className={styles.label}>Our services</p><h2 id="home-services-heading">Build it. Get it seen.</h2></div>
          <Link className={styles.action} href="/services">Explore all services <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className={styles.capabilities}>
          {capabilities.map(({ name, copy, target, icon: Icon }) => (
            <Link key={target} href={`/services#${target}`} className={styles.capability} prefetch={false}>
              <div className={styles.capabilityIcon}><Icon size={24} aria-hidden="true" /></div>
              <h3>{name}</h3>
              <p>{copy}</p>
              <ArrowUpRight className={styles.cardArrow} size={21} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>

    <section className={`${styles.section} ${styles.stories}`} aria-labelledby="impact-heading">
      <div className={`${styles.shell} ${styles.storyLayout}`}>
        <div><h2 id="impact-heading">Stories of impact</h2><p>Two business needs that shaped the websites we built.</p></div>
        <div className={styles.storyList}>
          {stories.map(({ title, industry, detail, slug }) => (
            <article key={slug}>
              <p className={styles.label}>{industry}</p>
              <h3><Link href={`/work#work-${slug}`}>{title} <ArrowUpRight size={20} aria-hidden="true" /></Link></h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className={styles.section} aria-labelledby="latest-heading">
      <div className={styles.shell}>
        <div className={styles.heading}>
          <h2 id="latest-heading">Latest work</h2>
          <Link className={styles.action} href="/work">View all work <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <ScrollReveal className={styles.projects} staggerSelector="[data-project-preview]">
          {portfolioProjects.map(project => {
            const shot = project.screenshots[0];
            return <Link key={project.slug} data-project-preview href={`/work#work-${project.slug}`} className={styles.project}>
              <div className={styles.projectImage}><Image src={shot.url} alt={shot.alt} width={shot.width} height={shot.height} sizes="(max-width: 560px) 88vw, (max-width: 1400px) 44vw, 615px" /></div>
              <div className={styles.projectLabel}><div><span>{project.industry}</span><h3>{project.title}</h3></div><ArrowUpRight size={22} aria-hidden="true" /></div>
            </Link>;
          })}
        </ScrollReveal>
      </div>
    </section>

    <section className={`${styles.section} ${styles.faq}`} aria-labelledby="faq-heading">
      <div className={`${styles.shell} ${styles.storyLayout}`}>
        <h2 id="faq-heading">Frequently asked questions</h2>
        <div>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question} <Plus size={19} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>

    <section className={`${styles.section} ${styles.why}`} aria-labelledby="why-heading">
      <div className={styles.shell}>
        <div className={styles.heading}>
          <h2 id="why-heading">Why choose Growfinity?</h2>
          <Link className={styles.action} href="/about#process">See how we work <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className={styles.reasons}>
          <div><h3>One connected team</h3><p>Brand, web and marketing decisions come from the same brief, so your ads and website lead customers toward the same action.</p></div>
          <div><h3>Work you can review</h3><p>See what we’re building, who owns it and what needs your approval before it goes live.</p></div>
          <div><h3>Results you can use</h3><p>See what changed, where the budget went and which enquiries or sales the work generated.</p></div>
        </div>
      </div>
    </section>

    <section className={`${styles.section} ${styles.studio}`} aria-labelledby="studio-heading">
      <div className={`${styles.shell} ${styles.studioLayout}`}>
        <div>
          <p className={styles.label}>Who we are</p>
          <h2 id="studio-heading">A digital studio for growing businesses.</h2>
          <p>Growfinity Digital Solutions brings brand design, web development and digital marketing together. We can help build from scratch or improve what you’ve already started.</p>
          <Link className={styles.action} href="/about">Meet Growfinity <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <Image
          src="/images/brand/growfinity-design-worktable.webp"
          alt="Brand colour samples and a website wireframe on a design worktable"
          width={1400}
          height={904}
          sizes="(max-width: 800px) 88vw, (max-width: 1400px) 44vw, 620px"
        />
      </div>
    </section>
  </>;
}
