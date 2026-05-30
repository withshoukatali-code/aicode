import { jsx, jsxs } from "react/jsx-runtime";
import { useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { u as useAuth, s as supabase } from "./router-B3rIymz1.js";
import { toast } from "sonner";
import { N as Nav, F as Footer } from "./Footer-DbviS_it.js";
import "@tanstack/react-query";
import "@supabase/supabase-js";
import "./Logo-CSfulwHs.js";
import "lucide-react";
function AdminPage() {
  const {
    user,
    loading,
    isAdmin
  } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (!loading) {
      if (!user) navigate({
        to: "/auth"
      });
      else if (!isAdmin) navigate({
        to: "/account"
      });
    }
  }, [loading, user, isAdmin, navigate]);
  if (loading || !user || !isAdmin) {
    return /* @__PURE__ */ jsx("div", { className: "min-h-screen bg-background text-foreground p-8 font-mono text-sm", children: "Loading…" });
  }
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background text-foreground", children: [
    /* @__PURE__ */ jsx(Nav, {}),
    /* @__PURE__ */ jsxs("main", { className: "max-w-6xl mx-auto px-5 md:px-8 py-12 space-y-12", children: [
      /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold tracking-tight", children: "Admin dashboard" }),
      /* @__PURE__ */ jsx(ReviewsModeration, {}),
      /* @__PURE__ */ jsx(PostsModeration, {})
    ] }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
function ReviewsModeration() {
  const [items, setItems] = useState([]);
  const load = () => {
    supabase.from("reviews").select("id,rating,body,course,status,created_at,profiles(display_name)").order("created_at", {
      ascending: false
    }).then(({
      data
    }) => setItems(data ?? []));
  };
  useEffect(load, []);
  const update = async (id, status) => {
    const {
      error
    } = await supabase.from("reviews").update({
      status
    }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success(`Review ${status}`);
    load();
  };
  const remove = async (id) => {
    if (!confirm("Delete this review?")) return;
    const {
      error
    } = await supabase.from("reviews").delete().eq("id", id);
    if (error) return toast.error(error.message);
    load();
  };
  return /* @__PURE__ */ jsxs("section", { children: [
    /* @__PURE__ */ jsx("h2", { className: "text-xl font-bold mb-4", children: "Reviews" }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
      items.length === 0 && /* @__PURE__ */ jsx("p", { className: "text-muted-foreground text-sm", children: "No reviews." }),
      items.map((r) => /* @__PURE__ */ jsxs("div", { className: "border border-border rounded-md p-4 bg-card", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
            /* @__PURE__ */ jsxs("p", { className: "text-sm font-semibold", children: [
              r.profiles?.display_name ?? "Student",
              " · ",
              "★".repeat(r.rating)
            ] }),
            r.course && /* @__PURE__ */ jsx("p", { className: "text-xs font-mono text-muted-foreground", children: r.course }),
            /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm", children: r.body })
          ] }),
          /* @__PURE__ */ jsx("span", { className: `font-mono text-xs ${r.status === "approved" ? "text-primary" : r.status === "rejected" ? "text-destructive" : "text-muted-foreground"}`, children: r.status })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-3 flex gap-2 flex-wrap", children: [
          r.status !== "approved" && /* @__PURE__ */ jsx("button", { onClick: () => update(r.id, "approved"), className: "px-3 py-1 text-xs bg-primary text-primary-foreground rounded-sm", children: "Approve" }),
          r.status !== "rejected" && /* @__PURE__ */ jsx("button", { onClick: () => update(r.id, "rejected"), className: "px-3 py-1 text-xs border border-border rounded-sm", children: "Reject" }),
          /* @__PURE__ */ jsx("button", { onClick: () => remove(r.id), className: "px-3 py-1 text-xs border border-destructive text-destructive rounded-sm", children: "Delete" })
        ] })
      ] }, r.id))
    ] })
  ] });
}
function PostsModeration() {
  const [items, setItems] = useState([]);
  const load = () => {
    supabase.from("blog_posts").select("id,title,slug,status,created_at,profiles:author_id(display_name)").order("created_at", {
      ascending: false
    }).then(({
      data
    }) => setItems(data ?? []));
  };
  useEffect(load, []);
  const update = async (id, status) => {
    const patch = status === "published" ? {
      status,
      published_at: (/* @__PURE__ */ new Date()).toISOString()
    } : {
      status
    };
    const {
      error
    } = await supabase.from("blog_posts").update(patch).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success(`Post ${status}`);
    load();
  };
  const remove = async (id) => {
    if (!confirm("Delete this post?")) return;
    const {
      error
    } = await supabase.from("blog_posts").delete().eq("id", id);
    if (error) return toast.error(error.message);
    load();
  };
  return /* @__PURE__ */ jsxs("section", { children: [
    /* @__PURE__ */ jsx("h2", { className: "text-xl font-bold mb-4", children: "Blog posts" }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
      items.length === 0 && /* @__PURE__ */ jsx("p", { className: "text-muted-foreground text-sm", children: "No posts." }),
      items.map((p) => /* @__PURE__ */ jsxs("div", { className: "border border-border rounded-md p-4 bg-card flex items-center justify-between gap-4 flex-wrap", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "font-semibold", children: p.title }),
          /* @__PURE__ */ jsxs("p", { className: "text-xs font-mono text-muted-foreground", children: [
            p.profiles?.display_name ?? "Student",
            " · ",
            p.status
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
          p.status !== "published" && /* @__PURE__ */ jsx("button", { onClick: () => update(p.id, "published"), className: "px-3 py-1 text-xs bg-primary text-primary-foreground rounded-sm", children: "Publish" }),
          p.status !== "rejected" && /* @__PURE__ */ jsx("button", { onClick: () => update(p.id, "rejected"), className: "px-3 py-1 text-xs border border-border rounded-sm", children: "Reject" }),
          /* @__PURE__ */ jsx("a", { href: `/blog/${p.slug}`, target: "_blank", className: "px-3 py-1 text-xs border border-border rounded-sm", children: "View" }),
          /* @__PURE__ */ jsx("button", { onClick: () => remove(p.id), className: "px-3 py-1 text-xs border border-destructive text-destructive rounded-sm", children: "Delete" })
        ] })
      ] }, p.id))
    ] })
  ] });
}
export {
  AdminPage as component
};
