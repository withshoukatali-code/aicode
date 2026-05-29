import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { toast } from "sonner";
import { Logo } from "@/components/Logo";

export const Route = createFileRoute("/auth")({
  component: AuthPage,
  head: () => ({
    meta: [
      { title: "Sign In · Innovative Academy" },
      { name: "description", content: "Sign in or create a student account at Innovative Academy." },
    ],
  }),
});

function AuthPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  if (user) {
    navigate({ to: "/account" });
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: window.location.origin + "/account",
            data: { display_name: name || email.split("@")[0] },
          },
        });
        if (error) throw error;
        toast.success("Account created. Check your email to verify.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Welcome back!");
        navigate({ to: "/account" });
      }
    } catch (err: any) {
      toast.error(err.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="border-b border-border px-5 md:px-8 h-20 flex items-center justify-between">
        <Link to="/" aria-label="Innovative Academy — Home">
          <Logo />
        </Link>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMode("signin")}
            className={`px-3 py-1.5 rounded-sm text-xs font-bold tracking-tight transition ${
              mode === "signin"
                ? "bg-primary text-primary-foreground"
                : "border border-border text-foreground hover:border-primary/50"
            }`}
          >
            Sign in
          </button>
          <button
            onClick={() => setMode("signup")}
            className={`px-3 py-1.5 rounded-sm text-xs font-bold tracking-tight transition ${
              mode === "signup"
                ? "bg-primary text-primary-foreground"
                : "border border-border text-foreground hover:border-primary/50"
            }`}
          >
            Create account
          </button>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-md border border-border rounded-md p-8 bg-card">
          <h1 className="text-2xl font-bold tracking-tight">
            {mode === "signin" ? "Sign in" : "Create student account"}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {mode === "signin"
              ? "Access your dashboard to post reviews and blogs."
              : "Join Innovative Academy students to share your experience."}
          </p>
          <form onSubmit={submit} className="mt-6 space-y-4">
            {mode === "signup" && (
              <div>
                <label className="text-xs font-mono uppercase text-muted-foreground">Full name</label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full bg-background border border-border rounded-sm px-3 py-2 focus:outline-none focus:border-primary"
                />
              </div>
            )}
            <div>
              <label className="text-xs font-mono uppercase text-muted-foreground">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full bg-background border border-border rounded-sm px-3 py-2 focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="text-xs font-mono uppercase text-muted-foreground">Password</label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full bg-background border border-border rounded-sm px-3 py-2 focus:outline-none focus:border-primary"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-primary-foreground font-bold py-2.5 rounded-sm hover:brightness-110 transition disabled:opacity-50"
            >
              {loading ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}
            </button>
          </form>
          <button
            onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
            className="mt-6 text-sm text-muted-foreground hover:text-primary w-full text-center"
          >
            {mode === "signin" ? "New student? Create an account" : "Have an account? Sign in"}
          </button>
        </div>
      </main>
    </div>
  );
}
