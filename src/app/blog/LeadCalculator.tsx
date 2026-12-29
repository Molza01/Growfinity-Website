"use client";

import { useState } from "react";
import s from "./blog.module.css";

export function LeadCalculator() {
  const [spend,setSpend] = useState("6000");
  const [count,setCount] = useState("10");
  const valid = spend.trim() && +spend >= 0 && +count > 0 && Number.isInteger(+count);
  return <div className={s.calc}>
    <h3>What does one qualified lead cost you?</h3>
    <label>Ad spend (₹)<input type="number" min="0" step="0.01" value={spend} onChange={e=>setSpend(e.target.value)}/></label>
    <label>Qualified leads<input type="number" min="1" value={count} onChange={e=>setCount(e.target.value)}/></label>
    <output aria-live="polite">{valid ? "₹"+(+spend / +count).toLocaleString("en-IN",{maximumFractionDigits:2})+" per qualified lead" : "Enter your spend and at least one qualified lead."}</output>
  </div>;
}
