import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarIcon, UserIcon } from "lucide-react";
import { Post } from "@/lib/api";

export function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block h-full">
      <Card className="h-full overflow-hidden border-border/40 bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-md">
        <CardHeader className="p-0">
          <div className="aspect-video w-full bg-muted/50 p-8 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
             {/* Placeholder for actual image optimization */}
             <img src={post.coverImage} alt={post.title} className="w-16 h-16 opacity-50" />
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="flex gap-2 mb-3">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs font-normal">
                {tag}
              </Badge>
            ))}
          </div>
          <h2 className="text-xl font-bold tracking-tight mb-2 group-hover:text-primary transition-colors">
            {post.title}
          </h2>
          <p className="text-muted-foreground text-sm line-clamp-3">
            {post.excerpt}
          </p>
        </CardContent>
        <CardFooter className="p-6 pt-0 flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <CalendarIcon className="size-3" />
            <time dateTime={post.date}>{post.date}</time>
          </div>
          <div className="flex items-center gap-1">
            <UserIcon className="size-3" />
            <span>{post.author}</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
