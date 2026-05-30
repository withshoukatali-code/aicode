import { jsx, jsxs } from "react/jsx-runtime";
import { useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { u as useAuth, s as supabase } from "./router-B3rIymz1.js";
import { toast } from "sonner";
import { N as Nav, F as Footer } from "./Footer-DbviS_it.js";
import { Star } from "lucide-react";
import "@tanstack/react-query";
import "@supabase/supabase-js";
import "./Logo-CSfulwHs.js";
function slugify(s) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 80);
}
function AccountPage() {
  const {
    user,
    loading,
    isAdmin,
    isAuthor,
    refreshRoles,
    signOut
  } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (!loading && !user) navigate({
      to: "/auth"
    });
  }, [loading, user, navigate]);
  if (loading || !user) {
    return /* @__PURE__ */ jsx("div", { className: "min-h-screen bg-background text-foreground p-8 font-mono text-sm", children: "Loading…" });
  }
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background text-foreground", children: [
    /* @__PURE__ */ jsx(Nav, {}),
    /* @__PURE__ */ jsxs("main", { className: "max-w-4xl mx-auto px-5 md:px-8 py-12 space-y-12", children: [
      /* @__PURE__ */ jsxs("header", { className: "flex items-center justify-between flex-wrap gap-4", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold tracking-tight", children: "My account" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm font-mono text-muted-foreground", children: user.email })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
          isAdmin && /* @__PURE__ */ jsx(Link, { to: "/admin", className: "px-4 py-2 border border-primary text-primary text-sm rounded-sm hover:bg-primary/10", children: "Admin dashboard" }),
          /* @__PURE__ */ jsx("button", { onClick: () => signOut().then(() => navigate({
            to: "/"
          })), className: "px-4 py-2 border border-border text-sm rounded-sm hover:border-primary", children: "Sign out" })
        ] })
      ] }),
      /* @__PURE__ */ jsx(AdminClaim, { onClaimed: refreshRoles }),
      /* @__PURE__ */ jsx(ReviewForm, { userId: user.id }),
      /* @__PURE__ */ jsx(BlogForm, { userId: user.id, canPublish: isAdmin || isAuthor }),
      /* @__PURE__ */ jsx(MyContent, { userId: user.id })
    ] }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
