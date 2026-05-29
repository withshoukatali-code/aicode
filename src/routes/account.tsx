import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Star } from "lucide-react";

export const Route = createFileRoute("/account")({
  component: AccountPage,
});

function slugify(s: string) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 80);
}

function AccountPage() {
  const { user, loading, isAdmin, isAuthor, refreshRoles, signOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/auth" });
  }, [loading, user, navigate]);

  if (loading || !user) {
    return <div className="min-h-screen bg-background text-foreground p-8 font-mono text-sm">Loading…</div>;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main className="max-w-4xl mx-auto px-5 md:px-8 py-12 space-y-12">
        <header className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">My account</h1>
            <p className="mt-1 text-sm font-mono text-muted-foreground">{user.email}</p>
          </div>
          <div className="flex gap-2">
            {isAdmin && (
              <Link to="/admin" className="px-4 py-2 border border-primary text-primary text-sm rounded-sm hover:bg-primary/10">
                Admin dashboard
              </Link>
            )}
            <button
              onClick={() => signOut().then(() => navigate({ to: "/" }))}
              className="px-4 py-2 border border-border text-sm rounded-sm hover:border-primary"
            >
              Sign out
            </button>
          </div>
        </header>

        <AdminClaim onClaimed={refreshRoles} />

        <ReviewForm userId={user.id} />
        <BlogForm userId={user.id} canPublish={isAdmin || isAuthor} />
        <MyContent userId={user.id} />
      </main>
      <Footer />
    </div>
  );
}

function AdminClaim({ onClaimed }: { onClaimed: () => void }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    supabase.from("user_roles").select("id", { count: "exact", head: true }).eq("role", "admin").then(({ count }) => {
      setShown((count ?? 0) === 0);
    });
  }, []);
  if (!shown) return null;
  return (
    <div className="border border-primary/40 bg-primary/5 rounded-md p-4 flex items-center justify-between gap-4">
      <p className="text-sm">No admin exists yet. Claim admin access to manage reviews and blog posts.</p>
      <button
        onClick={async () => {
          const { data, error } = await supabase.rpc("claim_admin");
          if (error) return toast.error(error.message);
          if (data) { toast.success("You are now admin."); onClaimed(); setShown(false); }
          else toast.error("Admin already exists.");
        }}
        className="px-4 py-2 bg-primary text-primary-foreground text-sm font-bold rounded-sm"
      >
        Claim admin
      </button>
    </div>
  );
}

