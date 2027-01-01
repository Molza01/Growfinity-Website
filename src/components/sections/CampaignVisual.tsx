import Image from "next/image";
import { useEffect, useState } from "react";
import { Square, Play, Search, ShoppingBag } from "lucide-react";
import { GoogleMark } from "./GoogleSearch";
import styles from "./CampaignVisual.module.css";

function Photo({ name, alt }: { name: string; alt: string }) {
  return <Image src={"/images/campaign/" + name + ".webp"} width={name === "shop" ? 1320 : 621} height={name === "shop" ? 743 : 621} sizes="(max-width: 640px) 86vw, (max-width: 1000px) 60vw, 680px" alt={alt} />;
}

const shots = [
  ["opening", "Close-up of the cold can opening", "Hear the fizz."],
  ["zest", "Zest with two slices of blood orange", "Blood orange."],
  ["cafe", "Zest on a cafe counter", "Find Zest near you."],
];

function YouTubePreview() {
  const [frame, setFrame] = useState<number | null>(null);
  useEffect(() => {
    if (frame === null) return;
    const timer = window.setTimeout(() => setFrame(frame === shots.length - 1 ? null : frame + 1), 2000);
    return () => window.clearTimeout(timer);
  }, [frame]);

  const [image, alt, line] = shots[frame ?? 0];
  return (
    <figure className={styles.youtube}>
      <div className={styles.previewHeader}>
        <span className={styles.platform}><i className={styles.playMark} aria-hidden="true" />YouTube</span>
        <span className={styles.previewDuration}>Ad preview · 0:06</span>
      </div>
      <button type="button" className={styles.film} data-playing={frame !== null}
        aria-label={frame === null ? "Play six-second Zest preview" : "Stop Zest preview"}
        onClick={() => setFrame(frame === null ? 0 : null)}>
        <Photo key={image} name={image} alt={alt} />
        {frame === null ? <Play fill="white" /> : <><strong>{line}</strong><Square fill="white" /></>}
      </button>
      <figcaption>Zest Blood Orange</figcaption>
    </figure>
  );
}

function Shop() {
  const [pack, setPack] = useState(false);
  const [bag, setBag] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const size = pack ? "Six-pack" : "Single can";
  return (
    <div className={styles.shop}>
      <div className={styles.chrome}>
        <i aria-hidden="true" />
        <span>zest.example / shop</span>
        <span className={styles.demoLabel}>Storefront demo</span>
      </div>
      <div className={styles.bar}>
        <strong>ZEST</strong>
        <button type="button" aria-pressed={!open} onClick={() => setOpen(false)}>Shop</button>
        <button type="button" aria-pressed={open} onClick={() => setOpen(!open)}>
          <ShoppingBag size={15} aria-hidden="true" /> Bag ({bag ? 1 : 0})
        </button>
      </div>
      <div className={styles.product}>
        <Image src="/images/campaign/shop.webp" width={1320} height={743} sizes="(max-width: 760px) 86vw, 590px" alt="Zest blood orange soda with citrus and ice" />
        <div>
          {open ? (
            <>
              <strong>Your bag</strong>
              <p aria-live="polite">{bag ? "Blood Orange / " + bag : "Your bag is empty."}</p>
              <button type="button" onClick={() => bag ? setBag(null) : setOpen(false)}>
                {bag ? "Remove item" : "Back to shop"}
              </button>
            </>
          ) : (
            <>
              <strong>Blood<br />Orange.</strong>
              <p>Delivered chilled.</p>
              <div className={styles.packOptions} role="group" aria-label="Choose a pack size">
                <button type="button" aria-pressed={!pack} onClick={() => setPack(false)}>Single</button>
                <button type="button" aria-pressed={pack} onClick={() => setPack(true)}>Six-pack</button>
              </div>
              <button type="button" onClick={() => { setBag(size); setOpen(true); }}>
                {bag ? "Update bag" : "Add to bag"}
              </button>
            </>
          )}
        </div>
      </div>
      <div className={styles.strip}>Blood orange soda <span>Save 10% on six cans</span></div>
    </div>
  );
}

