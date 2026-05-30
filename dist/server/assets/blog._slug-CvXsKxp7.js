import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { R as Route, s as supabase } from "./router-B3rIymz1.js";
import { N as Nav, F as Footer } from "./Footer-DbviS_it.js";
import "@tanstack/react-query";
import "sonner";
import "@supabase/supabase-js";
import "./Logo-CSfulwHs.js";
import "lucide-react";
function BlogPost() {
  const {
    slug
  } = Route.useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFoundFlag, setNotFoundFlag] = useState(false);
  useEffect(() => {
    supabase.from("blog_posts").select("id,title,excerpt,cover_url,content,published_at,profiles:author_id(display_name)").eq("status", "published").eq("slug", slug).maybeSingle().then(({
      data
    }) => {
      if (!data) setNotFoundFlag(true);
      else setPost(data);
      setLoading(false);
    });
  }, [slug]);
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background text-foreground", children: [
    /* @__PURE__ */ jsx(Nav, {}),
    /* @__PURE__ */ jsxs("main", { className: "max-w-3xl mx-auto px-5 md:px-8 py-16", children: [
      /* @__PURE__ */ jsx(Link, { to: "/blog", className: "text-sm font-mono text-muted-foreground hover:text-primary", children: "← All posts" }),
      loading && /* @__PURE__ */ jsx("p", { className: "mt-8 text-muted-foreground", children: "Loading…" }),
      notFoundFlag && /* @__PURE__ */ jsx("p", { className: "mt-8 text-muted-foreground", children: "Post not found." }),
      post && /* @__PURE__ */ jsxs("article", { className: "mt-8", children: [
        /* @__PURE__ */ jsx("h1", { className: "text-4xl md:text-5xl font-bold tracking-tight", children: post.title }),
        /* @__PURE__ */ jsxs("p", { className: "mt-4 text-xs font-mono text-muted-foreground", children: [
          post.profiles?.display_name ?? "Student",
          " ·",
          " ",
          post.published_at && new Date(post.published_at).toLocaleDateString()
        ] }),
        post.cover_url && /* @__PURE__ */ jsx("img", { src: post.cover_url, alt: post.title, className: "mt-8 w-full rounded-md border border-border" }),
        /* @__PURE__ */ jsx("div", { className: "mt-8 prose prose-invert max-w-none text-foreground/90 leading-relaxed whitespace-pre-wrap", children: post.content })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
export {
  BlogPost as component
};
