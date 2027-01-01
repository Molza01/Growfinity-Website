"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Clock3, CalendarDays, Store, Coffee, House, Search } from "lucide-react";
import { briefs, showroomReport } from "@/config/process";
import s from "./GrowthBrief.module.css";

type Brief = (typeof briefs)[number];
type Goal = { goal: number; onGoal: (index: number) => void };

function AboutPreview() {
  return (
    <dl className={s.studioServices}>
      <div><dt>Brand</dt><dd>Identity and creative people recognise across print, web and ads.</dd></div>
      <div><dt>Web</dt><dd>Websites, stores and applications built around what visitors need to do.</dd></div>
      <div><dt>Marketing</dt><dd>Search and paid campaigns measured against the enquiries or sales you need.</dd></div>
    </dl>
  );
}

function Research({ goal, onGoal }: Goal) {
  const brief = briefs[goal];
  return (
    <>
      <div className={s.buyers} role="group" aria-label="Switch showroom buyer">
        {briefs.map(({ buyer }, i) => (
          <button key={buyer} type="button" aria-pressed={goal === i} aria-controls="showroom-research-preview" onClick={() => onGoal(i)}>
            {i ? <Coffee size={19} aria-hidden /> : <House size={19} aria-hidden />}
            {buyer}
          </button>
        ))}
      </div>
      <div id="showroom-research-preview" className={s.research} aria-live="polite" aria-atomic="true">
        <div className={s.showroom} data-trade={goal === 1}>
          <div key={goal} className={s.enter}>
            <span>{brief.buyer} in {brief.place}</span>
            <h3>“{brief.question}”</h3>
          </div>
        </div>
        <div className={s.finding} key={brief.search}>
          <span><Search size={17} aria-hidden /><b className={s.searchLabel}>Search:</b> {brief.search}</span>
          <p><strong>Recommended action</strong> {brief.action}</p>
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
          <button type="button" key={String(other)} aria-pressed={competitor === other} aria-controls="showroom-site-preview"
            onClick={() => {
              setCompetitor(other);
              setExploring(false);
            }}>
            {other ? <Store size={18} aria-hidden /> : <House size={18} aria-hidden />}
            {other ? "Competitor" : "Your site"}
          </button>
        ))}
      </div>
      <div id="showroom-site-preview" className={s.research}>
        <div className={s.browserBar} aria-hidden="true">
          <i />
          <strong>{competitor ? "Competitor" : "Your site"}</strong>
          <span>{competitor ? "studio" : "showroom"}.example/{trade ? "dining-chairs" : "armchairs"}</span>
        </div>
        <div className={s.preview} data-trade={trade} data-competitor={competitor}>
          <div className={s.enter} key={String(competitor)}>
            <small>{competitor ? brief.offer : trade ? "From ₹3,500 per chair" : "Living room collection"}</small>
            <h3>{competitor ? brief.headline : trade ? "Dining chairs" : "Lounge chairs"}</h3>
          </div>
          <button type="button" aria-expanded={exploring} aria-controls="showroom-site-next-step" onClick={() => setExploring(!exploring)}>
            {exploring ? <><ArrowLeft size={16} aria-hidden />Back</>
              : <>{competitor ? brief.button : "Contact us"}<ArrowRight size={16} aria-hidden /></>}
          </button>
        </div>
        <div id="showroom-site-next-step" className={s.analysis} aria-live="polite" aria-atomic="true">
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

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri"];

