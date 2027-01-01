import { useEffect, useRef } from "react";
import s from "./ServiceTools.module.css";

const tools: Record<string, string[]> = {
  meta: ["Meta Ads Manager", "Instagram Reels", "Facebook Feed", "Meta Pixel", "Instant Forms", "WhatsApp"],
  google: ["Google Ads", "Keyword Planner", "Search terms", "Google Analytics", "Tag Manager", "Conversion tracking"],
  "service-youtube-linkedin-boosting": ["YouTube Studio", "Google Ads", "Shorts", "Video campaigns", "Audience retention", "YouTube Analytics"],
  linkedin: ["Campaign Manager", "Lead Gen Forms", "Sponsored Content", "Insight Tag", "Matched Audiences"],
  "service-website-design-development": ["TypeScript", "React", "Next.js", "Python", "Node.js", "JavaScript", "Tailwind CSS", "MongoDB", "HTML", "SCSS", "GSAP"],
  "service-seo-optimisation": ["Search Console", "PageSpeed Insights", "Business Profile", "Google Analytics", "Rich Results Test"],
  "service-branding-creative-design": ["Visual identity", "Typography", "Packaging", "Campaign artwork", "Brand guidelines"],
  "service-digital-marketing": ["Audience research", "Competitor analysis", "Weekly plans", "Campaign testing", "Fortnightly reports"],
};
const solutions = ["Custom website development", "Enterprise application development", "Business application development", "E-commerce development"];
const scrollSpeed = 42; // CSS pixels per second

function Strip({ items, title, plain=false }: {items:string[]; title:string; plain?:boolean}) {
  return <div className={s.window} data-plain={plain}>
    <div className={s.track}>
      {[0,1].map(copy=><ul key={copy} aria-label={title} aria-hidden={copy===1}>
        {items.map(item=><li key={item}>{item}</li>)}
      </ul>)}
    </div>
  </div>;
}

export function ServiceTools({ service }: { service:string }) {
  const root = useRef<HTMLDivElement>(null);
  const web = service === "service-website-design-development";
  useEffect(()=>{
    const node = root.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry])=>{
      node.toggleAttribute("data-visible",entry.isIntersecting);
    });
    const trackObserver = new ResizeObserver((entries) => {
      for (const { target, contentRect } of entries) {
        if (target instanceof HTMLElement && contentRect.width > 0) {
          // Each track contains two copies and travels the width of one copy per loop.
          target.style.setProperty("--loop-duration", `${contentRect.width / (2 * scrollSpeed)}s`);
        }
      }
    });
    observer.observe(node);
    node.querySelectorAll(`.${s.track}`).forEach((track) => trackObserver.observe(track));
    return () => {
      observer.disconnect();
      trackObserver.disconnect();
    };
  }, [service]);
  if (!tools[service]) return null;
  return <div className={s.tools} ref={root}>
    {web && <Strip title="What we build" items={solutions} plain/>}
    <Strip title={web ? "Development technologies" : "Tools and capabilities"} items={tools[service]}/>
  </div>;
}
