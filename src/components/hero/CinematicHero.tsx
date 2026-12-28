import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { MetaCampaign } from "../sections/MetaCampaign";
import styles from "./StudioHero.module.css";

export function CinematicHero() {
  return (
    <>
      <section id="home" className={styles.hero} aria-labelledby="hero-heading">
        <Image
          className={styles.desk}
          src="/images/campaign/studio-desk.webp"
          alt=""
          width={1672}
          height={941}
          preload
        />
        <div className={styles.copy}>
          <p className={styles.location}>Digital marketing agency in Pune</p>
          <h1 id="hero-heading">
            From logo <span>to checkout.</span>
          </h1>
          <p className={styles.description}>
            We design your brand, build your website and help customers find you
            through search and social media.
          </p>
          <div className={styles.actions}>
            <a className="button button-dark" href="#services">
              Explore services <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a className={styles.contact} href="#contact">
              Talk to us <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
      <MetaCampaign connected={false} />
    </>
  );
}
