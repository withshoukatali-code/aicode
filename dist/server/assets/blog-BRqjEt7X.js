import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { s as supabase } from "./router-B3rIymz1.js";
import { N as Nav, F as Footer } from "./Footer-DbviS_it.js";
import "@tanstack/react-query";
import "sonner";
import "@supabase/supabase-js";
import "./Logo-CSfulwHs.js";
import "lucide-react";
function BlogIndex() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    supabase.from("blog_posts").select("id,slug,title,excerpt,cover_url,published_at,profiles:author_id(display_name)").eq("status", "published").order("published_at", {
      ascending: false
    }).then(({
      data
    }) => {
      setPosts(data ?? []);
      setLoading(false);
    });
  }, []);
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background text-foreground", children: [
    /* @__PURE__ */ jsx(Nav, {}),
    /* @__PURE__ */ jsxs("main", { className: "max-w-5xl mx-auto px-5 md:px-8 py-16", children: [
      /* @__PURE__ */ jsx("p", { className: "text-xs font-mono uppercase text-primary tracking-widest", children: "// student-blog" }),
      /* @__PURE__ */ jsx("h1", { className: "mt-3 text-4xl md:text-5xl font-bold tracking-tight", children: "All posts" }),
      /* @__PURE__ */ jsxs("div", { className: "mt-12 space-y-6", children: [
        loading && /* @__PURE__ */ jsx("p", { className: "text-muted-foreground font-mono text-sm", children: "Loading…" }),
        !loading && posts.length === 0 && /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: "No posts published yet." }),
        posts.map((p) => /* @__PURE__ */ jsx(Link, { to: "/blog/$slug", params: {
          slug: p.slug
        }, className: "block group border border-border rounded-md p-6 bg-card hover:border-primary transition", children: /* @__PURE__ */ jsxs("div", { className: "flex gap-6 items-start", children: [
          p.cover_url && /* @__PURE__ */ jsx("img", { src: p.cover_url, alt: p.title, className: "w-32 h-32 object-cover rounded-sm hidden sm:block" }),
          /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
            /* @__PURE__ */ jsx("h2", { className: "text-2xl font-bold group-hover:text-primary transition", children: p.title }),
            p.excerpt && /* @__PURE__ */ jsx("p", { className: "mt-2 text-muted-foreground", children: p.excerpt }),
            /* @__PURE__ */ jsxs("p", { className: "mt-3 text-xs font-mono text-muted-foreground", children: [
              p.profiles?.display_name ?? "Student",
              " ·",
              " ",
              p.published_at && new Date(p.published_at).toLocaleDateString()
            ] })
          ] })
        ] }) }, p.id))
      ] })
    ] }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
export {
  BlogIndex as component
};
