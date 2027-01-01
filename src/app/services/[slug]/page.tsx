import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/layout/JsonLd";
import { posts } from "@/content/posts";
import { publicOrigin } from "@/config/launch";
import { pageMetadata, organizationId } from "@/config/seo";
import { servicePages, servicePath } from "@/config/service-pages";
import { servicesList } from "@/config/services";
import styles from "../../overview.module.css";
import s from "../service-detail.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return servicesList.map(({ slug }) => ({ slug }));
}

async function getService({ params }: Props) {
  const { slug } = await params;
  return servicesList.find(item => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const service = await getService(props);
  const content = servicePages[service.id];
  return pageMetadata({
    path: servicePath(service.id),
    title: content.title + " | Growfinity",
    description: service.description,
  });
}

export default async function ServicePage(props: Props) {
  const service = await getService(props);
  const content = servicePages[service.id];
  const related = posts.filter(post => post.service[1] === content.example);
  const url = publicOrigin ? publicOrigin + servicePath(service.id) : undefined;

  return <>
    <Header />
    <main className={s.page}>
      {url && <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service", "@id": url + "#service", url, name: service.title,
            description: content.introduction, serviceType: content.title,
            provider: { "@id": organizationId },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: publicOrigin },
              { "@type": "ListItem", position: 2, name: "Services", item: publicOrigin + "/services" },
              { "@type": "ListItem", position: 3, name: service.title, item: url },
            ],
          },
        ],
      }} />}
      <div className={styles.shell}>
        <nav className={s.crumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/services">Services</Link>
        </nav>
        <h1>{content.headline}</h1>
        <p className={s.lead}>{content.introduction}</p>
        <Link href={`/contact?service=${service.id}`} className="button button-dark">Discuss this service <ArrowUpRight size={16} aria-hidden="true" /></Link>
        <section className={s.section} aria-labelledby="deliverables">
          <h2 id="deliverables">What we do</h2>
          <dl>
            {content.deliverables.map(([name, detail]) => <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>)}
          </dl>
        </section>
        <section className={s.section} aria-labelledby="getting-started">
          <h2 id="getting-started">Where to start</h2>
          <p>{content.startingPoint}</p>
          <Link href={`/services#${content.example}`} className={styles.action} prefetch={false}>See the interactive example <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </section>
        {related.length > 0 && <section className={s.section} aria-labelledby="service-guides">
          <h2 id="service-guides">Related guides</h2>
          <ul>{related.map(post => <li key={post.slug}><Link href={`/blog/${post.slug}`}>{post.title}</Link></li>)}</ul>
        </section>}
      </div>
    </main>
    <Footer />
  </>;
}
