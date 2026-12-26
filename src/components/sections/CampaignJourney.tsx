import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { processStages } from "@/config/process";
import { servicesList } from "@/config/services";
import styles from "./CampaignJourney.module.css";

const scenes = [
  ["services", "Our services", "Where would you start?", ""],
  ["service-youtube-linkedin-boosting", "YouTube promotion", "Hear that fizz?", "We open on the crack of the tab. Before anyone can skip, they’ve heard the fizz and seen the can. We test different cuts to see which one keeps people watching."],
  ["linkedin", "LinkedIn promotion", "Who stocks the fridge?", "A café owner needs to know more than how it tastes. We’d put a wholesale offer in front of buyers and invite them to request a sample."],
  ["service-website-design-development", "Website design & development", "A six-pack in a few taps.", "We build the page behind the ad. On a phone, you can check delivery, choose a pack and see the full price before you pay."],
  ["service-seo-optimisation", "SEO & digital marketing", "What’s in the can?", "People search for ingredients, sugar content and stockists. We use those questions to plan useful pages, then track which searches lead to orders."],
  ["service-branding-creative-design", "Branding & creative design", "You’d know it anywhere.", "The tall lettering. That yellow label. We carry the same details from the can to the shop display, so the drink you saw yesterday is easy to spot today."],
  ["about", "About Growfinity Digital Solutions", "Back in the studio.", "We’re a team of designers, developers and marketers in Pune. We made up Zest to show you how we work together. With your business, we start with a conversation."],
  ...processStages.map((step,i) => [i ? "stage-"+step.number : "process", "How we work", step.title, step.description]),
];

const aliases: Record<number,string> = {4:"service-digital-marketing",6:"philosophy"};
const labels = ["Explore", "YouTube", "LinkedIn", "Website", "Search", "Brand", "About"];
const targets: Record<string,string> = {"meta-ads":"meta-campaign","google-ads":"google-campaign"};
export const chapterStart = 3.3;
export const journeyLength = chapterStart + scenes.length - .5;

export function ChapterAnchors() {
  return scenes.map(([id],i) => <div key={id} className={styles.anchor} data-marker style={{top:`calc(var(--approach, 0px) + ${(chapterStart+i)*100}svh)`}}>
    <div id={id} />{aliases[i] && <div id={aliases[i]}/>}
  </div>);
}

function Can() {
  return <div className={styles.camera} aria-hidden="true">
    <div data-model className={styles.model}>
      {Array.from({length:48},(_,i) => <i key={i} style={{
        "--light": "rgba(49,12,0,"+(.21*(1-Math.cos((i-20)*Math.PI/24)))+")",
        transform:`rotateY(${(i-23.5)*7.5}deg) translateZ(.5em)`,
        backgroundPosition:`${100*i/47}% center`
      } as CSSProperties}/>)}
      <b className={styles.lid}><span/></b>
      <b className={styles.base}/>
    </div>
  </div>;
}

