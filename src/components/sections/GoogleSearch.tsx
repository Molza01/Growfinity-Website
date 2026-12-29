"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { ServiceTools } from "./ServiceTools";
import styles from "./GoogleSearch.module.css";

const examples = [
  {
    query: "blood orange soda",
    title: "Meet Zest Blood Orange Soda",
    detail: "A sharp citrus fizz. Try a single can or pick up a six-pack.",
    explanation: "They know the flavour. Introduce the drink and take them to the product page.",
  },
  {
    query: "buy zest six pack",
    title: "Save 10% on a Zest Six-Pack",
    detail: "Six cans of blood orange soda. Check delivery to your PIN code.",
    explanation: "They know what they want. Show the offer and open the shop with the six-pack selected.",
  },
  {
    query: "soda supplier Pune",
    title: "Stock Zest at Your Cafe in Pune",
    detail: "Request a tasting sample and wholesale pricing for your cafe.",
    explanation: "A wholesale buyer needs pricing and samples. Send them to a trade enquiry form.",
  },
];

export function GoogleMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="32" height="32">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.98.66-2.23 1.05-3.72 1.05-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"/>
      <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88Z"/>
      <path fill="#EA4335" d="M12 5.37c1.62 0 3.07.56 4.21 1.65l3.15-3.15A10.55 10.55 0 0 0 12 1a11 11 0 0 0-9.82 6.06L5.84 9.9C6.71 7.3 9.14 5.37 12 5.37Z"/>
    </svg>
  );
}

export function GoogleSearch() {
  const [selected, setSelected] = useState(0);
  const ad = examples[selected];

  return (
    <section data-search-scene className={styles.scene} aria-labelledby="search-heading">
      <div className={styles.inner}>
        <div data-search-copy>
          <h2 id="search-heading">Google Search Ads</h2>
          <p className={styles.prompt}>Choose a search to see how we match the ad to the buyer.</p>
        </div>
        <div data-search-query className={styles.queries} role="group" aria-label="Example searches">
          {examples.map(({query}, index) => (
            <button key={query} type="button" onClick={() => setSelected(index)}
              aria-pressed={selected === index} aria-controls="example-result">{query}</button>
          ))}
        </div>
        <div id="example-result" aria-live="polite" aria-atomic="true">
          <div data-search-result className={styles.sheet}>
            <div className={styles.searchBar}>
              <GoogleMark /><span>{ad.query}</span><Search size={22} color="#4285f4" />
            </div>
            <div className={styles.result}>
              <div key={ad.title} className={styles.ad}>
                <p className={styles.source}>Sponsored &middot; Zest</p>
                <h3>{ad.title}</h3>
                <p>{ad.detail}</p>
              </div>
              <Image data-search-image src="/images/campaign/zest.webp" width={120} height={120} alt="" />
            </div>
          </div>
          <p data-search-note className={styles.note}>{ad.explanation}</p>
        </div>
        <a data-search-disclosure className={styles.cta} href="#contact" onClick={() =>
          window.dispatchEvent(new CustomEvent("growfinity:select-service", { detail: { service: "Google Ads" } }))
        }>Plan your Google Ads <ArrowUpRight size={16} aria-hidden="true" /></a>
        <div data-search-disclosure className={styles.tools}><ServiceTools service="google" /></div>
      </div>
    </section>
  );
}
