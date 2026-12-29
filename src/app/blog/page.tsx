import Link from "next/link";
import { posts } from "@/content/posts";
import { BlogSchema, Story, blogMetadata } from "./Blog";
import s from "./blog.module.css";

export const metadata = blogMetadata();

export default function BlogPage() {
  return <>
    <BlogSchema/>
    <nav className={s.crumbs} aria-label="Breadcrumb"><Link href="/">Home</Link> / Blog</nav>
    <h1>Growfinity <em>Blog</em></h1>
    <p className={s.lead}>What to test next in search, paid ads and web development.</p>
    <section aria-labelledby="trending">
      <h2 id="trending" className={s.section}>Trending topics</h2>
      <Story post={posts[0]} featured />
      <div className={s.grid}>{posts.slice(1,3).map(post=><Story key={post.slug} post={post}/>)}</div>
    </section>
    <section aria-labelledby="guides">
      <h2 id="guides" className={s.section}>Practical guides</h2>
      <div className={s.grid}>{posts.slice(3).map(post=><Story key={post.slug} post={post}/>)}</div>
    </section>
  </>;
}
