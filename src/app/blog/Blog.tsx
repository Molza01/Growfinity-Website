import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { posts, published, type Post } from "@/content/posts";
import { publicOrigin } from "@/config/launch";
import { siteConfig } from "@/config/site";
import { organizationId, pageMetadata } from "@/config/seo";
import { JsonLd } from "@/components/layout/JsonLd";
import s from "./blog.module.css";

export const blogTitle = "Digital Marketing & Web Development Blog | Growfinity";
export const blogSummary = "Practical guides for businesses on Google and Meta Ads, AI search, mobile websites and e-commerce, with examples from Growfinity Digital Solutions.";

export function blogMetadata(post?: Post) {
  const preview = post ?? posts[0];
  return pageMetadata({
    path: post ? `/blog/${post.slug}` : "/blog",
    title: post ? post.title + " | Growfinity" : blogTitle,
    description: post?.summary ?? blogSummary,
    image: preview.image,
    imageAlt: preview.alt,
    article: post ? { publishedTime: published, section: post.category } : undefined,
  });
}

export function BlogSchema({ post }: { post?: Post }) {
  if (!publicOrigin) return null;
  const blog = publicOrigin + "/blog";
  const publisher = { "@id":organizationId, "@type":"Organization", name:siteConfig.name, url:publicOrigin, logo:publicOrigin + "/images/brand/growfinity-logo.png" };
  const article = (item:Post) => ({
    "@type":"BlogPosting", headline:item.title, description:item.summary,
    url:blog + "/" + item.slug, mainEntityOfPage:blog + "/" + item.slug,
    image:publicOrigin + item.image, datePublished:published, author:publisher, publisher,
    articleSection:item.category, inLanguage:"en-IN",
  });
  const crumbs = [["Home",publicOrigin],["Blog",blog]];
  if (post) crumbs.push([post.title,blog + "/" + post.slug]);
  const data = {
    "@context":"https://schema.org",
    "@graph":[post ? article(post) : { "@type":"Blog", name:blogTitle, url:blog, publisher, blogPost:posts.map(article) },
      { "@type":"BreadcrumbList", itemListElement:crumbs.map(([name,item],i)=>({ "@type":"ListItem",position:i+1,name,item })) }],
  };
  return <JsonLd data={data} />;
}

export function Story({ post, featured=false }: { post:Post; featured?:boolean }) {
  return <Link className={featured ? s.feature : s.story} href={"/blog/"+post.slug} prefetch={false}>
    <div className={s.photo}>
      {post.category === "Meta Ads" ? <div className={s.comparison}>
        <strong>Cost per qualified lead</strong>
        <div>Ad A · ₹1,000</div>
        <div>Ad B · ₹600</div>
      </div> : <Image src={post.image} alt={post.alt} fill sizes={featured ? "(max-width: 740px) 88vw, (max-width: 1360px) 46vw, 625px" : "(max-width: 740px) 88vw, (max-width: 1080px) 43vw, 390px"} loading={featured ? "eager" : "lazy"} fetchPriority={featured ? "high" : undefined} />}
      {featured && <span>Where can I try a lounge chair near Baner?</span>}
    </div>
    <div>
      <span className={s.category}>{post.category}</span>
      <h2>{post.title}</h2>
      <p>{post.summary}</p>
      <span className={s.read}>Read the guide <ArrowUpRight size={18} aria-hidden /></span>
    </div>
  </Link>;
}

export function BlogPreview() {
  return <section className={s.preview} aria-labelledby="blog-preview">
    <div className={s.row}>
      <h2 id="blog-preview">From the Growfinity blog</h2>
      <Link href="/blog" className={s.read}>All articles <ArrowUpRight size={18} aria-hidden /></Link>
    </div>
    {posts.filter((_,i)=>[0,2,3].includes(i)).map(post=>
      <Link prefetch={false} className={s.line} key={post.slug} href={"/blog/"+post.slug}>
        <span>{post.category}</span><strong>{post.title}</strong><ArrowUpRight aria-hidden />
      </Link>)}
  </section>;
}