export function CampaignJourney() {
  return <div data-journey className={styles.journey}>
    <div className={styles.studio} data-studio />
    <Can/>
    {scenes.map(([id,label,title,copy],i) => {
      const service = servicesList.find(item=>"service-"+item.id === (i === 2 ? scenes[1][0] : id));
      const step = processStages[i-7];
      return <section key={id} data-slug={id} className={styles.panel} data-panel data-side={i===6?"center":i%2 || step ?"right":"left"}>
        <div className={styles.copy}>
          {i===1 && <div aria-hidden="true" className={styles.viewfinder}><span>REC</span><b>00:00:06</b></div>}
          {i===2 && <div aria-hidden="true" className={styles.wholesale}><b>Stock Zest</b><span>Wholesale enquiries &#8599;</span></div>}
          {i===3 && <div aria-hidden="true" className={styles.store}><b>zest</b><span>Six cans &nbsp; &middot; &nbsp; Add to bag +</span></div>}
          {i===5 && <div aria-hidden="true" className={styles.swatch}><i/><i/><i/></div>}
          {step && i<10 && <div aria-hidden="true" className={styles.dial}/>}
          <p className={styles.label}>{label}{step && "   /   "+step.number}</p>
          <h2>{title}</h2>
          {i===0 ? <nav aria-label="Service index">{servicesList.map(s=><a key={s.id} href={"#"+(targets[s.id] || "service-"+s.id)}>{s.title}<ArrowUpRight size={17}/></a>)}</nav> :
          <p className={styles.body}>{copy}</p>}
          {step && <p className={styles.note}>{step.collaborationNote}</p>}
          {service && <a className={styles.link} href="#contact" onClick={()=>window.dispatchEvent(new CustomEvent("growfinity:select-service",{detail:{service:service.title}}))}>Talk to us <ArrowUpRight size={17}/></a>}
          {i===6 && <a className={styles.link} href="#process">How we work &darr;</a>}
          {i===10 && <a className={styles.link} href="#work">See our work &darr;</a>}
        </div>
      </section>;
    })}
    <nav className={styles.rail} aria-label="Campaign chapters">
      {scenes.map(([id],i)=><a key={id} href={"#"+id}>{labels[i] || processStages[i-7].number}</a>)}
    </nav>
  </div>;
}

// x, y, scale, pitch, spin, roll. The overhead view turns the pull tab into a dial.
const poses = [
  [73,51,1, -12,0,12],[28,51,1.14,-19,-12,-14],[73,50,.85,-8,10,8],
  [28,50,.84,-15,-5,-9],[73,51,1.75,-86,142,0],[28,51,1.14,-10,360,14],
  [50,82,.27,-12,362,-9],[26,51,1.65,-90,360,0],[26,51,1.65,-90,450,0],
  [26,51,1.65,-90,540,0],[26,51,1,-12,720,-12]
];
const colors = ["#ffdbb1","#441311","#19283a","#f5e9d3","#f8b860","#8f2216","#231811","#281917","#43221c","#633027","#f8f6f0"];
const clamp = (v:number)=>Math.max(0,Math.min(1,v));
const smooth = (x:number)=>{const t=clamp(x);return t*t*(3-2*t)};

export function createJourney(stage: HTMLElement, thumbnail: HTMLElement) {
  const root = stage.querySelector<HTMLElement>("[data-journey]")!;
  const model = root.querySelector<HTMLElement>("[data-model]")!;
  const studio = root.querySelector<HTMLElement>("[data-studio]")!;
  const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-panel]"));
  const rail = root.querySelectorAll(":scope > nav > a");
  let origin:number[] = [];
  const measure = ()=>{
    const rect=thumbnail.getBoundingClientRect(), screen=stage.getBoundingClientRect();
    origin=[100*(rect.left+rect.width/2-screen.left)/screen.width,100*(rect.top+rect.height/2-screen.top)/screen.height,rect.width*.36/model.offsetWidth,-10,0,12];
  };
  measure();
  const draw = (progress:number)=>{
    const p=Math.min(poses.length-1,progress-chapterStart);
    const entry=smooth((p+.86)/.8);
    root.style.visibility=entry ? "visible":"hidden";
    root.inert=entry<.6;
    root.style.opacity=String(smooth((p+.86)/.36));
    if(!entry)return;
    const i=Math.max(0,Math.floor(p)), next=Math.min(i+1,poses.length-1);
    const t=p<0?entry:smooth((p-i-.12)/.76);
    const from=p<0?origin:poses[i], to=p<0?poses[0]:poses[next];
    const [x,y,size,pitch,spin,roll]=from.map((v,k)=>v+(to[k]-v)*t);
    model.parentElement!.style.perspectiveOrigin=x+"% "+y+"%";
    model.style.left=x+"%";
    model.style.top=y+"%";
    model.style.transform=`translate(-50%,-50%) scale(${size}) rotateZ(${roll}deg) rotateX(${pitch}deg) rotateY(${spin + (i < 3 && p>=0 ? 51*Math.sin(Math.PI*t) : 0)}deg)`;
    root.style.backgroundColor=`color-mix(in srgb, ${colors[i]} ${100-100*t}%, ${colors[next]})`;
    root.style.color=(p>=.5 && p<2.5)||(p>=4.5 && p<9.5)?"#fff7ed":"#201712";
    studio.style.opacity=String(.58*smooth(1-Math.abs(p-6)));
    panels.forEach((panel,index)=>{
      const d=index-p;
      const alpha=1-smooth((Math.abs(d)-.16)/.34);
      panel.style.visibility=alpha?"visible":"hidden";
      panel.style.opacity=String(alpha);
      panel.inert=Math.abs(d)>.5;
      if(alpha)panel.style.transform=index>=7?`translateX(${d*66}%)`:`translateY(${d*12}%)`;
      rail[index]?.toggleAttribute("data-current",Math.round(p)===index);
    });
  };
  return {draw,measure,reset:()=>{
    [root,model,model.parentElement!,studio,...panels].forEach(el=>{el.removeAttribute("style");el.inert=false});
  }};
}