function Stockists() {
  const [local, setLocal] = useState(false);
  return (
    <div className={styles.search}>
      <div className={styles.query}><GoogleMark /> blood orange soda near me <Search size={18} aria-hidden="true" /></div>
      <p className={styles.exampleNote}>Zest example: compare the same search before and after adding a local stockist page.</p>
      <div role="group" aria-label="Compare search result previews" className={`${styles.switcher} ${styles.comparison}`}>
        <button type="button" aria-pressed={!local} aria-controls="zest-search-snippet" onClick={() => setLocal(false)}>Before SEO</button>
        <button type="button" aria-pressed={local} aria-controls="zest-search-snippet" onClick={() => setLocal(true)}>After SEO</button>
      </div>
      <div id="zest-search-snippet" className={styles.snippet} aria-live="polite" aria-atomic="true">
        <div>
          <small>{local ? "zest.example / stockists" : "zest.example"}</small>
          <strong>{local ? "Where to buy Zest near you" : "Zest | Home"}</strong>
          <p>{local ? "Find your nearest café, check opening hours or order blood orange soda for delivery." : "Welcome to Zest. Explore our flavours and discover our story."}</p>
        </div>
        <Photo name={local ? "cafe" : "zest"} alt={local ? "Zest at a local café" : "Zest soda"} />
      </div>
    </div>
  );
}

function LinkedInPost() {
  const [trade, setTrade] = useState(false);
  return (
    <div className={styles.post}>
      <div className={styles.previewHeader}>
        <span className={styles.platform}><b className={styles.inMark} aria-hidden="true">in</b>LinkedIn</span>
        <span className={styles.previewDuration}>Post preview</span>
      </div>
      <p className={styles.postMeta}><b>Zest</b> &middot; Promoted</p>
      <p>Stock drinks for a café or restaurant? Request a Zest Blood Orange tasting sample for your summer menu.</p>
      <Photo name="cafe" alt="Two red Zest cans on a café counter" />
      <button type="button" aria-expanded={trade} aria-controls="zest-linkedin-audience" onClick={() => setTrade(!trade)}>
        {trade ? "Hide target audience" : "See who this post targets"} <span aria-hidden="true">{trade ? "−" : "+"}</span>
      </button>
      <p id="zest-linkedin-audience" hidden={!trade}>Café owners, restaurant managers and wholesale beverage buyers.</p>
    </div>
  );
}

function BrandKit() {
  return (
    <div className={styles.brandGallery} role="group" aria-label="Zest brand applications">
      <figure>
        <Photo name="identity" alt="Zest packaging, printed coaster and colour samples" />
        <figcaption>Packaging and print</figcaption>
      </figure>
      <figure>
        <Photo name="zest" alt="Zest product ad with a red soda can and slices of blood orange" />
        <figcaption>Campaign artwork</figcaption>
      </figure>
    </div>
  );
}

const plans = [
  {
    name: "Shoppers",
    goal: "Drive online six-pack orders",
    steps: [
      ["Awareness", "Introduce the flavour in a YouTube short."],
      ["Offer", "Use Google Ads to send ready shoppers to the six-pack page."],
      ["Measure", "Count completed six-pack orders."],
    ],
  },
  {
    name: "Café owners",
    goal: "Get wholesale sample requests",
    steps: [
      ["Awareness", "Reach café owners with a promoted LinkedIn post."],
      ["Offer", "Show case sizes in the trade catalogue and offer samples."],
      ["Measure", "Count qualified wholesale requests."],
    ],
  },
];

function WeeklyPlan() {
  return (
    <section className={styles.strategy} aria-labelledby="strategy-example-heading">
      <h3 id="strategy-example-heading">Zest campaign example</h3>
      <div className={styles.strategyTracks}>
        {plans.map(({ name, goal, steps }) => (
          <article key={name} className={styles.strategyTrack}>
            <p>{name}</p>
            <h4>{goal}</h4>
            <dl>
              {steps.map(([stage, detail]) => <div key={stage}><dt>{stage}</dt><dd>{detail}</dd></div>)}
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}

export function CampaignVisual({ slug }: { slug: string }) {
  switch (slug) {
    case "service-youtube-linkedin-boosting": return <YouTubePreview />;
    case "linkedin": return <LinkedInPost />;
    case "service-website-design-development": return <Shop />;
    case "service-seo-optimisation": return <Stockists />;
    case "service-branding-creative-design": return <BrandKit />;
    case "service-digital-marketing": return <WeeklyPlan />;
    default: return null;
  }
}
