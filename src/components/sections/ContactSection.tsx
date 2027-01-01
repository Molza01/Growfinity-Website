"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Phone, Plus, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { servicesList } from "@/config/services";
import styles from "./ContactSection.module.css";

const topics = {
  "meta-ads": ["Meta Ads", "Who should see your ads?", "We sell handmade bags and want more orders from Instagram."],
  "google-ads": ["Google Ads", "What do customers search for?", "We want calls from people searching for a local kitchen designer."],
  "website-design-development": ["Website", "What should visitors be able to do?", "We want customers to check availability and book a studio online."],
  "branding-creative-design": ["Branding", "What should people remember?", "Our coffee needs packaging that stands out on a crowded shelf."],
  "seo-optimisation": ["SEO", "Where do you want to be found?", "We want our Baner showroom to appear in local furniture searches."],
  "youtube-linkedin-boosting": ["YouTube Ads & LinkedIn Boosting", "Who should discover your content?", "We want our product demos to reach more founders on LinkedIn."],
  "digital-marketing": ["Digital marketing", "What would growth look like for you?", "We want to turn more of our online enquiries into showroom visits."],
};

export function ContactSection({ initialService = "" }: { initialService?: string }) {
  const [service, setService] = useState(initialService);
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "sent">("idle");
  const [email, setEmail] = useState("");
  const [length, setLength] = useState(0);
  const requestId = useRef("");
  const receipt = useRef<HTMLHeadingElement>(null);
  const sending = status === "sending";
  const selected = servicesList.find(item => item.title === service);
  const [, question, example] = selected ? topics[selected.id] :
    ["", "What would you like to change?", "We’re opening a café and want locals to find us before launch."];

  useEffect(() => {
    const select = (event: Event) => {
      const title = (event as CustomEvent).detail?.service;
      if (sending || !servicesList.some(item => item.title === title)) return;
      setService(title);
      setStatus("idle");
    };
    window.addEventListener("growfinity:select-service", select);
    return () => window.removeEventListener("growfinity:select-service", select);
  }, [sending]);

  useEffect(() => {
    if (status === "sent") receipt.current?.focus();
  }, [status]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    for (const [key, minimum] of [["name", 2], ["message", 10]] as const) {
      const field = form.elements.namedItem(key) as HTMLInputElement | HTMLTextAreaElement;
      if (field.value.trim().length < minimum) {
        field.setCustomValidity("Please enter at least " + minimum + " characters.");
        field.reportValidity();
        return;
      }
    }
    setStatus("sending");
    try {
      requestId.current ||= crypto.randomUUID();
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(data), requestId: requestId.current, service: service || "General Growth Enquiry" }),
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok || !(await response.json()).saved) throw new Error();
      requestId.current = "";
      setEmail(String(data.get("email")));
      setLength(0);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className={`section-shell ${styles.layout}`}>
        <div>
          <p className={styles.routeLabel}>Contact Growfinity</p>
          <h1 id="contact-heading" className={styles.heading}>What’s next for your business?</h1>
          <p className={styles.intro}>Pick a starting point, or just tell us what you have in mind.</p>
          <div className={styles.topics} role="group" aria-label="Choose a service">
            {servicesList.map(({ id, title }) => (
              <button key={id} type="button" disabled={sending} aria-pressed={service === title}
                onClick={() => {
                  setService(service === title && status !== "sent" ? "" : title);
                  setStatus("idle");
                }}>
                {service === title ? <Check size={16}/> : <Plus size={16}/>}
                {topics[id][0]}
              </button>
            ))}
          </div>
          <a className={styles.call} href={siteConfig.contact.phoneHref}>
            <Phone size={16}/> {siteConfig.contact.phoneDisplay} <ArrowUpRight size={16}/>
          </a>
        </div>
        <div className={styles.paper}>
          {status === "sent" ? (
            <div className={styles.receipt}>
              <Check size={44}/>
              <h3 ref={receipt} tabIndex={-1}>We’ve got your enquiry.</h3>
              <p>We’ll review your brief and reply to <strong>{email}</strong>.</p>
              <button className="button button-dark" onClick={() => { setService(""); setStatus("idle"); }}>
                Send another enquiry <Plus size={16}/>
              </button>
            </div>
          ) : (
            <form onSubmit={submit} aria-label="Project enquiry" aria-busy={sending}>
              <fieldset disabled={sending}>
                <legend aria-live="polite"><span key={service}>{service || "Your project"}</span></legend>
                <input hidden name="website" autoComplete="off" tabIndex={-1}/>
                <label>Your name
                  <input name="name" required autoComplete="name" maxLength={100} placeholder="Full name"
                    onInput={e => e.currentTarget.setCustomValidity("")}/>
                </label>
                <label>Email address
                  <input name="email" required type="email" pattern=".+@.+[.].+" autoComplete="email" maxLength={254} placeholder="you@company.com"/>
                </label>
                <label><span aria-live="polite">{question}</span>
                  <textarea name="message" rows={3} required maxLength={2000} placeholder={example}
                    onInput={e => { e.currentTarget.setCustomValidity(""); setLength(e.currentTarget.value.length); }}/>
                </label>
                <small>{length < 10 ? "At least 10 characters" : length + " / 2000"}</small>
                {status === "error" && <p role="alert">We couldn’t confirm your enquiry. Your details are still here. Please try again or call <a href={siteConfig.contact.phoneHref}>{siteConfig.contact.phoneDisplay}</a>.</p>}
                <div className={styles.actions}>
                  <button className="button button-dark" type="submit">
                    {sending ? "Sending…" : status === "error" ? "Try again" : "Send enquiry"} <Send size={16}/>
                  </button>
                  <a href="/privacy-policy" target="_blank" rel="noopener">How we use your details</a>
                </div>
              </fieldset>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
