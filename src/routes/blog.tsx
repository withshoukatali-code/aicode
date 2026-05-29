import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/blog")({
  component: BlogIndex,
  head: () => ({
    meta: [
      { title: "Student Blog · Innovative Academy Institute" },
      { name: "description", content: "Tutorials, project stories and tech insights from Innovative Academy students in Miraj." },
    ],
  }),
});

type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  cover_url: string | null;
  published_at: string | null;
  profiles: { display_name: string } | null;
};

function BlogIndex() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    supabase
      .from("blog_posts")
      .select("id,slug,title,excerpt,cover_url,published_at,profiles:author_id(display_name)")
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .then(({ data }) => {
        setPosts((data as any) ?? []);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main className="max-w-5xl mx-auto px-5 md:px-8 py-16">
        <p className="text-xs font-mono uppercase text-primary tracking-widest">// student-blog</p>
        <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">All posts</h1>
        <div className="mt-12 space-y-6">
          {loading && <p className="text-muted-foreground font-mono text-sm">Loading…</p>}
          {!loading && posts.length === 0 && (
            <p className="text-muted-foreground">No posts published yet.</p>
          )}
          {posts.map((p) => (
            <Link
              key={p.id}
              to="/blog/$slug"
              params={{ slug: p.slug }}
              className="block group border border-border rounded-md p-6 bg-card hover:border-primary transition"
            >
              <div className="flex gap-6 items-start">
                {p.cover_url && (
                  <img src={p.cover_url} alt={p.title} className="w-32 h-32 object-cover rounded-sm hidden sm:block" />
                )}
                <div className="flex-1">
                  <h2 className="text-2xl font-bold group-hover:text-primary transition">{p.title}</h2>
                  {p.excerpt && <p className="mt-2 text-muted-foreground">{p.excerpt}</p>}
                  <p className="mt-3 text-xs font-mono text-muted-foreground">
                    {p.profiles?.display_name ?? "Student"} ·{" "}
                    {p.published_at && new Date(p.published_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
