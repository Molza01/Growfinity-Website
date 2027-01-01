import { CinematicHero } from "@/components/hero/CinematicHero";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/config/seo";
import { servicePath } from "@/config/service-pages";
import { servicesList } from "@/config/services";
import s from "./service-detail.module.css";
import styles from "../overview.module.css";

export const metadata = pageMetadata({
  path: "/services",
  title: "Branding, Web Development & Digital Marketing Services | Growfinity",
  description: "Explore Growfinity’s branding, website and app development, SEO, Meta Ads, Google Ads, YouTube Ads and LinkedIn boosting services.",
});

export default function ServicesPage() {
  return <>
    <Header />
    <main>
      <CinematicHero campaign />
      <section className={s.directory} aria-labelledby="service-directory-heading">
        <div className={styles.shell}>
          <h2 id="service-directory-heading">Services and what they include</h2>
          <ul>
            {servicesList.map(service => (
              <li key={service.id}>
                <Link href={servicePath(service.id)} prefetch={false}>
                  {service.title} <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className={styles.routeBridge}>
        <h2>How do we plan the work?</h2>
        <Link href="/about#process">Explore our process <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </section>
    </main>
    <Footer />
  </>;
}
