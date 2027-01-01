import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { posts, published } from "@/content/posts";
import { siteConfig } from "@/config/site";
import { servicePages, servicePath } from "@/config/service-pages";
import { servicesList } from "@/config/services";
import { BlogSchema, blogMetadata } from "../Blog";
import { LeadCalculator } from "../LeadCalculator";
import s from "../blog.module.css";

type Props = {params:Promise<{slug:string}>};
export function generateStaticParams() { return posts.map(({slug})=>({slug})); }

async function getPost({params}:Props) {
  const {slug} = await params;
  return posts.find(item=>item.slug===slug) ?? notFound();
}

export async function generateMetadata(props:Props) { return blogMetadata(await getPost(props)); }

export default async function PostPage(props:Props) {
  const post = await getPost(props);
  const related = posts[(posts.indexOf(post)+1)%posts.length];
  const service = servicesList.find(({ id }) => servicePages[id].example === post.service[1]);
  return <article className={s.article}>
    <BlogSchema post={post}/>
    <nav className={s.crumbs} aria-label="Breadcrumb">
      <Link href="/">Home</Link> / <Link href="/blog">Blog</Link> / {post.category}
    </nav>
    <h1>{post.title}</h1>
    <p className={s.byline}>{siteConfig.name} · <time dateTime={published}>{new Date(published).toLocaleDateString("en-IN", { day:"numeric", month:"long", year:"numeric", timeZone:"UTC" })}</time></p>
    <div className={s.prose}>
      <p className={s.intro}>{post.intro}</p>
      {post.sections.map(([heading,...paragraphs],index)=><section key={heading}>
        <h2>{heading}</h2>
        {paragraphs.map(text=><p key={text}>{text}</p>)}
        {index===1 && post.category==="Meta Ads" && <LeadCalculator/>}
      </section>)}
      <p className={s.source}>Further reading · <a href={post.source[1]}>{post.source[0]}</a></p>
      <div className={s.next}>
        <Link href={service ? servicePath(service.id) : "/services#" + post.service[1]}>Explore {post.service[0]} <ArrowUpRight aria-hidden/></Link>
        <Link href="/contact">Talk to Growfinity <ArrowUpRight aria-hidden/></Link>
      </div>
      <Link className={s.related} href={"/blog/"+related.slug} prefetch={false}>
        <span className={s.category}>Read next</span><h2>{related.title}</h2>
      </Link>
    </div>
  </article>;
}
