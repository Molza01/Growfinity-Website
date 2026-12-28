import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Privacy Policy | ${siteConfig.name}`,
  description:
    "Privacy notice for Growfinity Digital Solutions covering enquiry communication and website data practices.",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="privacy-page">
        <div className="section-shell privacy-shell">
          <Link href="/" className="text-link privacy-back-link">
            <ArrowLeft size={14} aria-hidden="true" /> Back to Homepage
          </Link>

          <p className="eyebrow eyebrow-dark">
            Growfinity Digital Solutions <span />
          </p>
          <h1 className="privacy-heading">Privacy Policy</h1>
          <p className="privacy-updated">{siteConfig.name}</p>

          <div className="privacy-body">
            <section aria-labelledby="privacy-overview">
              <h2 id="privacy-overview">Overview</h2>
              <p>
                Growfinity Digital Solutions respects your privacy. This website
                is designed to share our work and services without intrusive
                tracking or unsolicited data collection.
              </p>
            </section>

            <section aria-labelledby="privacy-enquiries">
              <h2 id="privacy-enquiries">Information You Share Directly</h2>
              <p>
                When you submit the form, we store your name, email address, selected service, project notes and submission date in our database. We use Resend to email your brief to our team and send a confirmation to the address you provide. We use these details to review your project and reply to your enquiry.
              </p>
              <p>
                When you choose to email{" "}
                <a href={siteConfig.contact.emailHref}>
                  {siteConfig.contact.email}
                </a>{" "}
                or call{" "}
                <a href={siteConfig.contact.phoneHref}>
                  {siteConfig.contact.phoneDisplay}
                </a>
                , any details you share are used solely to understand your
                project goals and respond to your enquiry.
              </p>
            </section>

            <section aria-labelledby="privacy-assets">
              <h2 id="privacy-assets">External Media Delivery</h2>
              <p>
                We use ImageKit to deliver images and Google Fonts to display Poppins and Mulish. Your browser requests these files directly from the providers, who may receive your IP address and browser information.
              </p>
            </section>

            <section aria-labelledby="privacy-contact">
              <h2 id="privacy-contact">Questions About Privacy</h2>
              <p>
                If you have questions regarding your information or this notice,
                please contact{" "}
                <a href={siteConfig.contact.emailHref}>
                  {siteConfig.contact.email}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
