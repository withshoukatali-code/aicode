import { jsxs, jsx } from "react/jsx-runtime";
import { useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { u as useAuth, s as supabase } from "./router-B3rIymz1.js";
import { toast } from "sonner";
import { L as Logo } from "./Logo-CSfulwHs.js";
import "@tanstack/react-query";
import "@supabase/supabase-js";
function AuthPage() {
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const {
    user
  } = useAuth();
  if (user) {
    navigate({
      to: "/account"
    });
  }
  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "signup") {
        const {
          error
        } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: window.location.origin + "/account",
            data: {
              display_name: name || email.split("@")[0]
            }
          }
        });
        if (error) throw error;
        toast.success("Account created. Check your email to verify.");
      } else {
        const {
          error
        } = await supabase.auth.signInWithPassword({
          email,
          password
        });
        if (error) throw error;
        toast.success("Welcome back!");
        navigate({
          to: "/account"
        });
      }
    } catch (err) {
      toast.error(err.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background text-foreground flex flex-col", children: [
    /* @__PURE__ */ jsxs("header", { className: "border-b border-border px-5 md:px-8 h-20 flex items-center justify-between", children: [
      /* @__PURE__ */ jsx(Link, { to: "/", "aria-label": "Innovative Academy — Home", children: /* @__PURE__ */ jsx(Logo, {}) }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsx("button", { onClick: () => setMode("signin"), className: `px-3 py-1.5 rounded-sm text-xs font-bold tracking-tight transition ${mode === "signin" ? "bg-primary text-primary-foreground" : "border border-border text-foreground hover:border-primary/50"}`, children: "Sign in" }),
        /* @__PURE__ */ jsx("button", { onClick: () => setMode("signup"), className: `px-3 py-1.5 rounded-sm text-xs font-bold tracking-tight transition ${mode === "signup" ? "bg-primary text-primary-foreground" : "border border-border text-foreground hover:border-primary/50"}`, children: "Create account" })
      ] })
    ] }),
    /* @__PURE__ */ jsx("main", { className: "flex-1 flex items-center justify-center px-5 py-12", children: /* @__PURE__ */ jsxs("div", { className: "w-full max-w-md border border-border rounded-md p-8 bg-card", children: [
      /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold tracking-tight", children: mode === "signin" ? "Sign in" : "Create student account" }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: mode === "signin" ? "Access your dashboard to post reviews and blogs." : "Join Innovative Academy students to share your experience." }),
      /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "mt-6 space-y-4", children: [
        mode === "signup" && /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "text-xs font-mono uppercase text-muted-foreground", children: "Full name" }),
          /* @__PURE__ */ jsx("input", { required: true, value: name, onChange: (e) => setName(e.target.value), className: "mt-1 w-full bg-background border border-border rounded-sm px-3 py-2 focus:outline-none focus:border-primary" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "text-xs font-mono uppercase text-muted-foreground", children: "Email" }),
          /* @__PURE__ */ jsx("input", { type: "email", required: true, value: email, onChange: (e) => setEmail(e.target.value), className: "mt-1 w-full bg-background border border-border rounded-sm px-3 py-2 focus:outline-none focus:border-primary" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "text-xs font-mono uppercase text-muted-foreground", children: "Password" }),
          /* @__PURE__ */ jsx("input", { type: "password", required: true, minLength: 6, value: password, onChange: (e) => setPassword(e.target.value), className: "mt-1 w-full bg-background border border-border rounded-sm px-3 py-2 focus:outline-none focus:border-primary" })
        ] }),
        /* @__PURE__ */ jsx("button", { type: "submit", disabled: loading, className: "w-full bg-primary text-primary-foreground font-bold py-2.5 rounded-sm hover:brightness-110 transition disabled:opacity-50", children: loading ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account" })
      ] }),
      /* @__PURE__ */ jsx("button", { onClick: () => setMode(mode === "signin" ? "signup" : "signin"), className: "mt-6 text-sm text-muted-foreground hover:text-primary w-full text-center", children: mode === "signin" ? "New student? Create an account" : "Have an account? Sign in" })
    ] }) })
  ] });
}
export {
  AuthPage as component
};
