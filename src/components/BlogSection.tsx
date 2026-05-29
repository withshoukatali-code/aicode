import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  cover_url: string | null;
  published_at: string | null;
  author_id: string;
  author_name?: string;
};

export function BlogSection() {
  const [posts, setPosts] = useState<Post[] | null>(null);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("blog_posts")
        .select("id,slug,title,excerpt,cover_url,published_at,author_id")
        .eq("status", "published")
        .order("published_at", { ascending: false })
        .limit(3);
      if (!data?.length) return setPosts([]);
      const ids = Array.from(new Set(data.map((p) => p.author_id)));
      const { data: profiles } = await supabase
        .from("profiles")
        .select("id,display_name")
        .in("id", ids);
      const map = new Map((profiles ?? []).map((p) => [p.id, p.display_name]));
      setPosts(data.map((p) => ({ ...p, author_name: map.get(p.author_id) ?? "Student" })));
    })();
  }, []);

  if (!posts || posts.length === 0) return null;

  return (
    <section id="blog" className="border-t border-border bg-card/30 py-20 px-5 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <p className="text-xs font-mono uppercase text-primary tracking-widest">// student-blog</p>
            <h2 className="mt-2 text-2xl md:text-3xl font-bold tracking-tight">From our students</h2>
            <p className="mt-2 text-sm text-muted-foreground max-w-xl">
              Tutorials, project journeys and tech insights written by Innovative Academy students.
            </p>
          </div>
          <Link to="/blog" className="text-sm font-mono text-primary hover:underline">
            All posts →
          </Link>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {posts.map((p) => (
            <Link
              key={p.id}
              to="/blog/$slug"
              params={{ slug: p.slug }}
              className="group border border-border rounded-md overflow-hidden bg-background hover:border-primary transition"
            >
              {p.cover_url && (
                <div className="aspect-video overflow-hidden bg-muted">
                  <img src={p.cover_url} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition" />
                </div>
              )}
              <div className="p-5">
                <h3 className="text-base font-bold tracking-tight group-hover:text-primary transition">{p.title}</h3>
                {p.excerpt && <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{p.excerpt}</p>}
                <div className="mt-3 flex items-center justify-between text-xs font-mono text-muted-foreground">
                  <span>{p.author_name}</span>
                  <ArrowRight className="size-4 text-primary opacity-0 group-hover:opacity-100 transition" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
