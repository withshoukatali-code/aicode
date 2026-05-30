import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { s as student1, a as student2, b as student3, N as Nav, F as Footer } from "./Footer-DbviS_it.js";
import { Sparkles, Clock, ArrowRight, GraduationCap, Cpu, Briefcase, Rocket, Star, Code2, Layers, BrainCircuit, Boxes, MapPin, Users, Send, MessageCircle, Phone } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { s as supabase } from "./router-B3rIymz1.js";
import { z } from "zod";
import { toast } from "sonner";
import "./Logo-CSfulwHs.js";
import "@tanstack/react-query";
import "@supabase/supabase-js";
function TopBar() {
  return /* @__PURE__ */ jsx("div", { className: "bg-[#0A1229] text-primary border-y border-primary/30 shadow-sm", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-5 md:px-8 h-10 flex items-center justify-between gap-4 text-[12px] md:text-[13px]", children: [
    /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2 font-bold uppercase tracking-wider truncate", children: [
      /* @__PURE__ */ jsx(Sparkles, { className: "size-3.5 shrink-0 animate-pulse" }),
      /* @__PURE__ */ jsx("span", { className: "truncate", children: "Shaping Young Minds into Tomorrow's Inventors" }),
      /* @__PURE__ */ jsx(Sparkles, { className: "size-3.5 shrink-0 animate-pulse hidden sm:inline" })
    ] }),
    /* @__PURE__ */ jsxs("span", { className: "hidden md:inline-flex items-center gap-1.5 shrink-0 font-medium text-primary/80", children: [
      /* @__PURE__ */ jsx(Clock, { className: "size-3.5" }),
      "Mon – Sat · 9 AM – 8 PM"
    ] })
  ] }) });
}
const lab = "/assets/lab-BDv-jO0G.jpg";
const roleItems = [
  { icon: GraduationCap, title: "Skill Foundation", desc: "Building strong programming basics" },
  { icon: Cpu, title: "Modern Tech", desc: "AI, Full Stack & Software Engineering" },
  { icon: Briefcase, title: "Career Launch", desc: "Industry-ready training for jobs" },
  { icon: Rocket, title: "Future Innovators", desc: "Shaping tomorrow's tech leaders" }
];
function Hero() {
  return /* @__PURE__ */ jsxs("section", { id: "top", className: "relative overflow-hidden px-5 md:px-8 pt-16 pb-24", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid-bg opacity-40", "aria-hidden": true }),
    /* @__PURE__ */ jsxs("div", { className: "relative max-w-6xl mx-auto", children: [
      /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[11px] font-mono mb-8 animate-fade-up", children: [
        /* @__PURE__ */ jsxs("span", { className: "relative flex h-2 w-2", children: [
          /* @__PURE__ */ jsx("span", { className: "absolute inline-flex h-full w-full rounded-full bg-primary opacity-60 animate-ping" }),
          /* @__PURE__ */ jsx("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-primary" })
        ] }),
        "SANGLI–MIRAJ'S ONLY TECH INSTITUTE"
      ] }),
      /* @__PURE__ */ jsxs("h1", { className: "text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-balance leading-[1.1] max-w-2xl animate-fade-up [animation-delay:80ms]", children: [
        "Master the ",
        /* @__PURE__ */ jsx("span", { className: "text-primary", children: "Code" }),
        ".",
        /* @__PURE__ */ jsx("br", {}),
        "Engineer your future."
      ] }),
      /* @__PURE__ */ jsx("p", { className: "mt-6 text-sm md:text-base text-muted-foreground max-w-xl text-pretty animate-fade-up [animation-delay:160ms]", children: "Industry-grade training in Programming, Artificial Intelligence, Software Engineering and Full Stack Development — taught locally in Miraj by engineers with 15+ years of real-world experience." }),
      /* @__PURE__ */ jsx("div", { className: "mt-10 animate-fade-up [animation-delay:240ms]", children: /* @__PURE__ */ jsxs(
        "a",
        {
          href: "#contact",
          className: "inline-flex items-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-primary-foreground font-bold text-sm tracking-tight hover:brightness-110 transition shadow-lg shadow-primary/20",
          children: [
            "Get Admission ",
            /* @__PURE__ */ jsx(ArrowRight, { className: "size-4" })
          ]
        }
      ) }),
      /* @__PURE__ */ jsxs("div", { className: "mt-16 grid lg:grid-cols-[280px_1fr] gap-8 items-start", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-4 animate-fade-up [animation-delay:300ms]", children: [
          /* @__PURE__ */ jsx("div", { className: "font-mono text-[11px] uppercase tracking-widest text-primary", children: "// Our Role" }),
          /* @__PURE__ */ jsx("h3", { className: "text-base font-bold text-foreground", children: "Powering student careers & technology growth" }),
          /* @__PURE__ */ jsx("ul", { className: "space-y-3", children: roleItems.map((r) => /* @__PURE__ */ jsxs(
            "li",
            {
              className: "flex gap-3 items-start p-3 rounded-md border border-border bg-surface/60 hover:border-primary/40 transition",
              children: [
                /* @__PURE__ */ jsx("div", { className: "size-9 shrink-0 rounded-md bg-primary/15 border border-primary/30 grid place-items-center text-primary", children: /* @__PURE__ */ jsx(r.icon, { className: "size-4" }) }),
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("div", { className: "text-sm font-semibold text-foreground leading-tight", children: r.title }),
                  /* @__PURE__ */ jsx("div", { className: "text-xs text-muted-foreground mt-0.5", children: r.desc })
                ] })
              ]
            },
            r.title
          )) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "relative rounded-xl overflow-hidden border border-border glow animate-fade-up [animation-delay:320ms]", children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: lab,
              alt: "Innovative Academy coding lab in Miraj",
              width: 1600,
              height: 780,
              className: "w-full h-auto object-cover aspect-[2/1]"
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent pointer-events-none" }),
          /* @__PURE__ */ jsxs("div", { className: "absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-auto flex items-center gap-4 sm:gap-5 px-4 py-3 sm:px-5 sm:py-4 rounded-lg bg-surface/90 backdrop-blur-md border border-border shadow-xl", children: [
            /* @__PURE__ */ jsx("div", { className: "flex -space-x-6", children: [student1, student2, student3].map((src, i) => /* @__PURE__ */ jsx(
              "img",
              {
                src,
                alt: `Innovative Academy student ${i + 1}`,
                width: 144,
                height: 144,
                loading: "lazy",
                style: { objectPosition: "50% 30%" },
                className: "size-28 sm:size-36 rounded-full object-cover border-4 border-surface ring-2 ring-primary/40 bg-muted shadow-lg"
              },
              i
            )) }),
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col", children: [
              /* @__PURE__ */ jsx("div", { className: "flex items-center gap-0.5 text-primary", children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ jsx(Star, { className: "size-3.5 fill-current" }, i)) }),
              /* @__PURE__ */ jsx("span", { className: "text-sm sm:text-base font-semibold text-foreground leading-tight mt-0.5", children: "5000+ students trained" }),
              /* @__PURE__ */ jsxs("span", { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground", children: [
                "// live_classroom · ",
                /* @__PURE__ */ jsx("span", { className: "text-primary", children: "● recording" })
              ] })
            ] })
          ] })
        ] })
      ] })
    ] })
  ] });
}
const courses = [
  {
    id: "01",
    icon: Code2,
    title: "Programming Foundations",
    desc: "C, C++, Java and Python. Master logic, data structures and algorithms — the bedrock of every great engineer.",
    tags: ["C / C++", "Java", "Python", "DSA"]
  },
  {
    id: "02",
    icon: Layers,
    title: "Full Stack Web Development",
    desc: "Build real production apps with React, Node.js, databases and cloud deployment. Ship end-to-end.",
    tags: ["React", "Node.js", "MongoDB", "Deploy"]
  },
  {
    id: "03",
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    desc: "Python, neural networks, LLMs and applied ML. The only AI program in the Sangli–Miraj region.",
    tags: ["Python", "TensorFlow", "LLMs", "NLP"]
  },
  {
    id: "04",
    icon: Boxes,
    title: "Software Engineering",
    desc: "System design, version control, testing and architectural patterns used by top product companies.",
    tags: ["Git", "Design", "Testing", "Cloud"]
  }
];
function Courses() {
  return /* @__PURE__ */ jsx("section", { id: "courses", className: "px-5 md:px-8 py-24 border-t border-border", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14", children: [
      /* @__PURE__ */ jsxs("div", { className: "max-w-xl", children: [
        /* @__PURE__ */ jsx("div", { className: "font-mono text-xs text-primary mb-3", children: "// 01_curriculum" }),
        /* @__PURE__ */ jsx("h2", { className: "text-2xl md:text-3xl font-bold tracking-tight", children: "Specialized tracks for the modern engineer." })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground max-w-sm text-pretty", children: "Rigorous, project-led courses designed for students who want to build — not just memorize." })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-4", children: courses.map((c) => /* @__PURE__ */ jsxs(
      "article",
      {
        className: "group relative p-7 rounded-md border border-border bg-surface hover:border-primary/50 transition-all",
        children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-10", children: [
            /* @__PURE__ */ jsx("div", { className: "size-10 rounded-sm bg-primary/10 border border-primary/20 grid place-items-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition", children: /* @__PURE__ */ jsx(c.icon, { className: "size-5" }) }),
            /* @__PURE__ */ jsxs("span", { className: "font-mono text-[10px] text-muted-foreground", children: [
              "MOD_",
              c.id
            ] })
          ] }),
          /* @__PURE__ */ jsx("h3", { className: "text-lg font-bold mb-3", children: c.title }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground leading-relaxed mb-6", children: c.desc }),
          /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-1.5", children: c.tags.map((t) => /* @__PURE__ */ jsx("span", { className: "font-mono text-[10px] px-2 py-0.5 rounded-sm bg-background border border-border text-muted-foreground", children: t }, t)) })
        ]
      },
      c.id
    )) })
  ] }) });
}
const points = [
  { icon: MapPin, title: "The only one in Sangli–Miraj", desc: "Bringing Bangalore-grade tech education to Western Maharashtra." },
  { icon: Briefcase, title: "Industry-led curriculum", desc: "Designed by working engineers — the stacks companies actually hire for." },
  { icon: Users, title: "Small batches, real mentorship", desc: "1-on-1 attention. Real code reviews. Personal career roadmaps." },
  { icon: Rocket, title: "Project-first methodology", desc: "Every student ships real apps and builds a portfolio that gets interviews." }
];
const stats = [
  { n: "15+", l: "Years experience" },
  { n: "500+", l: "Students trained" },
  { n: "4", l: "Specialized tracks" },
  { n: "#1", l: "In the region" }
];
function WhyUs() {
  return /* @__PURE__ */ jsx("section", { id: "why-us", className: "px-5 md:px-8 py-24 border-t border-border bg-surface/30", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto", children: [
    /* @__PURE__ */ jsxs("div", { className: "max-w-2xl mb-14", children: [
      /* @__PURE__ */ jsx("div", { className: "font-mono text-xs text-primary mb-3", children: "// 02_why_us" }),
      /* @__PURE__ */ jsxs("h2", { className: "text-2xl md:text-3xl font-bold tracking-tight", children: [
        "Local access to ",
        /* @__PURE__ */ jsx("span", { className: "text-primary", children: "global standards." })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 gap-x-12 gap-y-10", children: points.map((p) => /* @__PURE__ */ jsxs("div", { className: "flex gap-5", children: [
      /* @__PURE__ */ jsx("div", { className: "size-11 shrink-0 rounded-sm border border-primary/30 bg-primary/5 grid place-items-center text-primary", children: /* @__PURE__ */ jsx(p.icon, { className: "size-5" }) }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h3", { className: "font-bold text-lg mb-1.5", children: p.title }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: p.desc })
      ] })
    ] }, p.title)) }),
    /* @__PURE__ */ jsx("div", { className: "mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-border border border-border rounded-md overflow-hidden", children: stats.map((s) => /* @__PURE__ */ jsxs("div", { className: "bg-surface p-8 text-center", children: [
      /* @__PURE__ */ jsx("div", { className: "text-3xl md:text-4xl font-bold tracking-tighter text-primary", children: s.n }),
      /* @__PURE__ */ jsx("div", { className: "mt-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground", children: s.l })
    ] }, s.l)) })
  ] }) });
}
const founder = "/assets/founder-B3MNlX6G.jpg";
function Founder() {
  return /* @__PURE__ */ jsx("section", { id: "founder", className: "px-5 md:px-8 py-20 border-t border-border", children: /* @__PURE__ */ jsxs("div", { className: "max-w-6xl mx-auto grid lg:grid-cols-5 gap-10 lg:gap-14 items-center", children: [
    /* @__PURE__ */ jsx("div", { className: "lg:col-span-2 flex justify-center", children: /* @__PURE__ */ jsxs("div", { className: "relative w-56 md:w-64", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute -inset-2 bg-primary/15 blur-2xl rounded-full", "aria-hidden": true }),
      /* @__PURE__ */ jsx("div", { className: "relative rounded-full overflow-hidden border-4 border-primary/40 bg-surface aspect-square shadow-xl", children: /* @__PURE__ */ jsx(
        "img",
        {
          src: founder,
          alt: "Mr. Shoukatali Mujawar, Founder & CEO of Innovative Academy Institute",
          width: 512,
          height: 512,
          loading: "lazy",
          className: "w-full h-full object-cover object-top"
        }
      ) })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "lg:col-span-3", children: [
      /* @__PURE__ */ jsx("div", { className: "font-mono text-xs text-primary mb-3", children: "// 03_meet_the_founder" }),
      /* @__PURE__ */ jsx("h2", { className: "text-2xl md:text-3xl font-bold tracking-tight", children: "Mr. Shoukatali Mujawar" }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Founder & CEO" }),
      /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs font-mono uppercase tracking-widest text-primary", children: "B.E. · 15+ Years Experience" }),
      /* @__PURE__ */ jsxs("div", { className: "mt-6 space-y-4 text-sm text-muted-foreground leading-relaxed max-w-2xl", children: [
        /* @__PURE__ */ jsx("p", { children: "With over 15 years across software development and technical education, Shoukatali founded Innovative Academy to give the students of Sangli & Miraj direct access to the tools, mindset and discipline used by engineers at top product companies." }),
        /* @__PURE__ */ jsx("p", { children: "His teaching philosophy is simple: stop memorizing, start building. Every batch is mentored personally — from the first line of code to the first real-world deployment." })
      ] }),
      /* @__PURE__ */ jsx("blockquote", { className: "mt-6 pl-4 border-l-2 border-primary text-foreground text-sm md:text-base italic max-w-2xl", children: "“Talent in this region has never been the problem. Access has. We're here to change that.”" })
    ] })
  ] }) });
}
function ReviewsSection() {
  const [reviews, setReviews] = useState(null);
  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("reviews").select("id,rating,course,body,created_at,user_id").eq("status", "approved").order("created_at", { ascending: false }).limit(6);
      if (!data?.length) return setReviews([]);
      const ids = Array.from(new Set(data.map((r) => r.user_id)));
      const { data: profiles } = await supabase.from("profiles").select("id,display_name").in("id", ids);
      const map = new Map((profiles ?? []).map((p) => [p.id, p.display_name]));
      setReviews(data.map((r) => ({ ...r, display_name: map.get(r.user_id) ?? "Student" })));
    })();
  }, []);
  if (!reviews || reviews.length === 0) return null;
  return /* @__PURE__ */ jsx("section", { id: "reviews", className: "border-t border-border bg-background py-20 px-5 md:px-8", children: /* @__PURE__ */ jsxs("div", { className: "max-w-6xl mx-auto", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-end justify-between flex-wrap gap-4", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "text-xs font-mono uppercase text-primary tracking-widest", children: "// student-voices" }),
        /* @__PURE__ */ jsx("h2", { className: "mt-2 text-2xl md:text-3xl font-bold tracking-tight", children: "What our students say" })
      ] }),
      /* @__PURE__ */ jsx(Link, { to: "/account", className: "text-sm font-mono text-primary hover:underline", children: "Write a review →" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5", children: reviews.map((r) => /* @__PURE__ */ jsxs("article", { className: "border border-border rounded-md p-5 bg-card flex flex-col", children: [
      /* @__PURE__ */ jsx("div", { className: "flex items-center gap-1 text-primary", children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ jsx(Star, { className: `size-3.5 ${i < r.rating ? "fill-primary" : "opacity-20"}` }, i)) }),
      /* @__PURE__ */ jsxs("p", { className: "mt-3 text-sm text-foreground/90 leading-relaxed flex-1", children: [
        '"',
        r.body,
        '"'
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-4 pt-3 border-t border-border flex items-center justify-between", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "text-sm font-semibold", children: r.display_name }),
          r.course && /* @__PURE__ */ jsx("p", { className: "text-xs font-mono text-muted-foreground", children: r.course })
        ] }),
        /* @__PURE__ */ jsx("span", { className: "text-xs font-mono text-muted-foreground", children: new Date(r.created_at).toLocaleDateString() })
      ] })
    ] }, r.id)) })
  ] }) });
}
function BlogSection() {
  const [posts, setPosts] = useState(null);
  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("blog_posts").select("id,slug,title,excerpt,cover_url,published_at,author_id").eq("status", "published").order("published_at", { ascending: false }).limit(3);
      if (!data?.length) return setPosts([]);
      const ids = Array.from(new Set(data.map((p) => p.author_id)));
      const { data: profiles } = await supabase.from("profiles").select("id,display_name").in("id", ids);
      const map = new Map((profiles ?? []).map((p) => [p.id, p.display_name]));
      setPosts(data.map((p) => ({ ...p, author_name: map.get(p.author_id) ?? "Student" })));
    })();
  }, []);
  if (!posts || posts.length === 0) return null;
  return /* @__PURE__ */ jsx("section", { id: "blog", className: "border-t border-border bg-card/30 py-20 px-5 md:px-8", children: /* @__PURE__ */ jsxs("div", { className: "max-w-6xl mx-auto", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-end justify-between flex-wrap gap-4", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "text-xs font-mono uppercase text-primary tracking-widest", children: "// student-blog" }),
        /* @__PURE__ */ jsx("h2", { className: "mt-2 text-2xl md:text-3xl font-bold tracking-tight", children: "From our students" }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground max-w-xl", children: "Tutorials, project journeys and tech insights written by Innovative Academy students." })
      ] }),
      /* @__PURE__ */ jsx(Link, { to: "/blog", className: "text-sm font-mono text-primary hover:underline", children: "All posts →" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-10 grid md:grid-cols-3 gap-5", children: posts.map((p) => /* @__PURE__ */ jsxs(
      Link,
      {
        to: "/blog/$slug",
        params: { slug: p.slug },
        className: "group border border-border rounded-md overflow-hidden bg-background hover:border-primary transition",
        children: [
          p.cover_url && /* @__PURE__ */ jsx("div", { className: "aspect-video overflow-hidden bg-muted", children: /* @__PURE__ */ jsx("img", { src: p.cover_url, alt: p.title, className: "w-full h-full object-cover group-hover:scale-105 transition" }) }),
          /* @__PURE__ */ jsxs("div", { className: "p-5", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-base font-bold tracking-tight group-hover:text-primary transition", children: p.title }),
            p.excerpt && /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground line-clamp-3", children: p.excerpt }),
            /* @__PURE__ */ jsxs("div", { className: "mt-3 flex items-center justify-between text-xs font-mono text-muted-foreground", children: [
              /* @__PURE__ */ jsx("span", { children: p.author_name }),
              /* @__PURE__ */ jsx(ArrowRight, { className: "size-4 text-primary opacity-0 group-hover:opacity-100 transition" })
            ] })
          ] })
        ]
      },
      p.id
    )) })
  ] }) });
}
const COURSES = [
  "Programming Fundamentals",
  "Full Stack Development",
  "AI & Machine Learning",
  "Software Engineering",
  "Other"
];
const ADMIN_PHONE = "919421567466";
const schema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(100),
  phone: z.string().trim().min(7, "Enter a valid phone").max(20).regex(/^[0-9+\-\s()]+$/, "Phone can only contain digits and + - ( )"),
  email: z.string().trim().max(255).email("Invalid email").optional().or(z.literal("")),
  course: z.string().min(2, "Select a course").max(100),
  message: z.string().trim().max(1e3).optional().or(z.literal(""))
});
const initial = { name: "", phone: "", email: "", course: "", message: "" };
function AdmissionForm() {
  const [data, setData] = useState(initial);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const set = (k, v) => setData((d) => ({ ...d, [k]: v }));
  const onSubmit = async (e) => {
    e.preventDefault();
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const errs = {};
      parsed.error.issues.forEach((i) => {
        errs[i.path[0]] = i.message;
      });
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    const payload = {
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email || null,
      course: parsed.data.course,
      message: parsed.data.message || null
    };
    const { error } = await supabase.from("admission_requests").insert(payload);
    setLoading(false);
    if (error) {
      toast.error("Could not submit. Please try again or call us.");
      return;
    }
    toast.success("Request received! We'll get back to you shortly.");
    const text = encodeURIComponent(
      `Hello, I'd like to enquire about admission.

Name: ${payload.name}
Phone: ${payload.phone}
` + (payload.email ? `Email: ${payload.email}
` : "") + `Course: ${payload.course}
` + (payload.message ? `Message: ${payload.message}
` : "")
    );
    window.open(`https://wa.me/${ADMIN_PHONE}?text=${text}`, "_blank", "noopener,noreferrer");
    setData(initial);
  };
  return /* @__PURE__ */ jsxs(
    "form",
    {
      onSubmit,
      className: "rounded-md border border-border bg-surface p-6 md:p-8 space-y-4",
      noValidate: true,
      children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("div", { className: "font-mono text-[10px] uppercase tracking-widest text-primary mb-2", children: "// request_admission" }),
          /* @__PURE__ */ jsx("h3", { className: "text-xl font-bold tracking-tight", children: "Request Admission" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "Fill the form — we'll WhatsApp you back within a few hours." })
        ] }),
        /* @__PURE__ */ jsx(Field, { label: "Full Name", error: errors.name, children: /* @__PURE__ */ jsx(
          "input",
          {
            type: "text",
            value: data.name,
            onChange: (e) => set("name", e.target.value),
            maxLength: 100,
            className: inputCls,
            placeholder: "Your name"
          }
        ) }),
        /* @__PURE__ */ jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsx(Field, { label: "Phone", error: errors.phone, children: /* @__PURE__ */ jsx(
            "input",
            {
              type: "tel",
              value: data.phone,
              onChange: (e) => set("phone", e.target.value),
              maxLength: 20,
              className: inputCls,
              placeholder: "+91 …"
            }
          ) }),
          /* @__PURE__ */ jsx(Field, { label: "Email (optional)", error: errors.email, children: /* @__PURE__ */ jsx(
            "input",
            {
              type: "email",
              value: data.email,
              onChange: (e) => set("email", e.target.value),
              maxLength: 255,
              className: inputCls,
              placeholder: "you@example.com"
            }
          ) })
        ] }),
        /* @__PURE__ */ jsx(Field, { label: "Course Interested In", error: errors.course, children: /* @__PURE__ */ jsxs(
          "select",
          {
            value: data.course,
            onChange: (e) => set("course", e.target.value),
            className: inputCls,
            children: [
              /* @__PURE__ */ jsx("option", { value: "", children: "Select a course" }),
              COURSES.map((c) => /* @__PURE__ */ jsx("option", { value: c, children: c }, c))
            ]
          }
        ) }),
        /* @__PURE__ */ jsx(Field, { label: "Message (optional)", error: errors.message, children: /* @__PURE__ */ jsx(
          "textarea",
          {
            value: data.message,
            onChange: (e) => set("message", e.target.value),
            maxLength: 1e3,
            rows: 3,
            className: inputCls,
            placeholder: "Anything you'd like us to know"
          }
        ) }),
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "submit",
            disabled: loading,
            className: "w-full inline-flex items-center justify-center gap-2 rounded-md bg-primary text-primary-foreground font-semibold text-sm h-11 hover:opacity-90 transition disabled:opacity-60",
            children: loading ? "Submitting…" : /* @__PURE__ */ jsxs(Fragment, { children: [
              /* @__PURE__ */ jsx(Send, { className: "size-4" }),
              " Submit & open WhatsApp"
            ] })
          }
        ),
        /* @__PURE__ */ jsxs("p", { className: "flex items-center gap-2 text-[11px] font-mono text-muted-foreground", children: [
          /* @__PURE__ */ jsx(MessageCircle, { className: "size-3 text-primary" }),
          "On submit we'll save your request and open WhatsApp to confirm."
        ] })
      ]
    }
  );
}
const inputCls = "w-full h-10 px-3 rounded-md bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition";
function Field({
  label,
  error,
  children
}) {
  return /* @__PURE__ */ jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsx("span", { className: "block text-xs font-mono uppercase tracking-widest text-muted-foreground mb-1.5", children: label }),
    children,
    error && /* @__PURE__ */ jsx("span", { className: "block mt-1 text-[11px] text-destructive", children: error })
  ] });
}
function Contact() {
  return /* @__PURE__ */ jsx("section", { id: "contact", className: "px-5 md:px-8 py-24 border-t border-border bg-surface/30", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto", children: [
    /* @__PURE__ */ jsxs("div", { className: "max-w-2xl mb-14", children: [
      /* @__PURE__ */ jsx("div", { className: "font-mono text-xs text-primary mb-3", children: "// 04_visit_us" }),
      /* @__PURE__ */ jsx("h2", { className: "text-2xl md:text-3xl font-bold tracking-tight", children: "Walk in. Start building." }),
      /* @__PURE__ */ jsx("p", { className: "mt-5 text-muted-foreground text-pretty", children: "Drop by our Miraj campus, call to book a slot, or request admission online — we'll WhatsApp you back." })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid lg:grid-cols-5 gap-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2 space-y-4", children: [
        /* @__PURE__ */ jsxs(InfoCard, { icon: MapPin, label: "Address", children: [
          "2nd Floor, Vedika Heights,",
          /* @__PURE__ */ jsx("br", {}),
          "Near HDFC Bank, Hira Hotel Chowk,",
          /* @__PURE__ */ jsx("br", {}),
          "Shivaji Road, Miraj, Sangli, Maharashtra"
        ] }),
        /* @__PURE__ */ jsx(InfoCard, { icon: Phone, label: "Call", children: /* @__PURE__ */ jsx("a", { href: "tel:+919421567466", className: "text-foreground text-xl font-bold tracking-tight hover:text-primary transition", children: "+91 94215 67466" }) }),
        /* @__PURE__ */ jsx(InfoCard, { icon: Clock, label: "Hours", children: "Mon – Sat · 9:00 AM – 8:00 PM" }),
        /* @__PURE__ */ jsx("div", { className: "rounded-md overflow-hidden border border-border bg-surface h-56", children: /* @__PURE__ */ jsx(
          "iframe",
          {
            title: "Innovative Academy Institute, Miraj location map",
            src: "https://www.google.com/maps?q=Vedika+Heights+Shivaji+Road+Miraj&output=embed",
            className: "w-full h-full grayscale contrast-125",
            loading: "lazy",
            referrerPolicy: "no-referrer-when-downgrade"
          }
        ) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "lg:col-span-3", children: /* @__PURE__ */ jsx(AdmissionForm, {}) })
    ] })
  ] }) });
}
function InfoCard({
  icon: Icon,
  label,
  children
}) {
  return /* @__PURE__ */ jsxs("div", { className: "p-6 rounded-md border border-border bg-surface", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
      /* @__PURE__ */ jsx("div", { className: "size-8 rounded-sm bg-primary/10 border border-primary/20 grid place-items-center text-primary", children: /* @__PURE__ */ jsx(Icon, { className: "size-4" }) }),
      /* @__PURE__ */ jsxs("span", { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground", children: [
        "[",
        label,
        "]"
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "text-sm text-muted-foreground leading-relaxed", children })
  ] });
}
function Index() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background text-foreground", children: [
    /* @__PURE__ */ jsx("link", { rel: "preconnect", href: "https://fonts.googleapis.com" }),
    /* @__PURE__ */ jsx("link", { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" }),
    /* @__PURE__ */ jsx("link", { href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap", rel: "stylesheet" }),
    /* @__PURE__ */ jsx(TopBar, {}),
    /* @__PURE__ */ jsx(Nav, {}),
    /* @__PURE__ */ jsxs("main", { children: [
      /* @__PURE__ */ jsx(Hero, {}),
      /* @__PURE__ */ jsx(Courses, {}),
      /* @__PURE__ */ jsx(WhyUs, {}),
      /* @__PURE__ */ jsx(Founder, {}),
      /* @__PURE__ */ jsx(ReviewsSection, {}),
      /* @__PURE__ */ jsx(BlogSection, {}),
      /* @__PURE__ */ jsx(Contact, {})
    ] }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
export {
  Index as component
};