function Week({ brief }: { brief: Brief }) {
  const [open, setOpen] = useState(2);
  const [done, setDone] = useState<number[]>([]);
  const [task, team, detail] = brief.week[open];

  function toggleDone() {
    if (done.includes(open)) {
      setDone(done.filter(day => day !== open));
      return;
    }

    setDone([...done, open]);
    const next = brief.week.findIndex((_, day) => day > open && !done.includes(day));
    if (next >= 0) setOpen(next);
  }

  return (
    <div className={s.week}>
      <div className={s.weekDays} role="group" aria-label="Preview a day in the weekly plan">
        {weekdays.map((day, index) => (
          <button key={day} type="button" aria-pressed={open === index} aria-controls="showroom-week-task"
            onClick={() => setOpen(index)}>
            {day}{done.includes(index) && <Check size={14} role="img" aria-label="Completed" />}
          </button>
        ))}
      </div>
      <div id="showroom-week-task" className={s.weekTask} aria-live="polite">
        <div key={open} className={s.enter}>
          <p className={s.taskOwner}>Responsible team: <b>{team}</b></p>
          <h3>{task}</h3>
          <p>{detail}</p>
        </div>
        <button type="button" className={s.complete} onClick={toggleDone}>
          {done.includes(open) ? "Undo" : "Mark done"} <Check size={15} aria-hidden="true" />
        </button>
      </div>
      <div className={s.progress} aria-live="polite">
        {done.length === brief.week.length ? "Week complete" : `${done.length} of ${brief.week.length} tasks complete`}
        {brief.week.map(([name], i) => <i key={name} data-done={done.includes(i)} aria-hidden="true" />)}
      </div>
    </div>
  );
}

const formatNumber = new Intl.NumberFormat("en-IN");
const formatMoney = new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0,
});

function Report() {
  const { channels, workCosts, revenue, grossProfit } = showroomReport;
  const marketingCosts = workCosts.map((cost, i) =>
    channels.reduce<number>((total, channel) => total + channel.spend[i], cost)
  );
  const roi = grossProfit.map((profit, i) => Math.round(100 * (profit - marketingCosts[i]) / marketingCosts[i]));

  return (
    <section className={s.report} aria-labelledby="report-example-title">
      <header className={s.reportHeader}>
        <h3 id="report-example-title">Sample showroom report</h3>
        <p>Fictional figures · Previous 14 days → Latest 14 days</p>
      </header>
      <div className={s.reportMetrics}>
        <div><span>Total marketing cost</span><strong>{marketingCosts.map(formatMoney.format).join(" → ")}</strong></div>
        <div><span>Tracked sales revenue</span><strong>{revenue.map(formatMoney.format).join(" → ")}</strong></div>
        <div><span>Marketing ROI</span><strong>{roi.map(value => value + "%").join(" → ")}</strong></div>
      </div>
      <table className={s.reportTable}>
        <caption className="sr-only">Results by channel, previous and latest fortnights</caption>
        <thead><tr><th scope="col">Channel / work done</th><th scope="col">Ad spend</th><th scope="col">Impressions</th><th scope="col">Booked visits</th></tr></thead>
        <tbody>
          {channels.map(({ name, change, spend, impressions, bookings }) => (
            <tr key={name}>
              <th scope="row">{name}<small>{change}</small></th>
              <td>{spend.map(formatMoney.format).join(" → ")}</td>
              <td>{impressions.map(formatNumber.format).join(" → ")}</td>
              <td>{bookings.join(" → ")}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className={s.reportNotes}>
        <p><b>ROI basis:</b> (Gross profit from tracked sales − marketing cost) ÷ marketing cost. Gross profit: {grossProfit.map(formatMoney.format).join(" → ")}. Cost includes ads and campaign work.</p>
        <p><b>Next decision:</b> Keep Google’s tighter search targeting and test an extra showroom slot before raising the budget.</p>
      </div>
    </section>
  );
}

export function GrowthBrief({ slug, goal, onGoal }: Goal & { slug: string }) {
  const brief = briefs[goal];
  return (
    <div className={s.brief}>
      {slug === "about" ? <AboutPreview /> : slug === "stage-04" ? <Report /> : <>
        <div className={s.context}>
          <span>Showroom example</span>
          {slug !== "process" && <select aria-label="Showroom goal" value={goal} onChange={e => onGoal(+e.target.value)}>
            {briefs.map((b,i) => <option key={b.goal} value={i}>{b.goal}</option>)}
          </select>}
        </div>
        {slug === "process" && <Research goal={goal} onGoal={onGoal}/>}
        {slug === "stage-02" && <Compare key={goal} brief={brief}/>}
        {slug === "stage-03" && <Week key={goal} brief={brief}/>}
      </>}
    </div>
  );
}
