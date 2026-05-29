import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/blog/$slug")({
  component: BlogPost,
});

type Post = {
  id: string;
  title: string;
  excerpt: string | null;
  cover_url: string | null;
  content: string;
  published_at: string | null;
  profiles: { display_name: string } | null;
};

function BlogPost() {
  const { slug } = Route.useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFoundFlag, setNotFoundFlag] = useState(false);

  useEffect(() => {
    supabase
      .from("blog_posts")
      .select("id,title,excerpt,cover_url,content,published_at,profiles:author_id(display_name)")
      .eq("status", "published")
      .eq("slug", slug)
      .maybeSingle()
      .then(({ data }) => {
        if (!data) setNotFoundFlag(true);
        else setPost(data as any);
        setLoading(false);
      });
  }, [slug]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main className="max-w-3xl mx-auto px-5 md:px-8 py-16">
        <Link to="/blog" className="text-sm font-mono text-muted-foreground hover:text-primary">← All posts</Link>
        {loading && <p className="mt-8 text-muted-foreground">Loading…</p>}
        {notFoundFlag && <p className="mt-8 text-muted-foreground">Post not found.</p>}
        {post && (
          <article className="mt-8">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{post.title}</h1>
            <p className="mt-4 text-xs font-mono text-muted-foreground">
              {post.profiles?.display_name ?? "Student"} ·{" "}
              {post.published_at && new Date(post.published_at).toLocaleDateString()}
            </p>
            {post.cover_url && (
              <img src={post.cover_url} alt={post.title} className="mt-8 w-full rounded-md border border-border" />
            )}
            <div className="mt-8 prose prose-invert max-w-none text-foreground/90 leading-relaxed whitespace-pre-wrap">
              {post.content}
            </div>
          </article>
        )}
      </main>
      <Footer />
    </div>
  );
}
