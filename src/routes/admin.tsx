import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

function AdminPage() {
  const { user, loading, isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading) {
      if (!user) navigate({ to: "/auth" });
      else if (!isAdmin) navigate({ to: "/account" });
    }
  }, [loading, user, isAdmin, navigate]);

  if (loading || !user || !isAdmin) {
    return <div className="min-h-screen bg-background text-foreground p-8 font-mono text-sm">Loading…</div>;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main className="max-w-6xl mx-auto px-5 md:px-8 py-12 space-y-12">
        <h1 className="text-3xl font-bold tracking-tight">Admin dashboard</h1>
        <ReviewsModeration />
        <PostsModeration />
      </main>
      <Footer />
    </div>
  );
}

function ReviewsModeration() {
  const [items, setItems] = useState<any[]>([]);
  const load = () => {
    supabase.from("reviews")
      .select("id,rating,body,course,status,created_at,profiles(display_name)")
      .order("created_at", { ascending: false })
      .then(({ data }) => setItems(data ?? []));
  };
  useEffect(load, []);

  const update = async (id: string, status: "approved" | "rejected" | "pending") => {
    const { error } = await supabase.from("reviews").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success(`Review ${status}`);
    load();
  };
  const remove = async (id: string) => {
    if (!confirm("Delete this review?")) return;
    const { error } = await supabase.from("reviews").delete().eq("id", id);
    if (error) return toast.error(error.message);
    load();
  };

  return (
    <section>
      <h2 className="text-xl font-bold mb-4">Reviews</h2>
      <div className="space-y-3">
        {items.length === 0 && <p className="text-muted-foreground text-sm">No reviews.</p>}
        {items.map((r) => (
          <div key={r.id} className="border border-border rounded-md p-4 bg-card">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <p className="text-sm font-semibold">{r.profiles?.display_name ?? "Student"} · {"★".repeat(r.rating)}</p>
                {r.course && <p className="text-xs font-mono text-muted-foreground">{r.course}</p>}
                <p className="mt-2 text-sm">{r.body}</p>
              </div>
              <span className={`font-mono text-xs ${r.status === "approved" ? "text-primary" : r.status === "rejected" ? "text-destructive" : "text-muted-foreground"}`}>
                {r.status}
              </span>
            </div>
            <div className="mt-3 flex gap-2 flex-wrap">
              {r.status !== "approved" && (
                <button onClick={() => update(r.id, "approved")} className="px-3 py-1 text-xs bg-primary text-primary-foreground rounded-sm">Approve</button>
              )}
              {r.status !== "rejected" && (
                <button onClick={() => update(r.id, "rejected")} className="px-3 py-1 text-xs border border-border rounded-sm">Reject</button>
              )}
              <button onClick={() => remove(r.id)} className="px-3 py-1 text-xs border border-destructive text-destructive rounded-sm">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function PostsModeration() {
  const [items, setItems] = useState<any[]>([]);
  const load = () => {
    supabase.from("blog_posts")
      .select("id,title,slug,status,created_at,profiles:author_id(display_name)")
      .order("created_at", { ascending: false })
      .then(({ data }) => setItems(data ?? []));
  };
  useEffect(load, []);

  const update = async (id: string, status: "draft" | "pending" | "published" | "rejected") => {
    const patch =
      status === "published"
        ? { status, published_at: new Date().toISOString() }
        : { status };
    const { error } = await supabase.from("blog_posts").update(patch).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success(`Post ${status}`);
    load();
  };
  const remove = async (id: string) => {
    if (!confirm("Delete this post?")) return;
    const { error } = await supabase.from("blog_posts").delete().eq("id", id);
    if (error) return toast.error(error.message);
    load();
  };

  return (
    <section>
      <h2 className="text-xl font-bold mb-4">Blog posts</h2>
      <div className="space-y-3">
        {items.length === 0 && <p className="text-muted-foreground text-sm">No posts.</p>}
        {items.map((p) => (
          <div key={p.id} className="border border-border rounded-md p-4 bg-card flex items-center justify-between gap-4 flex-wrap">
            <div>
              <p className="font-semibold">{p.title}</p>
              <p className="text-xs font-mono text-muted-foreground">
                {p.profiles?.display_name ?? "Student"} · {p.status}
              </p>
            </div>
            <div className="flex gap-2">
              {p.status !== "published" && (
                <button onClick={() => update(p.id, "published")} className="px-3 py-1 text-xs bg-primary text-primary-foreground rounded-sm">Publish</button>
              )}
              {p.status !== "rejected" && (
                <button onClick={() => update(p.id, "rejected")} className="px-3 py-1 text-xs border border-border rounded-sm">Reject</button>
              )}
              <a href={`/blog/${p.slug}`} target="_blank" className="px-3 py-1 text-xs border border-border rounded-sm">View</a>
              <button onClick={() => remove(p.id)} className="px-3 py-1 text-xs border border-destructive text-destructive rounded-sm">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
