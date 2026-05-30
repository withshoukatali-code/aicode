import { jsx, jsxs } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { L as Logo } from "./Logo-CSfulwHs.js";
import { User, Phone, Users, Award, BookOpen, Rocket, Code2, Layers, BrainCircuit, Boxes } from "lucide-react";
import { u as useAuth } from "./router-B3rIymz1.js";
const links = [
  { href: "/#courses", label: "Courses" },
  { href: "/#why-us", label: "Why Us" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" }
];
function Nav() {
  const { user, isAdmin } = useAuth();
  return /* @__PURE__ */ jsx("nav", { className: "sticky top-0 z-50 bg-header-bg text-header-foreground border-b border-border/40 shadow-sm", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-5 md:px-8 h-20 flex items-center justify-between gap-4", children: [
    /* @__PURE__ */ jsx(Link, { to: "/", children: /* @__PURE__ */ jsx(Logo, {}) }),
    /* @__PURE__ */ jsx("div", { className: "hidden md:flex items-center gap-7 text-sm font-semibold", children: links.map((l) => /* @__PURE__ */ jsx("a", { href: l.href, className: "text-header-foreground/80 hover:text-primary transition-colors", children: l.label }, l.href)) }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
      user ? /* @__PURE__ */ jsxs(
        Link,
        {
          to: isAdmin ? "/admin" : "/account",
          className: "hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-md border border-header-foreground/20 text-header-foreground text-sm hover:border-primary hover:text-primary transition",
          children: [
            /* @__PURE__ */ jsx(User, { className: "size-4" }),
            isAdmin ? "Admin" : "Account"
          ]
        }
      ) : /* @__PURE__ */ jsxs(
        Link,
        {
          to: "/auth",
          className: "hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-md border border-header-foreground/20 text-header-foreground text-sm hover:border-primary hover:text-primary transition",
          children: [
            /* @__PURE__ */ jsx(User, { className: "size-4" }),
            " Sign in"
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "a",
        {
          href: "tel:+919421567466",
          className: "inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-bold tracking-tight hover:brightness-110 transition shadow-sm",
          children: [
            /* @__PURE__ */ jsx(Phone, { className: "size-4" }),
            /* @__PURE__ */ jsx("span", { className: "hidden sm:inline", children: "Call Now" })
          ]
        }
      )
    ] })
  ] }) });
}
const footerStudents = "/assets/footer-students-74wMKQhR.jpg";
const footerTech = "/assets/footer-tech-CffDLNQJ.jpg";
const student1 = "/assets/student-1-DlL_Q04u.png";
const student2 = "/assets/student-2-CjOEaEpx.png";
const student3 = "/assets/student-3-B65f_C7V.png";
const courses = [
  { icon: Code2, label: "Programming" },
  { icon: Layers, label: "Full Stack" },
  { icon: BrainCircuit, label: "AI & ML" },
  { icon: Boxes, label: "Software Engineering" }
];
const stats = [
  { icon: Users, n: "5000+", l: "Students" },
  { icon: Award, n: "15+", l: "Years" },
  { icon: BookOpen, n: "4", l: "Tracks" },
  { icon: Rocket, n: "#1", l: "In Region" }
];
function Footer() {
  return /* @__PURE__ */ jsxs("footer", { className: "bg-topbar-bg border-t border-border", children: [
    /* @__PURE__ */ jsx("div", { className: "border-b border-border/60", children: /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto px-5 md:px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-6", children: stats.map((s) => /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
      /* @__PURE__ */ jsx("div", { className: "size-12 shrink-0 rounded-md bg-primary/15 border border-primary/30 grid place-items-center text-primary", children: /* @__PURE__ */ jsx(s.icon, { className: "size-5" }) }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "text-2xl font-extrabold text-foreground tracking-tight", children: s.n }),
        /* @__PURE__ */ jsx("div", { className: "text-[11px] font-mono uppercase tracking-widest text-muted-foreground", children: s.l })
      ] })
    ] }, s.l)) }) }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-5 md:px-8 py-14 grid md:grid-cols-2 lg:grid-cols-3 gap-10", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "bg-header-bg p-4 rounded-md inline-block mb-4", children: /* @__PURE__ */ jsx(Logo, {}) }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground leading-relaxed mb-6", children: "The only institute in Sangli–Miraj teaching Programming, AI, Software Engineering and Full Stack Development." }),
        /* @__PURE__ */ jsx("div", { className: "font-mono text-[11px] uppercase tracking-widest text-primary mb-3", children: "// Courses" }),
        /* @__PURE__ */ jsx("ul", { className: "grid grid-cols-2 gap-2", children: courses.map((c) => /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2 text-sm text-foreground/85", children: [
          /* @__PURE__ */ jsx(c.icon, { className: "size-4 text-primary" }),
          c.label
        ] }, c.label)) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "font-mono text-[11px] uppercase tracking-widest text-primary mb-4", children: "// Our Students" }),
        /* @__PURE__ */ jsxs("div", { className: "relative rounded-md overflow-hidden border border-border", children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: footerStudents,
              alt: "Innovative Academy students learning to code",
              width: 800,
              height: 512,
              loading: "lazy",
              className: "w-full h-44 object-cover"
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-topbar-bg/90 via-transparent to-transparent" }),
          /* @__PURE__ */ jsx("div", { className: "absolute bottom-3 left-3 flex -space-x-2", children: [student1, student2, student3].map((s, i) => /* @__PURE__ */ jsx(
            "img",
            {
              src: s,
              alt: "",
              style: { objectPosition: "50% 30%" },
              className: "size-9 rounded-full object-cover border-2 border-surface ring-1 ring-primary/40 bg-muted"
            },
            i
          )) })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 text-xs text-muted-foreground leading-relaxed", children: "Real students, real projects — learning live in our Miraj classroom." })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "font-mono text-[11px] uppercase tracking-widest text-primary mb-4", children: "// Technology" }),
        /* @__PURE__ */ jsx("div", { className: "rounded-md overflow-hidden border border-border", children: /* @__PURE__ */ jsx(
          "img",
          {
            src: footerTech,
            alt: "Modern technology stack and circuitry",
            width: 800,
            height: 512,
            loading: "lazy",
            className: "w-full h-44 object-cover"
          }
        ) }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 text-xs text-muted-foreground leading-relaxed", children: "Hands-on with AI, modern frameworks and the tools shaping tomorrow." })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "bg-[#0A1229] text-primary border-t border-primary/30", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-5 md:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-[12px]", children: [
      /* @__PURE__ */ jsxs("span", { className: "font-mono uppercase tracking-widest text-primary/70", children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " Innovative Academy"
      ] }),
      /* @__PURE__ */ jsx("span", { className: "font-bold uppercase tracking-wider text-center", children: "✦ Shaping Young Minds into Tomorrow's Inventors ✦" })
    ] }) })
  ] });
}
export {
  Footer as F,
  Nav as N,
  student2 as a,
  student3 as b,
  student1 as s
};
