import { Logo } from "./Logo";
import { Code2, BrainCircuit, Layers, Boxes, Users, Award, Rocket, BookOpen } from "lucide-react";
import footerStudents from "@/assets/footer-students.jpg";
import footerTech from "@/assets/footer-tech.jpg";
import student1 from "@/assets/student-1.png";
import student2 from "@/assets/student-2.png";
import student3 from "@/assets/student-3.png";

const courses = [
  { icon: Code2, label: "Programming" },
  { icon: Layers, label: "Full Stack" },
  { icon: BrainCircuit, label: "AI & ML" },
  { icon: Boxes, label: "Software Engineering" },
];

const stats = [
  { icon: Users, n: "5000+", l: "Students" },
  { icon: Award, n: "15+", l: "Years" },
  { icon: BookOpen, n: "4", l: "Tracks" },
  { icon: Rocket, n: "#1", l: "In Region" },
];

export function Footer() {
  return (
    <footer className="bg-topbar-bg border-t border-border">
      {/* Infographic stats band */}
      <div className="border-b border-border/60">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.l} className="flex items-center gap-4">
              <div className="size-12 shrink-0 rounded-md bg-primary/15 border border-primary/30 grid place-items-center text-primary">
                <s.icon className="size-5" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-foreground tracking-tight">{s.n}</div>
                <div className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground">{s.l}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-14 grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {/* Brand + courses */}
        <div>
          <div className="bg-header-bg p-4 rounded-md inline-block mb-4">
            <Logo />
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed mb-6">
            The only institute in Sangli–Miraj teaching Programming, AI,
            Software Engineering and Full Stack Development.
          </p>
          <div className="font-mono text-[11px] uppercase tracking-widest text-primary mb-3">// Courses</div>
          <ul className="grid grid-cols-2 gap-2">
            {courses.map((c) => (
              <li key={c.label} className="flex items-center gap-2 text-sm text-foreground/85">
                <c.icon className="size-4 text-primary" />
                {c.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Students collage */}
        <div>
          <div className="font-mono text-[11px] uppercase tracking-widest text-primary mb-4">// Our Students</div>
          <div className="relative rounded-md overflow-hidden border border-border">
            <img
              src={footerStudents}
              alt="Innovative Academy students learning to code"
              width={800}
              height={512}
              loading="lazy"
              className="w-full h-44 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-topbar-bg/90 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 flex -space-x-2">
              {[student1, student2, student3].map((s, i) => (
                <img
                  key={i}
                  src={s}
                  alt=""
                  style={{ objectPosition: "50% 30%" }}
                  className="size-9 rounded-full object-cover border-2 border-surface ring-1 ring-primary/40 bg-muted"
                />
              ))}
            </div>
          </div>
          <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
            Real students, real projects — learning live in our Miraj classroom.
          </p>
        </div>

        {/* Technology */}
        <div>
          <div className="font-mono text-[11px] uppercase tracking-widest text-primary mb-4">// Technology</div>
          <div className="rounded-md overflow-hidden border border-border">
            <img
              src={footerTech}
              alt="Modern technology stack and circuitry"
              width={800}
              height={512}
              loading="lazy"
              className="w-full h-44 object-cover"
            />
          </div>
          <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
            Hands-on with AI, modern frameworks and the tools shaping tomorrow.
          </p>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="bg-[#0A1229] text-primary border-t border-primary/30">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-[12px]">
          <span className="font-mono uppercase tracking-widest text-primary/70">© {new Date().getFullYear()} Innovative Academy</span>
          <span className="font-bold uppercase tracking-wider text-center">✦ Shaping Young Minds into Tomorrow&apos;s Inventors ✦</span>
        </div>
      </div>
    </footer>
  );
}
