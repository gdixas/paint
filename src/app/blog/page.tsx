import { getAllPosts } from "@/lib/api";
import { PostCard } from "@/components/post-card";
import { SiteHeader } from "@/components/site-header";

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <div className="min-h-screen bg-background font-sans">
      <SiteHeader />
      <main className="container max-w-6xl py-12 mx-auto px-6">
        <div className="flex flex-col items-start gap-4 mb-12">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tighter md:text-5xl">
            Latest Articles
          </h1>
          <p className="text-lg text-muted-foreground">
            Insights on design systems, performance, and user intent.
          </p>
        </div>
        
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </main>
    </div>
  );
}
