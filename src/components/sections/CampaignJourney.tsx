import { useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { GrowthBrief } from "./GrowthBrief";
import { CampaignVisual } from "./CampaignVisual";
import { processStages } from "@/config/process";
import { servicesList } from "@/config/services";
import { ServiceTools } from "./ServiceTools";
import styles from "./CampaignJourney.module.css";

const scenes = [
  ["services", "Our services", "Explore our services", ""],
  ["service-youtube-linkedin-boosting", "YouTube Ads", "Open with the fizz.", "Play the six-second Zest ad. The can cracks open, the blood orange flavour takes centre stage, and the final shot tells viewers where to find it. We test opening shots and track how many viewers keep watching or visit the shop."],
  ["linkedin", "LinkedIn Boosting", "Get on the menu.", "This promoted Zest post shows how we reach café owners and wholesale buyers on LinkedIn. The offer gives them a reason to respond: request a tasting sample before deciding whether to stock the drink. We track sample requests to see how the post performs."],
  ["service-website-design-development", "Website design & development", "From storefront to shopping bag.", "Try the Zest storefront: choose a single can or a six-pack, then add it to the bag to review or remove your selection. We build this kind of shopping experience alongside custom websites and applications for businesses and enterprises."],
  ["service-seo-optimisation", "Search engine optimisation", "Be there when customers search.", "We find the searches your customers use, fix pages that are hard to find or index, and improve the content that answers those searches. Then we track organic visibility and the actions it brings."],
  ["service-branding-creative-design", "Branding & creative design", "Make your brand recognisable.", "We design the identity your team needs to use every day: a logo, colours, typography and guidelines. Then we apply it to the places customers actually see you, from packaging and signage to web pages and ad creative."],
  ["service-digital-marketing", "Digital marketing strategy", "Give each channel a job.", "We start with a business goal, choose the channels and offers that suit each audience, and agree on what to measure before launch. This example shows why a sales campaign and a lead generation campaign need different plans."],
  ["about", "About Growfinity Digital Solutions", "Get found. Get chosen.", "Growfinity is a digital studio for businesses that need their brand, website and marketing to work together. We can build a new presence from the ground up or start with the part of your current setup that needs the most attention."],
  ...processStages.map((step,i) => [i ? "stage-"+step.number : "process", step.label, step.title, step.description]),
];

const labels = ["Explore", "YouTube", "LinkedIn", "Website", "SEO", "Brand", "Strategy", "About", "Research", "Competitors", "Week", "Reports"];
const serviceLinks = [
  ["Branding & creative design", "service-branding-creative-design", "Give the product a recognisable look."],
  ["Website design & development", "service-website-design-development", "Turn a first visit into an order."],
  ["Search engine optimisation", "service-seo-optimisation", "Help local buyers find a stockist."],
  ["Digital marketing strategy", "service-digital-marketing", "Plan the week around customer goals."],
  ["YouTube Ads", "service-youtube-linkedin-boosting", "Test the opening shot of a short video."],
  ["LinkedIn Boosting", "linkedin", "Reach buyers for cafes and shops."],
  ["Google Ads", "google-campaign", "Match the offer to a search."],
  ["Meta Ads", "meta-campaign", "Compare Instagram and Facebook ads."],
];
export const placementTurn = 0.65;
export const searchStart = placementTurn + 0.95;
export const chapterStart = searchStart + 1.05;
type JourneyMode = "services" | "about";
const aboutIndex = scenes.findIndex(([id]) => id === "about");
const serviceScenes = scenes.slice(0, aboutIndex);
const aboutScenes = scenes.slice(aboutIndex);
export const journeyLength = chapterStart + serviceScenes.length - .5;
export const aboutJourneyLength = aboutScenes.length - .5;

function chapters(mode: JourneyMode) {
  return mode === "about" ? aboutScenes : serviceScenes;
}

export function ChapterAnchors({ mode = "services" }: { mode?: JourneyMode }) {
  const offset = mode === "about" ? 0 : chapterStart;
  return chapters(mode).map(([id],i) => <div key={id} className={styles.anchor} data-marker style={{"--marker-top":`calc(var(--approach, 0px) + ${(offset+i)*100}svh)`} as CSSProperties}>
    <div id={id} />{id === "about" && <div id="philosophy"/>}
  </div>);
}

function Can({ turn }: { turn: number }) {
  return <div className={styles.camera} aria-hidden="true">
    <div data-model className={styles.model}>
      <div className={styles.spin} style={{transform: "rotateY(" + turn + "deg)"}}>
      {Array.from({length:48},(_,i) => <i key={i} style={{
        "--light": "rgba(49,12,0,"+(.21*(1-Math.cos((i-20)*Math.PI/24)))+")",
        transform:`rotateY(${(i-23.5)*7.5}deg) translateZ(.5em)`,
        backgroundPosition:`${100*i/47}% center`
      } as CSSProperties}/>)}
      <b className={styles.lid}><span/></b>
      <b className={styles.base}/>
      </div>
    </div>
  </div>;
}

export function CampaignJourney({ mode = "services" }: { mode?: JourneyMode }) {
  const currentScenes = chapters(mode);
  const offset = mode === "about" ? aboutIndex : 0;
  const [goal, setGoal] = useState(0);
  const [highlight, setHighlight] = useState<number | null>(null);
  const turn = highlight === null ? 0 : (highlight < 4 ? -1 : 1) * (12 + highlight % 4 * 8);
  return <div data-journey className={styles.journey}>
    <div className={styles.studio} data-studio />
    {mode === "services" && <Can turn={turn}/>}
    {currentScenes.map(([id,label,title,copy],index) => {
      const i = index + offset;
      const service = servicesList.find(item=>"service-"+item.id === (i === 2 ? scenes[1][0] : id));
      const step = processStages[i - (scenes.length - processStages.length)];
      const inBrief = id === "about" || Boolean(step);
      return <section key={id} data-slug={id} className={styles.panel} data-example={service || inBrief ? "" : undefined} data-brief={inBrief ? "" : undefined} data-panel data-side={inBrief ? (id === "process" || id === "stage-03" ? "right" : "left") : i%2 ? "right" : "left"}>
        <div className={styles.copy}>
          {i === 0 ? (
            <>
              <h2>{title}</h2>
              <p id="service-index-prompt" className={styles.indexPrompt}>
                Select a service to jump to its example in the Zest campaign.
              </p>
              <nav className={styles.index} aria-label="Service examples" aria-describedby="service-index-prompt"
                onPointerLeave={() => setHighlight(null)} onBlur={() => setHighlight(null)}>
                {serviceLinks.map(([name, target], index) => (
                  <a key={target} href={"#" + target}
                    onPointerEnter={() => setHighlight(index)} onFocus={() => setHighlight(index)}
                    onClick={() => setHighlight(null)}>
                    {name}<ArrowUpRight size={19} aria-hidden="true" />
                  </a>
                ))}
              </nav>
              <p className={styles.hint}>{highlight === null ? null : serviceLinks[highlight][2]}</p>
            </>
          ) : (
            <>
              <p className={styles.label}>{label}</p>
              <h2>{title}</h2>
              <p className={styles.body}>{copy}</p>
            </>
          )}
          {service && id !== "service-digital-marketing" && id !== "service-seo-optimisation" && <ServiceTools service={id} />}
          {step?.collaborationNote && <p className={styles.note}>{step.collaborationNote}</p>}
          {id === "service-digital-marketing" && (
            <a className={styles.link} href="/contact?service=digital-marketing">
              Discuss your project <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          )}
          {id==="about" && <a className={styles.link} href="#process">How we work &darr;</a>}
        </div>
        {inBrief && <div className={styles.visual} data-visual>
          <GrowthBrief slug={id} goal={goal} onGoal={setGoal} />
        </div>}
        {service && <div className={styles.visual} data-visual><CampaignVisual slug={id} /></div>}
      </section>;
    })}
    <nav className={styles.rail} aria-label={mode === "about" ? "About and process chapters" : "Campaign chapters"}>
      {currentScenes.map(([id],i)=><a key={id} href={"#"+id}>{labels[i + offset]}</a>)}
    </nav>
  </div>;
}

// The can only appears during the transition into the service selector.
const poses = [[50,56,.76,-12,0,10], [28,51,1.14,-19,-12,-14]];
const colors = ["#ffdbb1","#441311","#19283a","#f5e9d3","#f7d8bc","#881f13","#2a3831","#231811","#281917","#43221c","#633027","#f8f6f0"];
const clamp = (v:number)=>Math.max(0,Math.min(1,v));
const smooth = (x:number)=>{const t=clamp(x);return t*t*(3-2*t)};

export function createJourney(stage: HTMLElement, thumbnail?: HTMLElement) {
  const offset = thumbnail ? 0 : aboutIndex;
  const start = thumbnail ? chapterStart : 0;
  const root = stage.querySelector<HTMLElement>("[data-journey]")!;
  const model = root.querySelector<HTMLElement>("[data-model]");
  const camera = model?.parentElement;
  const studio = root.querySelector<HTMLElement>("[data-studio]")!;
  const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-panel]"));
  const visuals = panels.map(panel => panel.querySelector<HTMLElement>("[data-visual]"));
  const rail = root.querySelectorAll(":scope > nav > a");
  let origin:number[] = [];
  const measure = ()=>{
    if (!thumbnail || !model) return;
    const rect=thumbnail.getBoundingClientRect(), screen=stage.getBoundingClientRect();
    origin=[100*(rect.left+rect.width/2-screen.left)/screen.width,100*(rect.top+rect.height/2-screen.top)/screen.height,rect.width*.36/model.offsetWidth,-10,0,12];
  };
  measure();
  const draw = (progress:number)=>{
    const p=Math.min(panels.length-1,progress-start);
    const entry=smooth((p+.75)/.72);
    root.style.visibility=entry ? "visible":"hidden";
    root.inert=entry<.6;
    root.style.opacity=String(smooth((p+.75)/.36));
    if(!entry)return;
    const i=Math.max(0,Math.floor(p)), next=Math.min(i+1,panels.length-1);
    // Before chapter zero, entry drives only the can. Keep the service index background light.
    const t=smooth((p-i-.12)/.76);
    const opacity = 1 - smooth((p - .1) / .38);
    if (camera) {
      camera.style.opacity = String(opacity);
      camera.style.visibility = opacity ? "visible" : "hidden";
    }
    if (opacity && camera && model) {
      const from = p < 0 ? origin : poses[0];
      const to = p < 0 ? poses[0] : poses[1];
      const [x,y,size,pitch,spin,roll] = from.map((v,k) => v + (to[k]-v)*(p < 0 ? entry : t));
      camera.style.perspectiveOrigin = x+"% "+y+"%";
      model.style.left = x+"%";
      model.style.top = y+"%";
      const yaw = spin + (p >= 0 ? 51*Math.sin(Math.PI*t) : 0);
      model.style.transform = "translate(-50%,-50%) scale("+size+") rotateZ("+roll+"deg) rotateX("+pitch+"deg) rotateY("+yaw+"deg)";
    }
    root.style.backgroundColor=`color-mix(in srgb, ${colors[i + offset]} ${100-100*t}%, ${colors[next + offset]})`;
    const position = p + offset;
    root.style.color=(position>=.5 && position<2.5)||(position>=4.5 && position<10.5)?"#fff7ed":"#201712";
    studio.style.opacity=String(.6*smooth(1-Math.abs(position-aboutIndex)));
    panels.forEach((panel,index)=>{
      const d=index-p;
      const alpha=index + offset >= aboutIndex ? 1-smooth((Math.abs(d)-.34)/.26) : 1-smooth((Math.abs(d)-.25)/.4);
      if (!alpha && panel.style.visibility === "hidden" && panel.inert) return;
      panel.style.visibility=alpha?"visible":"hidden";
      panel.style.opacity=String(alpha);
      panel.inert=Math.round(p)!==index;
      if (alpha) {
        panel.style.transform = "translateY(" + d * 7 + "%)";
        const visual = visuals[index];
        if (visual) visual.style.transform = "translateY(" + d * 15 + "%) scale(" + (1 - Math.abs(d) * .14) + ")";
      }
      rail[index]?.toggleAttribute("data-current",Math.round(p)===index);
    });
  };
  return {draw,measure,reset:()=>{
    [root,model,camera,studio,...panels,...visuals].forEach(el=>{
      if (!el) return;
      el.removeAttribute("style");
      el.inert=false;
    });
  }};
}
