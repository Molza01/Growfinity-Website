import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { pageMetadata } from "@/config/seo";
import styles from "../overview.module.css";

export const metadata = pageMetadata({
  path: "/work",
  title: "Web Design Portfolio & Case Studies | Growfinity",
  description: "Explore the websites Growfinity built for Dattachhatra Commercial Tower and Sage Partners, with project details and responsive previews.",
});

export default function WorkPage() {
  return <>
    <Header />
    <main className={styles.standalone}>
      <PortfolioSection />
    </main>
    <Footer />
  </>;
}
