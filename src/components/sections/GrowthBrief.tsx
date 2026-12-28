"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronsLeftRight, Coffee, House, Minus, Plus, Search, Store } from "lucide-react";
import { briefs } from "@/config/process";
import { portfolioProjects } from "@/config/portfolio";
import s from "./GrowthBrief.module.css";

type Brief = (typeof briefs)[number];
type Goal = { goal: number; onGoal: (index: number) => void };

function Studio() {
  const [index, show] = useState(0);
  const project = portfolioProjects[index];
  const shot = project.screenshots[0];
  const [failed, setFailed] = useState<string[]>([]);
  return (
    <figure>
      <div className={s.desk}>
        <div className={s.monitor} key={shot.url}>
          {failed.includes(shot.url) ? <strong>{project.title}</strong> :
            <Image src={shot.url} alt={shot.alt} width={shot.width} height={shot.height}
              onError={() => setFailed(items => [...items, shot.url])} />}
        </div>
      </div>
      <figcaption className={s.caption}>
        <span aria-live="polite">Built by Growfinity<strong>{project.title}</strong></span>
        <button aria-label="Previous website" onClick={() => show((index + portfolioProjects.length - 1) % portfolioProjects.length)}><ArrowLeft /></button>
        <button aria-label="Next website" onClick={() => show((index + 1) % portfolioProjects.length)}><ArrowRight /></button>
      </figcaption>
    </figure>
  );
}

function Research({ goal, onGoal }: Goal) {
  const brief = briefs[goal];
  return (
    <>
      <div className={s.map}>
        <svg viewBox="0 0 540 240" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <pattern id="streets" width="92" height="65" patternTransform="rotate(-22)" patternUnits="userSpaceOnUse">
              <path d="M0 0H92V65H0Z M28 0V65 M0 38H92 M65 0V38" stroke="#fff8e3" strokeWidth="4" fill="none"/>
            </pattern>
          </defs>
          <rect width="540" height="240" fill="url(#streets)"/>
          <path d="M-10 132Q85 90 173 151T305 150T411 126T555 68" fill="none" stroke="#95c4c1" strokeWidth="23"/>
          <path d="M-10 210L189 134L300 4L555 82 M174 -10L260 100L484 248" fill="none" stroke="#fffcf2" strokeWidth="12"/>
          <path key={goal} className={s.route} d={goal ? "M394 177L260 100L275 80" : "M105 60L174 42L226 108L275 80"} />
        </svg>
        <span className={s.store}><Store size={18}/>Aundh</span>
        {briefs.map(({buyer,place},i) => (
          <button key={buyer} aria-pressed={goal === i} onClick={() => onGoal(i)} title={place}>
            {i ? <Coffee size={18}/> : <House size={18}/>}{buyer}
          </button>
        ))}
      </div>
      <div className={s.finding} aria-live="polite">
        <div key={goal} className={s.enter}>
          <span><Search size={17}/>{brief.search}</span>
          <h3>“{brief.question}”</h3>
          <p>{brief.action}</p>
        </div>
      </div>
    </>
  );
}

function Compare({ brief }: { brief: Brief }) {
  const [split, move] = useState(50);
  return (
    <>
      <div className={s.compare}>
        <div className={s.site} data-trade={brief === briefs[1]}>
          <div><small>{brief.offer}</small><strong>{brief.headline}</strong><span>{brief.button} ↗</span></div>
        </div>
        <div className={s.old} data-trade={brief === briefs[1]} style={{clipPath: "inset(0 " + (100-split) + "% 0 0)"}}>
          <strong>Our furniture</strong><span>Contact us</span>
        </div>
        <div className={s.handle} style={{left:split+"%"}}><ChevronsLeftRight /></div>
        <input type="range" min="0" max="100" aria-label="Compare the showroom and competitor websites"
          aria-valuetext={split+"% showroom, "+(100-split)+"% competitor"} value={split} onChange={e => move(+e.target.value)} />
      </div>
      <div className={s.ends}>
        <button onClick={() => move(100)}>← Your site</button>
        <button onClick={() => move(0)}>Competitor →</button>
      </div>
      <p>{brief.gap}</p>
    </>
  );
}

