import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ContactSection } from "@/components/sections/ContactSection";
import { servicesList } from "@/config/services";
import { pageMetadata } from "@/config/seo";
import styles from "../overview.module.css";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact Growfinity | Website & Marketing Enquiries",
  description: "Tell Growfinity what you want to build or improve. Enquire about a website, branding, SEO or paid campaigns, or contact us by phone or email.",
});

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams;
  const initialService = servicesList.find(item => item.id === service)?.title;

  return <>
    <Header />
    <main className={styles.standalone}>
      <ContactSection key={initialService} initialService={initialService} />
    </main>
    <Footer />
  </>;
}
