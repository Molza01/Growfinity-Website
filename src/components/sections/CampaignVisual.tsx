import Image from "next/image";
import { useEffect, useState } from "react";
import { Square, Play, Search, ShoppingBag } from "lucide-react";
import { GoogleMark } from "./GoogleSearch";
import styles from "./CampaignVisual.module.css";

function Photo({ name, alt }: { name: string; alt: string }) {
  return <Image src={"/images/campaign/" + name + ".webp"} width={name === "shop" ? 1320 : 621} height={name === "shop" ? 743 : 621} alt={alt} />;
}

const shots = [
  ["opening", "Close-up of the cold can opening", "Hear the fizz."],
  ["zest", "Zest with two slices of blood orange", "Blood orange."],
  ["cafe", "Zest on a cafe counter in Pune", "Find Zest in Pune."],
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
    <div className={styles.youtube}>
      <div className={styles.platform}><i className={styles.playMark} />YouTube</div>
      <button type="button" className={styles.film} data-playing={frame !== null}
        aria-label={frame === null ? "Play six-second Zest preview" : "Stop Zest preview"}
        onClick={() => setFrame(frame === null ? 0 : null)}>
        <Photo key={image} name={image} alt={alt} />
        {frame === null ? <Play fill="white" /> : <><strong>{line}</strong><Square fill="white" /></>}
      </button>
      <p>Zest Blood Orange &middot; Six-second spot</p>
    </div>
  );
}

function Shop() {
  const [pack, setPack] = useState(false);
  const [bag, setBag] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const size = pack ? "Six-pack" : "Single can";
  return (
    <div className={styles.shop}>
      <div className={styles.chrome}><i /> zest.example / shop</div>
      <div className={styles.bar}>
        <strong>ZEST</strong>
        <button type="button" aria-pressed={!open} onClick={() => setOpen(false)}>Shop</button>
        <button type="button" aria-pressed={open} onClick={() => setOpen(!open)}>
          <ShoppingBag size={15} /> Bag ({bag ? 1 : 0})
        </button>
      </div>
      <div className={styles.product}>
        <Image src="/images/campaign/shop.webp" width={1320} height={743} alt="Zest blood orange soda with citrus and ice" />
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
              <p>Delivered chilled in Pune.</p>
              <div role="group" aria-label="Sample product options">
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
      <div className={styles.query}><GoogleMark /> blood orange soda near me <Search size={18} /></div>
      <div role="group" aria-label="Compare search snippets" className={styles.switcher}>
        <button type="button" aria-pressed={!local} onClick={() => setLocal(false)}>Before SEO</button>
        <button type="button" aria-pressed={local} onClick={() => setLocal(true)}>After SEO</button>
      </div>
      <div className={styles.snippet} aria-live="polite">
        <small>{local ? "zest.example / stockists / pune" : "zest.example"}</small>
        <strong>{local ? "Where to buy Zest in Pune" : "Zest | Home"}</strong>
        <p>{local ? "Find your nearest cafe, check opening hours or order blood orange soda for delivery in Pune." : "Welcome to Zest. Explore our flavours and discover our story."}</p>
      </div>
      <Photo name={local ? "cafe" : "zest"} alt={local ? "Zest at a local cafe" : "Zest soda"} />
    </div>
  );
}

function LinkedInPost() {
  const [trade, setTrade] = useState(false);
  return (
    <div className={styles.post}>
      <div className={styles.platform}><b className={styles.inMark}>in</b>LinkedIn</div>
      <p><b>Zest</b> &middot; Promoted</p>
      <p>Run a cafe in Pune? Try blood orange on your summer menu.</p>
      <Photo name="cafe" alt="Two red Zest cans on a Pune cafe counter" />
      <button type="button" aria-expanded={trade} onClick={() => setTrade(!trade)}>
        {trade ? "Hide targeting" : "Who sees this post?"} <span>{trade ? "−" : "+"}</span>
      </button>
      {trade && <p>Pune cafe owners, restaurant managers and beverage buyers.</p>}
    </div>
  );
}

function BrandKit() {
  const [packaging, setPackaging] = useState(true);
  return (
    <div className={styles.identity}>
      <Photo name={packaging ? "identity" : "zest"} alt={packaging ? "Zest packaging, printed coaster and colour samples" : "Cream lettering on the red Zest can"} />
      <div className={styles.switcher} role="group" aria-label="Brand applications">
        <button type="button" aria-pressed={packaging} onClick={() => setPackaging(true)}>Packaging</button>
        <button type="button" aria-pressed={!packaging} onClick={() => setPackaging(false)}>Product ad</button>
      </div>
    </div>
  );
}

const plans = [
  [
    ["opening", "YouTube short", "Introduce the flavour"],
    ["zest", "Google Ads", "Reach shoppers looking for soda"],
    ["shop", "Website checkout", "Measure six-pack orders"],
  ],
  [
    ["identity", "Trade catalogue", "Show the range and case sizes"],
    ["cafe", "LinkedIn post", "Offer samples to cafe owners"],
    ["zest", "Enquiry form", "Track wholesale requests"],
  ],
];

function WeeklyPlan() {
  const [audience, setAudience] = useState(0);
  return (
    <div className={styles.plan}>
      <strong>Zest / Weekly plan</strong>
      <div role="group" aria-label="Choose a target audience" className={styles.switcher}>
        {["Shoppers", "Cafe owners"].map((name, i) => (
          <button key={name} type="button" aria-pressed={audience === i} onClick={() => setAudience(i)}>{name}</button>
        ))}
      </div>
      <div aria-live="polite">
        {plans[audience].map(([image, channel, outcome]) => (
          <div key={channel} className={styles.task}>
            <Photo name={image} alt="" /><span><b>{channel}</b>{outcome}</span>
          </div>
        ))}
      </div>
    </div>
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
