"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { officialServices, servicesList } from "@/config/services";

type FormValues = {
  name: string;
  email: string;
  service: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

export function ContactSection() {
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [composerOpen, setComposerOpen] = useState(false);
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    service: "General Growth Enquiry",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedDraft, setValidatedDraft] = useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onSelectService = (event: Event) => {
      const custom = event as CustomEvent<{ service?: string }>;
      const chosen = custom.detail?.service;
      if (!chosen) return;
      setValues((prev) => ({ ...prev, service: chosen }));
      setValidatedDraft(null);
      setComposerOpen(true);
    };
    window.addEventListener("growfinity:select-service", onSelectService);
    return () => {
      window.removeEventListener("growfinity:select-service", onSelectService);
    };
  }, []);

  const validate = (next: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!next.name.trim() || next.name.trim().length < 2) {
      nextErrors.name = "Please share your name (at least 2 characters).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!next.email.trim() || !emailPattern.test(next.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!next.message.trim() || next.message.trim().length < 10) {
      nextErrors.message =
        "Please share a short note about what you are working towards (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setValidatedDraft(null);
      return;
    }
    setValidatedDraft({ ...values });
    setCopied(false);
  };

  const buildMailtoHref = (draft: FormValues) => {
    const subject = `Growfinity Enquiry - ${draft.service} (${draft.name})`;
    const body = [
      `Name: ${draft.name}`,
      `Email: ${draft.email}`,
      `Area of Interest: ${draft.service}`,
      "",
      "Project Notes:",
      draft.message,
    ].join("\n");
    return `${siteConfig.contact.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyDraft = async () => {
    if (!validatedDraft) return;
    const summary = `Name: ${validatedDraft.name}\nEmail: ${validatedDraft.email}\nInterest: ${validatedDraft.service}\n\n${validatedDraft.message}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleOpenComposer = () => {
    setComposerOpen(true);
    requestAnimationFrame(() => {
      nameInputRef.current?.focus({ preventScroll: false });
    });
  };

  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-heading"
    >
      <div className="contact-ambient-arcs" aria-hidden="true">
        <svg viewBox="0 0 1200 500" fill="none">
          <path
            d="M-40 420 C280 260, 560 120, 1240 60"
            stroke="rgba(23,23,23,0.1)"
            strokeWidth="1.5"
          />
          <path
            d="M-40 470 C360 320, 680 200, 1240 160"
            stroke="rgba(248,246,240,0.32)"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="section-shell contact-centered-shell">
        <p className="eyebrow eyebrow-dark eyebrow-centered">
          <span /> Start a conversation <span />
        </p>

        <h2 id="contact-heading" className="contact-heading">
          What are you working on?
        </h2>

        <p className="contact-copy">
          Tell us a little about your business and what you want to change.
          A couple of lines is enough to start.
        </p>

        <div className="contact-cta-row">
          <button
            type="button"
            className="button button-dark"
            aria-expanded={composerOpen}
            aria-controls="enquiry-composer-panel"
            onClick={handleOpenComposer}
          >
            Write a brief{" "}
            <ArrowUpRight size={15} aria-hidden="true" />
          </button>
          <a
            href={siteConfig.contact.emailHref}
            className="button button-outline-dark"
          >
            Email us <Mail size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="contact-direct-pills">
          <a href={siteConfig.contact.emailHref} className="contact-pill">
            <Mail size={16} aria-hidden="true" />
            <span>{siteConfig.contact.email}</span>
          </a>
          <a href={siteConfig.contact.phoneHref} className="contact-pill">
            <Phone size={16} aria-hidden="true" />
            <span>{siteConfig.contact.phoneDisplay}</span>
          </a>
        </div>

        <div
          id="enquiry-composer-panel"
          className={`contact-composer-wrap${composerOpen ? " is-open" : ""}`}
        >
          <div className="contact-form-panel">
            <div className="form-panel-header">
              <h3>Share a quick brief</h3>
              <p>
                This opens a draft in your email app. You can review it before sending.
              </p>
            </div>

            <form
              className="enquiry-form"
              onSubmit={handleSubmit}
              noValidate
              aria-label="Project enquiry form"
            >
              <div className="form-row-two">
                <div className="form-field">
                  <label htmlFor="enquiry-name">Your Name</label>
                  <input
                    ref={nameInputRef}
                    id="enquiry-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Aarav Mehta"
                    value={values.name}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "err-name" : undefined}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, name: e.target.value }))
                    }
                  />
                  {errors.name && (
                    <p id="err-name" className="field-error" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="enquiry-email">Email Address</label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={values.email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "err-email" : undefined}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, email: e.target.value }))
                    }
                  />
                  {errors.email && (
                    <p id="err-email" className="field-error" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="enquiry-service">Area of Focus</label>
                <select
                  id="enquiry-service"
                  name="service"
                  value={values.service}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, service: e.target.value }))
                  }
                >
                  <option value="General Growth Enquiry">
                    General Growth Enquiry
                  </option>
                  {officialServices.map((service) => (
                    <option key={service.id} value={service.label}>
                      {service.label}
                    </option>
                  ))}
                  {servicesList
                    .filter(
                      (service) =>
                        service.id === "meta-ads" ||
                        service.id === "google-ads" ||
                        service.id === "seo-optimisation" ||
                        service.id === "digital-marketing"
                    )
                    .map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="enquiry-message">
                  What are you working towards?
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={3}
                  placeholder="Share a little context about your business, goals or timeline..."
                  value={values.message}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "err-message" : undefined}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, message: e.target.value }))
                  }
                />
                {errors.message && (
                  <p id="err-message" className="field-error" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <button type="submit" className="button button-dark form-submit">
                Prepare Email Brief{" "}
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </form>

            {validatedDraft && (
              <div className="draft-ready-box" role="status" aria-live="polite">
                <p className="draft-ready-title">
                  Your enquiry brief is ready to send.
                </p>
                <p className="draft-ready-note">
                  Click below to open this pre-filled message in your email app,
                  or copy it to reach us at {siteConfig.contact.email} or{" "}
                  {siteConfig.contact.phoneDisplay}.
                </p>
                <div className="draft-ready-actions">
                  <a
                    href={buildMailtoHref(validatedDraft)}
                    className="button button-dark"
                  >
                    Open in Email App{" "}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    className="button button-outline-dark"
                    onClick={handleCopyDraft}
                  >
                    {copied ? (
                      <>
                        <Check size={15} aria-hidden="true" /> Copied Brief
                      </>
                    ) : (
                      <>
                        <Copy size={15} aria-hidden="true" /> Copy Brief
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