function AdminClaim({
  onClaimed
}) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    supabase.from("user_roles").select("id", {
      count: "exact",
      head: true
    }).eq("role", "admin").then(({
      count
    }) => {
      setShown((count ?? 0) === 0);
    });
  }, []);
  if (!shown) return null;
  return /* @__PURE__ */ jsxs("div", { className: "border border-primary/40 bg-primary/5 rounded-md p-4 flex items-center justify-between gap-4", children: [
    /* @__PURE__ */ jsx("p", { className: "text-sm", children: "No admin exists yet. Claim admin access to manage reviews and blog posts." }),
    /* @__PURE__ */ jsx("button", { onClick: async () => {
      const {
        data,
        error
      } = await supabase.rpc("claim_admin");
      if (error) return toast.error(error.message);
      if (data) {
        toast.success("You are now admin.");
        onClaimed();
        setShown(false);
      } else toast.error("Admin already exists.");
    }, className: "px-4 py-2 bg-primary text-primary-foreground text-sm font-bold rounded-sm", children: "Claim admin" })
  ] });
}
function ReviewForm({
  userId
}) {
  const [rating, setRating] = useState(5);
  const [course, setCourse] = useState("");
  const [body, setBody] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const {
      error
    } = await supabase.from("reviews").insert({
      user_id: userId,
      rating,
      course: course || null,
      body,
      status: "pending"
    });
    setSubmitting(false);
    if (error) return toast.error(error.message);
    toast.success("Review submitted! It will appear after approval.");
    setBody("");
    setCourse("");
    setRating(5);
  };
  return /* @__PURE__ */ jsxs("section", { className: "border border-border rounded-md p-6 bg-card", children: [
    /* @__PURE__ */ jsx("h2", { className: "text-xl font-bold", children: "Write a review" }),
    /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Your review will be shown on the landing page after admin approval." }),
    /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "mt-4 space-y-4", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { className: "text-xs font-mono uppercase text-muted-foreground", children: "Rating" }),
        /* @__PURE__ */ jsx("div", { className: "mt-1 flex gap-1", children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsx("button", { type: "button", onClick: () => setRating(n), children: /* @__PURE__ */ jsx(Star, { className: `size-6 ${n <= rating ? "fill-primary text-primary" : "text-muted-foreground"}` }) }, n)) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { className: "text-xs font-mono uppercase text-muted-foreground", children: "Course (optional)" }),
        /* @__PURE__ */ jsx("input", { value: course, onChange: (e) => setCourse(e.target.value), placeholder: "e.g. Full Stack Web Development", className: "mt-1 w-full bg-background border border-border rounded-sm px-3 py-2" })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { className: "text-xs font-mono uppercase text-muted-foreground", children: "Your review" }),
        /* @__PURE__ */ jsx("textarea", { required: true, minLength: 10, maxLength: 2e3, value: body, onChange: (e) => setBody(e.target.value), rows: 4, className: "mt-1 w-full bg-background border border-border rounded-sm px-3 py-2" })
      ] }),
      /* @__PURE__ */ jsx("button", { disabled: submitting, className: "px-5 py-2 bg-primary text-primary-foreground font-bold rounded-sm disabled:opacity-50", children: submitting ? "Submitting…" : "Submit review" })
    ] })
  ] });
}
function BlogForm({
  userId,
  canPublish
}) {
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [coverUrl, setCoverUrl] = useState("");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const submit = async (e, publishNow) => {
    e.preventDefault();
    setSubmitting(true);
    const slug = `${slugify(title)}-${Math.random().toString(36).slice(2, 7)}`;
    const status = publishNow && canPublish ? "published" : "pending";
    const {
      error
    } = await supabase.from("blog_posts").insert({
      author_id: userId,
      slug,
      title,
      excerpt: excerpt || null,
      cover_url: coverUrl || null,
      content,
      status,
      published_at: status === "published" ? (/* @__PURE__ */ new Date()).toISOString() : null
    });
    setSubmitting(false);
    if (error) return toast.error(error.message);
    toast.success(publishNow && canPublish ? "Published!" : "Submitted for review.");
    setTitle("");
    setExcerpt("");
    setCoverUrl("");
    setContent("");
  };
  return /* @__PURE__ */ jsxs("section", { className: "border border-border rounded-md p-6 bg-card", children: [
    /* @__PURE__ */ jsx("h2", { className: "text-xl font-bold", children: "Write a blog post" }),
    /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: canPublish ? "You can publish directly or submit for review." : "Posts go to admin for review before publishing." }),
    /* @__PURE__ */ jsxs("form", { onSubmit: (e) => submit(e, false), className: "mt-4 space-y-4", children: [
      /* @__PURE__ */ jsx("input", { required: true, value: title, onChange: (e) => setTitle(e.target.value), placeholder: "Post title", className: "w-full bg-background border border-border rounded-sm px-3 py-2 font-semibold" }),
      /* @__PURE__ */ jsx("input", { value: coverUrl, onChange: (e) => setCoverUrl(e.target.value), placeholder: "Cover image URL (optional)", className: "w-full bg-background border border-border rounded-sm px-3 py-2" }),
      /* @__PURE__ */ jsx("textarea", { value: excerpt, onChange: (e) => setExcerpt(e.target.value), placeholder: "Short excerpt (optional)", rows: 2, className: "w-full bg-background border border-border rounded-sm px-3 py-2" }),
      /* @__PURE__ */ jsx("textarea", { required: true, minLength: 50, value: content, onChange: (e) => setContent(e.target.value), placeholder: "Write your post here…", rows: 10, className: "w-full bg-background border border-border rounded-sm px-3 py-2" }),
      /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsx("button", { disabled: submitting, className: "px-5 py-2 bg-primary text-primary-foreground font-bold rounded-sm disabled:opacity-50", children: submitting ? "Saving…" : "Submit for review" }),
        canPublish && /* @__PURE__ */ jsx("button", { type: "button", disabled: submitting, onClick: (e) => submit(e, true), className: "px-5 py-2 border border-primary text-primary font-bold rounded-sm", children: "Publish now" })
      ] })
    ] })
  ] });
}
function MyContent({
  userId
}) {
  const [reviews, setReviews] = useState([]);
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    supabase.from("reviews").select("id,rating,body,status,created_at").eq("user_id", userId).order("created_at", {
      ascending: false
    }).then(({
      data
    }) => setReviews(data ?? []));
    supabase.from("blog_posts").select("id,title,slug,status,created_at").eq("author_id", userId).order("created_at", {
      ascending: false
    }).then(({
      data
    }) => setPosts(data ?? []));
  }, [userId]);
  return /* @__PURE__ */ jsxs("section", { className: "grid md:grid-cols-2 gap-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "border border-border rounded-md p-6 bg-card", children: [
      /* @__PURE__ */ jsx("h3", { className: "font-bold", children: "My reviews" }),
      /* @__PURE__ */ jsxs("ul", { className: "mt-3 space-y-2 text-sm", children: [
        reviews.length === 0 && /* @__PURE__ */ jsx("li", { className: "text-muted-foreground", children: "None yet." }),
        reviews.map((r) => /* @__PURE__ */ jsxs("li", { className: "flex justify-between gap-2 border-b border-border pb-2", children: [
          /* @__PURE__ */ jsxs("span", { className: "truncate", children: [
            r.body.slice(0, 50),
            "…"
          ] }),
          /* @__PURE__ */ jsx("span", { className: `font-mono text-xs ${r.status === "approved" ? "text-primary" : r.status === "rejected" ? "text-destructive" : "text-muted-foreground"}`, children: r.status })
        ] }, r.id))
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "border border-border rounded-md p-6 bg-card", children: [
      /* @__PURE__ */ jsx("h3", { className: "font-bold", children: "My posts" }),
      /* @__PURE__ */ jsxs("ul", { className: "mt-3 space-y-2 text-sm", children: [
        posts.length === 0 && /* @__PURE__ */ jsx("li", { className: "text-muted-foreground", children: "None yet." }),
        posts.map((p) => /* @__PURE__ */ jsxs("li", { className: "flex justify-between gap-2 border-b border-border pb-2", children: [
          /* @__PURE__ */ jsx("span", { className: "truncate", children: p.title }),
          /* @__PURE__ */ jsx("span", { className: `font-mono text-xs ${p.status === "published" ? "text-primary" : p.status === "rejected" ? "text-destructive" : "text-muted-foreground"}`, children: p.status })
        ] }, p.id))
      ] })
    ] })
  ] });
}
export {
  AccountPage as component
};
