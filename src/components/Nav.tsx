import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { Phone, User } from "lucide-react";
import { useAuth } from "@/lib/auth";

const links = [
  { href: "/#courses", label: "Courses" },
  { href: "/#why-us", label: "Why Us" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  const { user, isAdmin } = useAuth();
  return (
    <nav className="sticky top-0 z-50 bg-header-bg text-header-foreground border-b border-border/40 shadow-sm">
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-20 flex items-center justify-between gap-4">
        <Link to="/"><Logo /></Link>
        <div className="hidden md:flex items-center gap-7 text-sm font-semibold">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-header-foreground/80 hover:text-primary transition-colors">
              {l.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          {user ? (
            <Link
              to={isAdmin ? "/admin" : "/account"}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-md border border-header-foreground/20 text-header-foreground text-sm hover:border-primary hover:text-primary transition"
            >
              <User className="size-4" />
              {isAdmin ? "Admin" : "Account"}
            </Link>
          ) : (
            <Link
              to="/auth"
              className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-md border border-header-foreground/20 text-header-foreground text-sm hover:border-primary hover:text-primary transition"
            >
              <User className="size-4" /> Sign in
            </Link>
          )}
          <a
            href="tel:+919421567466"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-bold tracking-tight hover:brightness-110 transition shadow-sm"
          >
            <Phone className="size-4" />
            <span className="hidden sm:inline">Call Now</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
