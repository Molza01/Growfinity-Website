import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AboutJourney } from "@/components/sections/AboutJourney";
import { pageMetadata } from "@/config/seo";
import styles from "../overview.module.css";

export const metadata = pageMetadata({
  path: "/about",
  title: "About Us & How We Work | Growfinity Digital Solutions",
  description: "Meet Growfinity Digital Solutions and see how we research customer needs, plan website and marketing projects, and report on results.",
});

export default function AboutPage() {
  return <>
    <Header />
    <main>
      <section className={styles.aboutOpening} aria-labelledby="about-opening-heading">
        <div className={styles.aboutOpeningLayout}>
          <div>
            <p className={styles.label}>About Growfinity Digital Solutions</p>
            <h1 id="about-opening-heading">The team behind your brand, website and marketing.</h1>
            <p className={styles.aboutOpeningCopy}>We help businesses connect how they look, how customers find them, and what happens when those customers arrive.</p>
            <a className={styles.action} href="#about">Explore our approach <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
          <Image
            src="/images/brand/growfinity-studio-collaboration.webp"
            alt="Illustration of two creative collaborators reviewing a website layout and brand samples"
            width={1440}
            height={810}
            sizes="(max-width: 760px) 88vw, 44vw"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </section>
      <AboutJourney />
    </main>
    <Footer />
  </>;
}
