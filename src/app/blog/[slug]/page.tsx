import { getAllPosts, getPostBySlug } from "@/lib/api";
import { MDXRemote } from "next-mdx-remote/rsc";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

// 1. Static Generation for Zero Load Time
export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

// 2. SEO & Instant View Metadata
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  return (
    <div className="min-h-screen bg-background font-sans">
      <SiteHeader />
      
      {/* Semantic 'article' tag for Instant View Parsers */}
      <article className="container max-w-3xl py-12 mx-auto px-6">
        
        {/* Breadcrumb / Back Navigation */}
        <Link href="/blog" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
          <ChevronLeft className="size-4 mr-1" />
          Back to Blog
        </Link>

        {/* Article Header */}
        <header className="mb-10 flex flex-col gap-6">
          <div className="flex gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="rounded-md">
                {tag}
              </Badge>
            ))}
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl text-pretty">
            {post.title}
          </h1>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src="/avatar-placeholder.png" />
                <AvatarFallback>{post.author[0]}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col text-sm">
                <span className="font-medium text-foreground">{post.author}</span>
                <time className="text-muted-foreground" dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString(undefined, { dateStyle: "long" })}
                </time>
              </div>
            </div>
          </div>
        </header>

        <Separator className="my-8" />

        {/* Article Content - Typography Pro */}
        <div className="prose prose-zinc dark:prose-invert max-w-none prose-headings:font-bold prose-h1:text-3xl prose-a:text-primary">
          <MDXRemote source={post.content} />
        </div>
      </article>
    </div>
  );
}
