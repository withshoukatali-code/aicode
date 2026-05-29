import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type Review = {
  id: string;
  rating: number;
  course: string | null;
  body: string;
  created_at: string;
  user_id: string;
  display_name?: string;
};

export function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[] | null>(null);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("reviews")
        .select("id,rating,course,body,created_at,user_id")
        .eq("status", "approved")
        .order("created_at", { ascending: false })
        .limit(6);
      if (!data?.length) return setReviews([]);
      const ids = Array.from(new Set(data.map((r) => r.user_id)));
      const { data: profiles } = await supabase
        .from("profiles")
        .select("id,display_name")
        .in("id", ids);
      const map = new Map((profiles ?? []).map((p) => [p.id, p.display_name]));
      setReviews(data.map((r) => ({ ...r, display_name: map.get(r.user_id) ?? "Student" })));
    })();
  }, []);

  if (!reviews || reviews.length === 0) return null;

  return (
    <section id="reviews" className="border-t border-border bg-background py-20 px-5 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <p className="text-xs font-mono uppercase text-primary tracking-widest">// student-voices</p>
            <h2 className="mt-2 text-2xl md:text-3xl font-bold tracking-tight">What our students say</h2>
          </div>
          <Link to="/account" className="text-sm font-mono text-primary hover:underline">
            Write a review →
          </Link>
        </div>

        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r) => (
            <article key={r.id} className="border border-border rounded-md p-5 bg-card flex flex-col">
              <div className="flex items-center gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`size-3.5 ${i < r.rating ? "fill-primary" : "opacity-20"}`} />
                ))}
              </div>
              <p className="mt-3 text-sm text-foreground/90 leading-relaxed flex-1">"{r.body}"</p>
              <div className="mt-4 pt-3 border-t border-border flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">{r.display_name}</p>
                  {r.course && <p className="text-xs font-mono text-muted-foreground">{r.course}</p>}
                </div>
                <span className="text-xs font-mono text-muted-foreground">
                  {new Date(r.created_at).toLocaleDateString()}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
