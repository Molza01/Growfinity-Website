"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Clock3, CalendarDays, Store, Coffee, House, Minus, Plus, Search } from "lucide-react";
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
      <div className={s.buyers} role="group" aria-label="Choose a showroom customer">
        {briefs.map(({ buyer }, i) => (
          <button key={buyer} type="button" aria-pressed={goal === i} onClick={() => onGoal(i)}>
            {i ? <Coffee size={19} aria-hidden /> : <House size={19} aria-hidden />}
            {buyer}
          </button>
        ))}
      </div>
      <div className={s.research} aria-live="polite" aria-atomic="true">
        <div className={s.showroom} data-trade={goal === 1}>
          <div key={goal} className={s.enter}>
            <span>{brief.buyer} in {brief.place}</span>
            <h3>“{brief.question}”</h3>
          </div>
        </div>
        <div className={s.finding} key={brief.search}>
          <span><Search size={17} aria-hidden />{brief.search}</span>
          <p><strong>Our plan</strong> {brief.action}</p>
        </div>
      </div>
    </>
  );
}

function Compare({ brief }: { brief: Brief }) {
  const [competitor, setCompetitor] = useState(false);
  const [exploring, setExploring] = useState(false);
  const trade = brief === briefs[1];
  const nextStep = competitor
    ? trade ? "Choose a finish" : "Choose a Saturday slot"
    : "Leave a message";
  const outcome = trade
    ? "The buyer has to wait for a reply to find out if 40 chairs can arrive in time."
    : "The buyer still needs to ask if the chair is on display this Saturday.";

  return (
    <>
      <div className={s.buyers} role="group" aria-label="Compare showroom websites">
        {[false, true].map(other => (
          <button type="button" key={String(other)} aria-pressed={competitor === other}
            onClick={() => {
              setCompetitor(other);
              setExploring(false);
            }}>
            {other ? <Store size={18} aria-hidden /> : <House size={18} aria-hidden />}
            {other ? "Competitor" : "Your site"}
          </button>
        ))}
      </div>
      <div className={s.research}>
        <div className={s.browserBar} aria-hidden="true">
          <i />{competitor ? "studio" : "showroom"}.example/{trade ? "dining-chairs" : "armchairs"}
        </div>
        <div className={s.preview} data-trade={trade} data-competitor={competitor}>
          <div className={s.enter} key={String(competitor)}>
            <small>{competitor ? brief.offer : trade ? "From ₹3,500 per chair" : "Living room collection"}</small>
            <h3>{competitor ? brief.headline : trade ? "Dining chairs" : "Lounge chairs"}</h3>
          </div>
          <button type="button" aria-expanded={exploring} onClick={() => setExploring(!exploring)}>
            {exploring ? <><ArrowLeft size={16} aria-hidden />Back</>
              : <>{competitor ? brief.button : "Contact us"}<ArrowRight size={16} aria-hidden /></>}
          </button>
        </div>
        <div className={s.analysis} aria-live="polite" aria-atomic="true">
          <div className={s.enter} key={String(competitor) + exploring}>
            {exploring ? <>
              <strong>{competitor ? <Check size={18} /> : <Clock3 size={18} />}{nextStep}</strong>
              {competitor ? <SampleChoice trade={trade} /> : <p>{outcome}</p>}
            </> : <>
              <strong><CalendarDays size={18} />{brief.question}</strong>
              <p>{competitor ? brief.gap : trade
                ? "A price per chair tells us the cost, but can the shop meet the opening date?"
                : "The chair is easy to find. There is no way to check Saturday availability."}</p>
            </>}
          </div>
        </div>
      </div>
    </>
  );
}

function SampleChoice({ trade }: { trade: boolean }) {
  const [selected, select] = useState("");
  const choices = trade ? ["Oak", "Walnut", "Teak"] : ["10 am", "1 pm", "4 pm"];
  return (
    <>
      <div className={s.options} role="group" aria-label={trade ? "Sample finishes" : "Sample times"}>
        {choices.map(choice => (
          <button key={choice} type="button" aria-pressed={selected === choice} onClick={() => select(choice)}>
            {selected === choice && <Check size={15} aria-hidden />}{choice}
          </button>
        ))}
      </div>
      <p>{selected
        ? trade ? `Sample quote: 40 chairs in ${selected.toLowerCase()}, delivered in 10 days.`
                : `Sample visit: Saturday at ${selected} in Aundh. The chair is on display.`
        : trade ? "See how the buyer can check the delivery window before calling."
                : "The buyer can pick a time without waiting for a call back."}</p>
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
        {slug === "stage-02" && <Compare key={goal} brief={brief}/>}
        {slug === "stage-03" && <Week key={goal} brief={brief}/>}
        {slug === "stage-04" && <Report brief={brief}/>}
      </>}
    </div>
  );
}