function Week({ brief }: { brief: Brief }) {
  const [open, setOpen] = useState(2);
  const [done, setDone] = useState<number[]>([]);
  return (
    <div className={s.week}>
      {brief.week.map(([task,team,detail],i) => (
        <div key={task} data-open={open === i}>
          <button className={s.day} aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{["Mon","Tue","Wed","Thu","Fri"][i]}</span>
            <strong>{task}</strong>
            {done.includes(i) ? <Check/> : open === i ? <Minus/> : <Plus/>}
          </button>
          {open === i && <div className={s.enter}>
            <p><b>{team}</b> · {detail}</p>
            <button className={s.complete} onClick={() => {
              if (done.includes(i)) setDone(done.filter(day => day !== i));
              else {
                setDone([...done,i]);
                const next = brief.week.findIndex((_,day) => day > i && !done.includes(day));
                if (next >= 0) setOpen(next);
              }
            }}>{done.includes(i) ? "Undo" : "Mark done"} <Check size={15}/></button>
          </div>}
        </div>
      ))}
      <div className={s.progress} aria-live="polite">
        {done.length === 5 ? "Week complete" : "Try the weekly plan"}
        {brief.week.map(([task],i) => <i key={task} data-done={done.includes(i)}/>)}
      </div>
    </div>
  );
}

function Report({ brief }: { brief: Brief }) {
  const [day, select] = useState(13);
  const max = Math.max(...brief.current, ...brief.previous);
  const x = (i: number) => i * 520 / 13;
  const y = (v: number) => 170 - 160 * v / max;
  const line = (values: readonly number[]) => values.map((v,i) => x(i)+","+y(v)).join(" ");
  const [previous,current] = [brief.previous[day],brief.current[day]];
  return (
    <>
      <div className={s.numbers} aria-live="polite">
        <span>{brief.metric} by day {day+1}</span>
        <strong>{previous} → <em>{current}</em></strong>
      </div>
      <div className={s.plot}>
        <svg viewBox="-8 0 536 182" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 10H520M0 50H520M0 90H520M0 130H520M0 170H520" stroke="currentColor" opacity=".13"/>
          <polygon points={"0,170 "+line(brief.current)+" 520,170"} fill="#ef76552b"/>
          <polyline points={line(brief.previous)} fill="none" stroke="#766961" strokeDasharray="7 5" strokeWidth="3"/>
          <polyline points={line(brief.current)} fill="none" stroke="#b43818" strokeWidth="4" strokeLinejoin="round"/>
          <path d={"M"+x(day)+" 0v175"} stroke="currentColor"/>
          <circle cx={x(day)} cy={y(previous)} r="6" fill="#766961"/>
          <circle cx={x(day)} cy={y(current)} r="7" fill="#b43818"/>
        </svg>
        <input type="range" aria-label="Compare cumulative results by day" min={1} max={14} value={day+1}
          onChange={e => select(+e.target.value-1)} />
      </div>
      <table className={s.table}>
        <thead><tr><th>Full fortnight</th><th>Previous</th><th>Latest</th></tr></thead>
        <tbody>
          <tr><th>People reached</th>{brief.reach.map((n,i) => <td key={i}>{n.toLocaleString("en-IN")}</td>)}</tr>
          <tr><th>Ad spend</th>{brief.spend.map((n,i) => <td key={i}>₹{n.toLocaleString("en-IN")}</td>)}</tr>
        </tbody>
      </table>
      <p>{brief.insight}</p>
    </>
  );
}

export function GrowthBrief({ slug, goal, onGoal }: Goal & { slug: string }) {
  const brief = briefs[goal];
  return (
    <div className={s.brief}>
      {slug === "about" ? <Studio/> : <>
        <div className={s.context}>
          <span>Fictional Pune showroom · Sample data</span>
          {slug !== "process" && <select aria-label="Showroom goal" value={goal} onChange={e => onGoal(+e.target.value)}>
            {briefs.map((b,i) => <option key={b.goal} value={i}>{b.goal}</option>)}
          </select>}
        </div>
        {slug === "process" && <Research goal={goal} onGoal={onGoal}/>}
        {slug === "stage-02" && <Compare brief={brief}/>}
        {slug === "stage-03" && <Week key={goal} brief={brief}/>}
        {slug === "stage-04" && <Report brief={brief}/>}
      </>}
    </div>
  );
}