function ReviewForm({ userId }: { userId: string }) {
  const [rating, setRating] = useState(5);
  const [course, setCourse] = useState("");
  const [body, setBody] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const { error } = await supabase.from("reviews").insert({
      user_id: userId, rating, course: course || null, body, status: "pending",
    });
    setSubmitting(false);
    if (error) return toast.error(error.message);
    toast.success("Review submitted! It will appear after approval.");
    setBody(""); setCourse(""); setRating(5);
  };

  return (
    <section className="border border-border rounded-md p-6 bg-card">
      <h2 className="text-xl font-bold">Write a review</h2>
      <p className="mt-1 text-sm text-muted-foreground">Your review will be shown on the landing page after admin approval.</p>
      <form onSubmit={submit} className="mt-4 space-y-4">
        <div>
          <label className="text-xs font-mono uppercase text-muted-foreground">Rating</label>
          <div className="mt-1 flex gap-1">
            {[1,2,3,4,5].map((n) => (
              <button key={n} type="button" onClick={() => setRating(n)}>
                <Star className={`size-6 ${n <= rating ? "fill-primary text-primary" : "text-muted-foreground"}`} />
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="text-xs font-mono uppercase text-muted-foreground">Course (optional)</label>
          <input
            value={course} onChange={(e) => setCourse(e.target.value)}
            placeholder="e.g. Full Stack Web Development"
            className="mt-1 w-full bg-background border border-border rounded-sm px-3 py-2"
          />
        </div>
        <div>
          <label className="text-xs font-mono uppercase text-muted-foreground">Your review</label>
          <textarea
            required minLength={10} maxLength={2000}
            value={body} onChange={(e) => setBody(e.target.value)} rows={4}
            className="mt-1 w-full bg-background border border-border rounded-sm px-3 py-2"
          />
        </div>
        <button disabled={submitting} className="px-5 py-2 bg-primary text-primary-foreground font-bold rounded-sm disabled:opacity-50">
          {submitting ? "Submitting…" : "Submit review"}
        </button>
      </form>
    </section>
  );
}

function BlogForm({ userId, canPublish }: { userId: string; canPublish: boolean }) {
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [coverUrl, setCoverUrl] = useState("");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: FormEvent, publishNow: boolean) => {
    e.preventDefault();
    setSubmitting(true);
    const slug = `${slugify(title)}-${Math.random().toString(36).slice(2, 7)}`;
    const status = publishNow && canPublish ? "published" : "pending";
    const { error } = await supabase.from("blog_posts").insert({
      author_id: userId, slug, title, excerpt: excerpt || null, cover_url: coverUrl || null,
      content, status, published_at: status === "published" ? new Date().toISOString() : null,
    });
    setSubmitting(false);
    if (error) return toast.error(error.message);
    toast.success(publishNow && canPublish ? "Published!" : "Submitted for review.");
    setTitle(""); setExcerpt(""); setCoverUrl(""); setContent("");
  };

  return (
    <section className="border border-border rounded-md p-6 bg-card">
      <h2 className="text-xl font-bold">Write a blog post</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        {canPublish ? "You can publish directly or submit for review." : "Posts go to admin for review before publishing."}
      </p>
      <form onSubmit={(e) => submit(e, false)} className="mt-4 space-y-4">
        <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Post title"
          className="w-full bg-background border border-border rounded-sm px-3 py-2 font-semibold" />
        <input value={coverUrl} onChange={(e) => setCoverUrl(e.target.value)} placeholder="Cover image URL (optional)"
          className="w-full bg-background border border-border rounded-sm px-3 py-2" />
        <textarea value={excerpt} onChange={(e) => setExcerpt(e.target.value)} placeholder="Short excerpt (optional)" rows={2}
          className="w-full bg-background border border-border rounded-sm px-3 py-2" />
        <textarea required minLength={50} value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write your post here…" rows={10}
          className="w-full bg-background border border-border rounded-sm px-3 py-2" />
        <div className="flex gap-2">
          <button disabled={submitting} className="px-5 py-2 bg-primary text-primary-foreground font-bold rounded-sm disabled:opacity-50">
            {submitting ? "Saving…" : "Submit for review"}
          </button>
          {canPublish && (
            <button type="button" disabled={submitting} onClick={(e) => submit(e as any, true)}
              className="px-5 py-2 border border-primary text-primary font-bold rounded-sm">
              Publish now
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

function MyContent({ userId }: { userId: string }) {
  const [reviews, setReviews] = useState<any[]>([]);
  const [posts, setPosts] = useState<any[]>([]);
  useEffect(() => {
    supabase.from("reviews").select("id,rating,body,status,created_at").eq("user_id", userId)
      .order("created_at", { ascending: false }).then(({ data }) => setReviews(data ?? []));
    supabase.from("blog_posts").select("id,title,slug,status,created_at").eq("author_id", userId)
      .order("created_at", { ascending: false }).then(({ data }) => setPosts(data ?? []));
  }, [userId]);

  return (
    <section className="grid md:grid-cols-2 gap-6">
      <div className="border border-border rounded-md p-6 bg-card">
        <h3 className="font-bold">My reviews</h3>
        <ul className="mt-3 space-y-2 text-sm">
          {reviews.length === 0 && <li className="text-muted-foreground">None yet.</li>}
          {reviews.map((r) => (
            <li key={r.id} className="flex justify-between gap-2 border-b border-border pb-2">
              <span className="truncate">{r.body.slice(0, 50)}…</span>
              <span className={`font-mono text-xs ${r.status === "approved" ? "text-primary" : r.status === "rejected" ? "text-destructive" : "text-muted-foreground"}`}>
                {r.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="border border-border rounded-md p-6 bg-card">
        <h3 className="font-bold">My posts</h3>
        <ul className="mt-3 space-y-2 text-sm">
          {posts.length === 0 && <li className="text-muted-foreground">None yet.</li>}
          {posts.map((p) => (
            <li key={p.id} className="flex justify-between gap-2 border-b border-border pb-2">
              <span className="truncate">{p.title}</span>
              <span className={`font-mono text-xs ${p.status === "published" ? "text-primary" : p.status === "rejected" ? "text-destructive" : "text-muted-foreground"}`}>
                {p.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
