"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import styles from "./GoogleSearch.module.css";

const examples = [
  {
    query: "blood orange soda",
    title: "Meet Zest Blood Orange Soda",
    detail: "A sharp citrus fizz for a hot afternoon. Try a single can or pick up a six-pack.",
    explanation: "They know the flavour. We’d lead with the drink and take them to the product page.",
  },
  {
    query: "buy zest six pack",
    title: "Save 10% on a Zest Six-Pack",
    detail: "Six cans of Zest Blood Orange. Check delivery to your PIN code before you order.",
    explanation: "They already know what they want. We’d show the offer and link straight to the six-pack.",
  },
];

export function GoogleSearch() {
  const [selected, setSelected] = useState(0);
  const ad = examples[selected];

  return (
    <section data-search-scene className={styles.scene} aria-labelledby="search-heading">
      <div className={styles.inner}>
        <div data-search-copy className={styles.copy}>
          <p className={styles.label}>Google Search Ads</p>
          <h2 id="search-heading">They remember the orange. Maybe not the name.</h2>
          <p className={styles.body}>
            Someone saw Zest on Instagram yesterday. Today they&rsquo;re looking for
            it on Google. What they type tells us which ad to show.
          </p>
          <a href="#contact" className="button button-dark" onClick={() =>
            window.dispatchEvent(new CustomEvent("growfinity:select-service", {
              detail: { service: "Google Ads" },
            }))
          }>
            Talk about Google Ads <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className={styles.demo}>
          <div data-search-query>
            <p className={styles.prompt}>Try a search</p>
            <div className={styles.queries} role="group" aria-label="Example searches">
              {examples.map(({query}, index) => (
                <button key={query} type="button" onClick={() => setSelected(index)}
                  aria-pressed={selected === index} aria-controls="example-result">
                  <Search size={16} aria-hidden="true" />{query}
                </button>
              ))}
            </div>
          </div>
          <div id="example-result" aria-live="polite" aria-atomic="true">
            <div data-search-result className={styles.result}>
              <div key={ad.title} className={styles.ad}>
                <p className={styles.source}>Sponsored <span>·</span> Zest</p>
                <h3>{ad.title}</h3>
                <p>{ad.detail}</p>
              </div>
              <Image data-search-image src="/images/campaign/zest.webp" width={96} height={120} alt="" unoptimized />
            </div>
            <p data-search-note className={styles.note}>{ad.explanation}</p>
          </div>
          <small data-search-disclosure>Zest &middot; Sample search ad</small>
        </div>
      </div>
    </section>
  );
}
