import lab from "@/assets/lab.jpg";
import student1 from "@/assets/student-1.png";
import student2 from "@/assets/student-2.png";
import student3 from "@/assets/student-3.png";
import { ArrowRight, Star, Briefcase, Cpu, GraduationCap, Rocket } from "lucide-react";

const roleItems = [
  { icon: GraduationCap, title: "Skill Foundation", desc: "Building strong programming basics" },
  { icon: Cpu, title: "Modern Tech", desc: "AI, Full Stack & Software Engineering" },
  { icon: Briefcase, title: "Career Launch", desc: "Industry-ready training for jobs" },
  { icon: Rocket, title: "Future Innovators", desc: "Shaping tomorrow's tech leaders" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-5 md:px-8 pt-16 pb-24">
      <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
      <div className="relative max-w-6xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[11px] font-mono mb-8 animate-fade-up">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-60 animate-ping" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
          SANGLI–MIRAJ&apos;S ONLY TECH INSTITUTE
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-balance leading-[1.1] max-w-2xl animate-fade-up [animation-delay:80ms]">
          Master the <span className="text-primary">Code</span>.<br />
          Engineer your future.
        </h1>

        <p className="mt-6 text-sm md:text-base text-muted-foreground max-w-xl text-pretty animate-fade-up [animation-delay:160ms]">
          Industry-grade training in Programming, Artificial Intelligence,
          Software Engineering and Full Stack Development — taught locally in
          Miraj by engineers with 15+ years of real-world experience.
        </p>

        <div className="mt-10 animate-fade-up [animation-delay:240ms]">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-primary-foreground font-bold text-sm tracking-tight hover:brightness-110 transition shadow-lg shadow-primary/20"
          >
            Get Admission <ArrowRight className="size-4" />
          </a>
        </div>

        <div className="mt-16 grid lg:grid-cols-[280px_1fr] gap-8 items-start">
          {/* Left infographic: role in student career & technology */}
          <div className="space-y-4 animate-fade-up [animation-delay:300ms]">
            <div className="font-mono text-[11px] uppercase tracking-widest text-primary">
              // Our Role
            </div>
            <h3 className="text-base font-bold text-foreground">
              Powering student careers & technology growth
            </h3>
            <ul className="space-y-3">
              {roleItems.map((r) => (
                <li
                  key={r.title}
                  className="flex gap-3 items-start p-3 rounded-md border border-border bg-surface/60 hover:border-primary/40 transition"
                >
                  <div className="size-9 shrink-0 rounded-md bg-primary/15 border border-primary/30 grid place-items-center text-primary">
                    <r.icon className="size-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground leading-tight">
                      {r.title}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">{r.desc}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right image */}
          <div className="relative rounded-xl overflow-hidden border border-border glow animate-fade-up [animation-delay:320ms]">
            <img
              src={lab}
              alt="Innovative Academy coding lab in Miraj"
              width={1600}
              height={780}
              className="w-full h-auto object-cover aspect-[2/1]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent pointer-events-none" />

            {/* Student trust card — avatars 3× larger */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-auto flex items-center gap-4 sm:gap-5 px-4 py-3 sm:px-5 sm:py-4 rounded-lg bg-surface/90 backdrop-blur-md border border-border shadow-xl">
              <div className="flex -space-x-6">
                {[student1, student2, student3].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt={`Innovative Academy student ${i + 1}`}
                    width={144}
                    height={144}
                    loading="lazy"
                    style={{ objectPosition: "50% 30%" }}
                    className="size-28 sm:size-36 rounded-full object-cover border-4 border-surface ring-2 ring-primary/40 bg-muted shadow-lg"
                  />
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-0.5 text-primary">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-sm sm:text-base font-semibold text-foreground leading-tight mt-0.5">
                  5000+ students trained
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  // live_classroom · <span className="text-primary">● recording</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
